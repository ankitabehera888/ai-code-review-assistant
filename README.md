# 🚀 AI-Powered Code Review Assistant

> **Analyze. Improve. Write Better Code.**  
> A professional, production-grade AI code reviewer and security auditor powered by Google Gemini 3.7.

---

## ✨ Features

- **Multi-Language Support**: Reviews Python, JavaScript, TypeScript, Java, C++, C, Go, Rust, PHP, Ruby, and C#.
- **Deep Bug Detection**: Identifies subtle off-by-one errors, null dereferences, unhandled promise rejections, race conditions, and unclosed resources.
- **OWASP & Security Audits**: Pinpoints SQL Injections, prototype pollution, memory unsafe buffer overflows, XSS, and authorization bypasses with CWE tagging.
- **Performance & Complexity Analysis**: Highlights algorithmic complexity bottlenecks ($O(N^2)$ loops), memory leaks, and provides optimized approaches.
- **Code Quality & Best Practices**: Reviews readability, maintainability, naming conventions, and idiomatic patterns.
- **Automated Refactoring & Improved Code**: Delivers a full, production-ready, refactored version of the submitted code in the exact same programming language.
- **Side-by-Side Code Diff**: Compare original vs improved code side-by-side with full syntax highlighting.
- **Structured Audit Reports**: Export professional Markdown audit reports ready for GitHub Pull Requests or Jira tickets.
- **Realistic Flawed Samples**: Includes preloaded flawed code samples across Python, JS, TS, Java, and C++ to test real-world scenarios.
- **Review History**: Automatically caches previous reviews in local storage for quick comparison.

---

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide Icons, PrismJS (Syntax Highlighting), Motion
- **Backend**: Node.js, Express, tsx, esbuild
- **AI Engine**: Google Gemini API (`@google/genai` SDK with `gemini-3.7-flash` model, structured JSON schema response)
- **Security**: Zero client-side API key exposure; all Gemini API interactions are secured through server-side endpoints.

---

## 📁 Project Structure

```
ai-code-review-assistant/
├── src/
│   ├── components/
│   │   ├── CodeEditor.tsx          # Code editor with line numbers & controls
│   │   ├── ExportReportModal.tsx   # Markdown audit report generator
│   │   ├── Header.tsx              # Application header & navigation
│   │   ├── HistoryDrawer.tsx       # Saved review drawer
│   │   ├── ImprovedCodeViewer.tsx  # Improved code display & side-by-side diff
│   │   ├── IssuesList.tsx          # Categorized findings (Bugs, Security, Perf, Quality)
│   │   ├── SampleModal.tsx         # Flawed code sample picker
│   │   ├── ScoreCard.tsx           # Health score gauge & metrics breakdown
│   │   └── SuggestionsList.tsx     # Actionable engineering next steps
│   ├── data/
│   │   └── sampleCodes.ts          # Realistic flawed code snippets
│   ├── services/
│   │   └── api.ts                  # Client-to-server API communication
│   ├── utils/
│   │   └── codeHighlighter.ts      # PrismJS syntax highlighting helper
│   ├── types.ts                    # Global TypeScript interfaces & schemas
│   ├── App.tsx                     # Main application container
│   ├── main.tsx                    # React DOM root entry
│   └── index.css                   # Tailwind CSS & syntax token styling
├── server.ts                       # Express backend proxy with Gemini API integration
├── metadata.json                   # Application metadata & capabilities
├── vite.config.ts                  # Vite build configuration
├── package.json                    # Dependencies & npm scripts
└── .env.example                    # Environment variable template
```

---

## 🚀 Getting Started

### 1. Prerequisites

- Node.js 18+ or 20+
- A Google Gemini API Key (Get one free from [Google AI Studio](https://aistudio.google.com/))

### 2. Clone & Install Dependencies

```bash
git clone https://github.com/your-username/ai-code-review-assistant.git
cd ai-code-review-assistant
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Add your Gemini API key:

```env
GEMINI_API_KEY="your_actual_gemini_api_key_here"
```

### 4. Run Locally

Start the development server (runs on `http://localhost:3000`):

```bash
npm run dev
```

### 5. Production Build

To build and run the production server:

```bash
npm run build
npm start
```

---

## 💡 How It Works

1. **Input Code**: Paste your code or pick a test sample from the sample modal.
2. **Language & Focus**: Choose the language and review focus (Comprehensive, Security, Performance, or Quality).
3. **Analyze**: The Express server securely queries Google Gemini using structured JSON schema constraints.
4. **Inspect Results**:
   - Overall Score (0-100) and metric breakdown.
   - Categorized bug reports and security vulnerability explanations.
   - Algorithmic complexity suggestions.
   - Copy or download the improved, refactored code.
   - Export the review report to Markdown for your team.

---

## 📜 License

MIT License &copy; 2026. Built with Google AI Studio.
