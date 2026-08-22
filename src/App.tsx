import React, { useState } from 'react';
import { 
  Sparkles, 
  RotateCcw, 
  Loader2, 
  History, 
  FileText, 
  AlertCircle,
  FolderOpen
} from 'lucide-react';
import { ScoreGauges } from './components/ScoreGauges';
import { IssuesFoundList } from './components/IssuesFoundList';
import { ImprovedCodeBox } from './components/ImprovedCodeBox';
import { SampleModal } from './components/SampleModal';
import { HistoryDrawer } from './components/HistoryDrawer';
import { ExportReportModal } from './components/ExportReportModal';
import { 
  Language, 
  ReviewResult, 
  SampleCode, 
  SavedReview 
} from './types';
import { submitCodeReview } from './services/api';
import { DEFAULT_CODE_BY_LANGUAGE, SAMPLE_CODES } from './data/sampleCodes';

const LANGUAGES_ROW_1: { id: Language; label: string }[] = [
  { id: 'javascript', label: 'JavaScript' },
  { id: 'typescript', label: 'TypeScript' },
  { id: 'python', label: 'Python' },
  { id: 'java', label: 'Java' },
  { id: 'cpp', label: 'C++' },
  { id: 'go', label: 'Go' },
  { id: 'rust', label: 'Rust' },
  { id: 'php', label: 'PHP' },
  { id: 'ruby', label: 'Ruby' },
];

const LANGUAGES_ROW_2: { id: Language; label: string }[] = [
  { id: 'csharp', label: 'C#' },
  { id: 'swift', label: 'Swift' },
  { id: 'kotlin', label: 'Kotlin' },
];

export default function App() {
  const [language, setLanguage] = useState<Language>('python');
  const [code, setCode] = useState<string>(DEFAULT_CODE_BY_LANGUAGE.python);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReviewResult | null>(null);

  // Modals & History Drawers
  const [isSampleModalOpen, setIsSampleModalOpen] = useState<boolean>(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState<boolean>(false);

  // LocalStorage History
  const [history, setHistory] = useState<SavedReview[]>(() => {
    try {
      const saved = localStorage.getItem('ai_code_review_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    // If the code is currently the default for another language or empty, switch to new default snippet
    const isCurrentDefault = Object.values(DEFAULT_CODE_BY_LANGUAGE).includes(code) || !code.trim();
    if (isCurrentDefault) {
      setCode(DEFAULT_CODE_BY_LANGUAGE[newLang] || '');
    }
  };

  const handleReset = () => {
    setCode(DEFAULT_CODE_BY_LANGUAGE[language] || '');
    setResult(null);
    setError(null);
  };

  const saveToHistory = (newResult: ReviewResult, sourceCode: string, lang: Language) => {
    try {
      const firstLine = sourceCode.trim().split('\n')[0].replace(/^[/#*-\s]+/, '') || 'Code Snippet';
      const newEntry: SavedReview = {
        id: `rev-${Date.now()}`,
        timestamp: Date.now(),
        language: lang,
        snippetTitle: firstLine.slice(0, 40),
        overallScore: newResult.overall_score ?? newResult.code_quality_score ?? 85,
        code: sourceCode,
        result: newResult,
      };
      const updated = [newEntry, ...history.slice(0, 19)];
      setHistory(updated);
      localStorage.setItem('ai_code_review_history', JSON.stringify(updated));
    } catch (e) {
      console.warn('Failed to save to history:', e);
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('ai_code_review_history');
  };

  const handleDeleteHistoryItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = history.filter((h) => h.id !== id);
    setHistory(updated);
    localStorage.setItem('ai_code_review_history', JSON.stringify(updated));
  };

  const handleSelectHistoryReview = (item: SavedReview) => {
    setCode(item.code);
    setLanguage(item.language);
    setResult(item.result);
    setError(null);
    setIsHistoryOpen(false);
  };

  const handleSelectSample = (sample: SampleCode) => {
    setCode(sample.code);
    setLanguage(sample.language);
    setError(null);
    setIsSampleModalOpen(false);
  };

  const handleRunReview = async () => {
    if (!code.trim()) {
      setError('Please paste or write source code before submitting for review.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const reviewData = await submitCodeReview({
        code,
        language,
        focus: 'Comprehensive (Quality, Security, Performance)',
      });

      setResult(reviewData);
      saveToHistory(reviewData, code, language);
    } catch (err: any) {
      console.error('Review failed:', err);
      setError(err.message || 'Failed to review code. Please check your API configuration and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0d14] text-[#d1d5db] flex flex-col font-sans selection:bg-blue-600/30">
      {/* Top Utility Header Bar */}
      <header className="border-b border-[#181f2e] bg-[#0c101a]/80 backdrop-blur-md px-4 sm:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-xs font-semibold text-gray-300 tracking-wide uppercase">
            AI Code Review Engine
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsSampleModalOpen(true)}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-[#151b28] border border-[#1e2536] transition-colors cursor-pointer"
          >
            <FolderOpen className="w-3.5 h-3.5 text-blue-400" />
            <span>Samples</span>
          </button>

          <button
            onClick={() => setIsHistoryOpen(true)}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-[#151b28] border border-[#1e2536] transition-colors cursor-pointer"
          >
            <History className="w-3.5 h-3.5 text-blue-400" />
            <span>History ({history.length})</span>
          </button>

          {result && (
            <button
              onClick={() => setIsReportModalOpen(true)}
              className="flex items-center gap-1.5 text-xs text-blue-300 hover:text-white px-3 py-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Export Report</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Title & Subtitle */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Code Review
          </h1>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Analyze your code for quality, security vulnerabilities, and performance issues with AI-powered insights.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 flex items-start justify-between gap-3 text-red-300">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-white">Review Alert</h4>
                <p className="text-xs text-red-300 leading-relaxed">{error}</p>
              </div>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-xs text-red-400 hover:text-white px-2.5 py-1 rounded bg-red-500/20 transition-colors cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Language Selection */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            LANGUAGE
          </h3>

          <div className="flex flex-col items-center gap-2">
            {/* Row 1 */}
            <div className="flex flex-wrap justify-center items-center gap-2">
              {LANGUAGES_ROW_1.map((lang) => {
                const isActive = language === lang.id;
                return (
                  <button
                    key={lang.id}
                    onClick={() => handleLanguageChange(lang.id)}
                    className={
                      isActive
                        ? 'bg-[#2563eb] text-white px-5 py-1.5 rounded-full text-sm font-medium shadow-md transition-all cursor-pointer'
                        : 'text-gray-400 hover:text-white px-4 py-1.5 rounded-full text-sm font-medium transition-colors hover:bg-[#12161f] cursor-pointer'
                    }
                  >
                    {lang.label}
                  </button>
                );
              })}
            </div>

            {/* Row 2 */}
            <div className="flex flex-wrap justify-center items-center gap-2">
              {LANGUAGES_ROW_2.map((lang) => {
                const isActive = language === lang.id;
                return (
                  <button
                    key={lang.id}
                    onClick={() => handleLanguageChange(lang.id)}
                    className={
                      isActive
                        ? 'bg-[#2563eb] text-white px-5 py-1.5 rounded-full text-sm font-medium shadow-md transition-all cursor-pointer'
                        : 'text-gray-400 hover:text-white px-4 py-1.5 rounded-full text-sm font-medium transition-colors hover:bg-[#12161f] cursor-pointer'
                    }
                  >
                    {lang.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Your Code Section */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            YOUR CODE
          </h3>

          <div className="bg-[#12161f] border border-[#1e2536] rounded-2xl overflow-hidden shadow-2xl">
            {/* Window bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0d1017] border-b border-[#1e2536]">
              {/* macOS dots */}
              <div className="flex items-center space-x-1.5">
                <div className="w-3 h-3 rounded-full bg-[#ef4444]" />
                <div className="w-3 h-3 rounded-full bg-[#eab308]" />
                <div className="w-3 h-3 rounded-full bg-[#22c55e]" />
              </div>

              {/* Language name in top-right */}
              <span className="text-xs font-mono text-gray-500">
                {language.toLowerCase()}
              </span>
            </div>

            {/* Code Textarea */}
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Paste your ${language} code here...`}
              rows={9}
              className="w-full bg-[#12161f] text-gray-200 font-mono text-sm leading-relaxed p-5 focus:outline-none resize-y min-h-[220px]"
              spellCheck={false}
            />
          </div>
        </div>

        {/* Action Controls */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <button
              onClick={handleRunReview}
              disabled={isLoading}
              className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium py-3.5 px-6 rounded-xl flex-1 flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Review Code</span>
                </>
              )}
            </button>

            {/* Reset / Reload button */}
            <button
              onClick={handleReset}
              disabled={isLoading}
              title="Reset code"
              className="bg-[#12161f] border border-[#1e2536] hover:border-[#2d3748] text-gray-400 hover:text-white p-3.5 rounded-xl transition-colors flex items-center justify-center cursor-pointer disabled:opacity-50"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Loading Animation & Progress Indicator */}
          {isLoading && (
            <div className="space-y-3 pt-2">
              <p className="text-xs text-gray-400 text-center animate-pulse">
                Analyzing your code for bugs, security issues, and performance...
              </p>
              <div className="w-full bg-[#1e2536] h-1 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-blue-500 rounded-full animate-pulse w-3/4 mx-auto" />
              </div>
            </div>
          )}
        </div>

        {/* Review Results Section */}
        {result && !isLoading && (
          <div className="space-y-8 pt-4">
            {/* 1. Score Gauges (Code Quality, Security, Performance) */}
            <ScoreGauges result={result} />

            {/* 2. Summary Card */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                SUMMARY
              </h3>
              <div className="bg-[#12161f] border border-[#1e2536] rounded-2xl p-5 text-sm text-gray-300 leading-relaxed shadow-md">
                {result.summary}
              </div>
            </div>

            {/* 3. Issues Found */}
            <IssuesFoundList result={result} />

            {/* 4. Improved Code Box */}
            {result.improved_code && (
              <ImprovedCodeBox
                improvedCode={result.improved_code}
                language={language}
                filename={result.filename}
              />
            )}
          </div>
        )}
      </main>

      {/* Modals & Drawers */}
      <SampleModal
        isOpen={isSampleModalOpen}
        onClose={() => setIsSampleModalOpen(false)}
        onSelectSample={handleSelectSample}
      />

      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectReview={handleSelectHistoryReview}
        onDeleteReview={handleDeleteHistoryItem}
        onClearAll={handleClearHistory}
      />

      {result && (
        <ExportReportModal
          isOpen={isReportModalOpen}
          onClose={() => setIsReportModalOpen(false)}
          result={result}
          sourceCode={code}
        />
      )}
    </div>
  );
}
