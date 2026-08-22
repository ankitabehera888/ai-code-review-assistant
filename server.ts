import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '5mb' }));

// Lazy initializer for Gemini client to prevent crashes if key isn't loaded at start
let genAIClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!genAIClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not configured in environment variables.');
    }
    genAIClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return genAIClient;
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    aiConfigured: Boolean(process.env.GEMINI_API_KEY),
  });
});

// Code review API endpoint
app.post('/api/review', async (req, res) => {
  const startTime = Date.now();
  try {
    const { code, language, focus } = req.body;

    if (!code || typeof code !== 'string' || !code.trim()) {
      return res.status(400).json({ error: 'Please provide non-empty source code to analyze.' });
    }

    if (code.length > 50000) {
      return res.status(400).json({ error: 'Code size exceeds maximum limit (50,000 characters). Please submit a smaller snippet.' });
    }

    const ai = getGenAI();
    const selectedLanguage = language || 'auto-detect';

    const systemInstruction = `You are a Principal Software Engineer, Staff Architect, and Senior Application Security Auditor performing an elite, thorough, and highly accurate code review.

Analyze the code provided by the user in programming language: "${selectedLanguage}".

CORE REVIEW OUTPUTS:
1. Three Core Health Scores (0-100 integer):
   - code_quality_score: Assess readability, structure, idiomatic syntax, maintainability, naming conventions, and best practices.
   - security_score: Assess resistance to vulnerabilities (SQLi, XSS, buffer overflows, insecure deserialization, leaks). If code is safe, score 100.
   - performance_score: Assess computational efficiency, space/time complexity, memory usage, and unnecessary overhead.

2. Summary:
   - A concise 1-2 sentence executive summary of whether the code works, its key characteristics, and any notable improvements.

3. Findings (Issues List):
   - A list of structured findings. Each finding MUST have:
     - type: exactly one of "GOOD" (for positive qualities, correct logic), "INFO" (for informational notes, unused variables, minor suggestions), "WARN" (for missing edge cases, unhandled conditions, potential inefficiencies), or "ERROR" (for bugs, syntax errors, or security vulnerabilities).
     - title: A concise 2-5 word title (e.g. "Correctness", "Unused variable", "No output for large z", "Buffer overflow risk", "Missing else branch").
     - description: A clear 1-2 sentence explanation of the finding.

4. Improved Code:
   - Provide the complete, production-ready, refactored, and fixed version of the submitted code in the exact same language. Fix logic flaws, add missing branches, optimize, and improve clarity.
   - filename: The filename e.g. "improved.python", "improved.js", "improved.ts", "improved.rs", "improved.go", etc.

5. Additional Detailed Breakdown (bugs, security_issues, performance_issues, code_quality, suggestions, changes_made) for exportable reports and in-depth view.

Return ONLY valid JSON.`;

    const promptText = `Please review the following ${selectedLanguage} code snippet thoroughly:

\`\`\`${selectedLanguage}
${code}
\`\`\`

Review Focus: ${focus || 'Comprehensive (Quality, Security, Performance)'}

Return JSON with scores (code_quality_score, security_score, performance_score), summary, findings array (with type: GOOD/INFO/WARN/ERROR, title, description), filename, improved_code, plus detailed breakdown.`;

    const responseSchemaConfig = {
      type: Type.OBJECT,
      properties: {
        code_quality_score: {
          type: Type.INTEGER,
          description: 'Code quality score 0-100.',
        },
        security_score: {
          type: Type.INTEGER,
          description: 'Security score 0-100.',
        },
        performance_score: {
          type: Type.INTEGER,
          description: 'Performance score 0-100.',
        },
        overall_score: {
          type: Type.INTEGER,
          description: 'Overall aggregate score 0-100.',
        },
        summary: {
          type: Type.STRING,
          description: 'Concise 1-2 sentence executive summary.',
        },
        filename: {
          type: Type.STRING,
          description: 'e.g. improved.python or improved.javascript',
        },
        findings: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              type: {
                type: Type.STRING,
                description: 'GOOD, INFO, WARN, or ERROR',
              },
              title: {
                type: Type.STRING,
                description: 'Concise title of finding (e.g. Correctness, Unused variable, Missing else condition)',
              },
              description: {
                type: Type.STRING,
                description: 'Clear 1-2 sentence description of finding',
              },
            },
            required: ['type', 'title', 'description'],
          },
        },
        improved_code: {
          type: Type.STRING,
          description: 'The complete refactored and improved code in the original language.',
        },
      },
      required: [
        'code_quality_score',
        'security_score',
        'performance_score',
        'summary',
        'findings',
        'improved_code',
      ],
    };

    // Candidate models in ultra-fast order (Gemini 2.5 Flash / Flash Lite for fast execution)
    const candidateModels = ['gemini-2.5-flash', 'gemini-3.1-flash-lite', 'gemini-3.7-flash'];
    let response: any = null;
    let lastError: any = null;

    for (const modelName of candidateModels) {
      try {
        const config: any = {
          systemInstruction,
          temperature: 0.1,
          responseMimeType: 'application/json',
          responseSchema: responseSchemaConfig,
        };

        // Turn off extended thinking budget on 3.7-flash and 2.5 models to achieve ultra-fast sub-second responses
        if (modelName === 'gemini-3.7-flash' || modelName === 'gemini-2.5-flash') {
          config.thinkingConfig = { thinkingBudget: 0 };
        }

        response = await ai.models.generateContent({
          model: modelName,
          contents: promptText,
          config,
        });

        if (response?.text) {
          break; // Succeeded!
        }
      } catch (err: any) {
        lastError = err;
        console.warn(`Attempt with ${modelName} failed, switching to next candidate model:`, err?.message || err);
      }
    }

    if (!response || !response.text) {
      throw lastError || new Error('Unable to complete code review at this time. Please try again.');
    }

    const rawText = response.text || '{}';
    let parsedResult;

    try {
      parsedResult = JSON.parse(rawText);
    } catch (parseErr) {
      // Fallback cleanup if response has markdown fences or stray whitespace
      const cleaned = rawText
        .replace(/^```json\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim();
      parsedResult = JSON.parse(cleaned);
    }

    // Add execution metadata
    const lineCount = code.split('\n').length;
    parsedResult.metadata = {
      language: selectedLanguage,
      line_count: lineCount,
      timestamp: new Date().toISOString(),
      analysis_duration_ms: Date.now() - startTime,
    };

    return res.json(parsedResult);
  } catch (error: any) {
    console.error('Error during code review:', error);
    const duration = Date.now() - startTime;
    
    let cleanMessage = error?.message || 'An unexpected error occurred during code analysis.';
    
    // Check if error.message is stringified JSON
    if (typeof cleanMessage === 'string' && cleanMessage.includes('{')) {
      try {
        const jsonMatch = cleanMessage.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          if (parsed?.error?.message) {
            cleanMessage = parsed.error.message;
          } else if (parsed?.message) {
            cleanMessage = parsed.message;
          }
        }
      } catch {
        // ignore parse error
      }
    }

    if (cleanMessage.includes('503') || cleanMessage.includes('high demand') || cleanMessage.includes('UNAVAILABLE')) {
      cleanMessage = 'The AI model is currently experiencing high demand. Please try again in a few moments.';
    }

    return res.status(500).json({
      error: cleanMessage,
      duration,
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AI Code Review server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
