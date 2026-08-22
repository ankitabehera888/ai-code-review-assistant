import React, { useState } from 'react';
import { 
  Copy, 
  Check, 
  Download, 
  FileCode2, 
  Sparkles, 
  Split
} from 'lucide-react';
import { ChangeExplanation } from '../types';
import { highlightCode } from '../utils/codeHighlighter';

interface ImprovedCodeViewerProps {
  originalCode: string;
  improvedCode: string;
  language: string;
  changesMade: ChangeExplanation[];
}

export const ImprovedCodeViewer: React.FC<ImprovedCodeViewerProps> = ({
  originalCode,
  improvedCode,
  language,
  changesMade,
}) => {
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<'improved' | 'split'>('improved');

  const handleCopy = () => {
    if (!improvedCode) return;
    navigator.clipboard.writeText(improvedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!improvedCode) return;
    const extMap: Record<string, string> = {
      python: 'py',
      javascript: 'js',
      typescript: 'ts',
      java: 'java',
      cpp: 'cpp',
      c: 'c',
      go: 'go',
      rust: 'rs',
      php: 'php',
      ruby: 'rb',
      csharp: 'cs',
    };
    const ext = extMap[language.toLowerCase()] || 'txt';
    const blob = new Blob([improvedCode], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `improved_code.${ext}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const highlightedImproved = highlightCode(improvedCode, language);
  const highlightedOriginal = highlightCode(originalCode, language);

  const improvedLines = improvedCode ? improvedCode.split('\n') : [];
  const originalLines = originalCode ? originalCode.split('\n') : [];

  return (
    <div className="space-y-6">
      {/* Improved Code Container */}
      <div className="bg-[#0f172a] border border-[#1e293b] rounded-lg overflow-hidden shadow-xl">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#0b0f1a] border-b border-[#1e293b]">
          <div className="flex items-center space-x-2.5">
            <div className="p-1.5 rounded bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <FileCode2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-indigo-400 uppercase tracking-tight flex items-center gap-2">
                Improved Implementation
                <span className="px-2 py-0.2 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                  Fixed & Refactored
                </span>
              </h3>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* View Mode Toggle */}
            <div className="hidden sm:flex items-center p-0.5 rounded bg-[#1e293b] border border-[#334155] text-xs">
              <button
                onClick={() => setViewMode('improved')}
                className={`px-2.5 py-1 rounded transition-colors ${
                  viewMode === 'improved'
                    ? 'bg-indigo-600 text-white font-medium shadow-sm'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Clean View
              </button>
              <button
                onClick={() => setViewMode('split')}
                className={`px-2.5 py-1 rounded transition-colors flex items-center gap-1 ${
                  viewMode === 'split'
                    ? 'bg-indigo-600 text-white font-medium shadow-sm'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Split className="w-3 h-3" />
                <span>Side-by-Side</span>
              </button>
            </div>

            {/* Download Button */}
            <button
              onClick={handleDownload}
              className="inline-flex items-center px-2.5 py-1.5 rounded-md text-xs font-medium text-gray-300 bg-[#1e293b] hover:bg-[#2d3748] hover:text-white border border-[#334155] transition-colors"
              title="Download fixed code file"
            >
              <Download className="w-3.5 h-3.5 mr-1 text-gray-400" />
              <span className="hidden xs:inline">Download</span>
            </button>

            {/* Copy Button */}
            <button
              id="btn-copy-improved-code"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors shadow-sm active:scale-[0.98]"
              title="Copy improved code to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 mr-1 text-white" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 mr-1" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Code Content */}
        {viewMode === 'split' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#1e293b] bg-[#05080f]">
            {/* Original Side */}
            <div className="flex flex-col">
              <div className="px-3 py-1.5 bg-[#0b0f1a] border-b border-[#1e293b] text-[11px] font-mono text-gray-400 font-semibold flex items-center justify-between">
                <span>Original Code</span>
                <span>{originalLines.length} lines</span>
              </div>
              <div className="flex max-h-[500px] overflow-auto">
                <div className="w-10 py-3 bg-[#05080f] text-right pr-2 select-none border-r border-[#1e293b] font-mono text-xs text-gray-600">
                  {originalLines.map((_, i) => (
                    <div key={i} className="leading-6 h-6">{i + 1}</div>
                  ))}
                </div>
                <pre className="p-3 font-mono text-xs text-gray-300 leading-6 overflow-x-auto flex-1">
                  <code 
                    className={`language-${language}`}
                    dangerouslySetInnerHTML={{ __html: highlightedOriginal }} 
                  />
                </pre>
              </div>
            </div>

            {/* Improved Side */}
            <div className="flex flex-col">
              <div className="px-3 py-1.5 bg-[#0b0f1a] border-b border-[#1e293b] text-[11px] font-mono text-emerald-400 font-semibold flex items-center justify-between">
                <span>Improved Code (Fixed)</span>
                <span>{improvedLines.length} lines</span>
              </div>
              <div className="flex max-h-[500px] overflow-auto">
                <div className="w-10 py-3 bg-[#05080f] text-right pr-2 select-none border-r border-[#1e293b] font-mono text-xs text-gray-600">
                  {improvedLines.map((_, i) => (
                    <div key={i} className="leading-6 h-6">{i + 1}</div>
                  ))}
                </div>
                <pre className="p-3 font-mono text-xs text-gray-300 leading-6 overflow-x-auto flex-1">
                  <code 
                    className={`language-${language}`}
                    dangerouslySetInnerHTML={{ __html: highlightedImproved }} 
                  />
                </pre>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex bg-[#05080f] max-h-[550px] overflow-auto">
            <div className="w-12 py-3 bg-[#05080f] text-right pr-2 select-none border-r border-[#1e293b] font-mono text-xs text-gray-600">
              {improvedLines.map((_, i) => (
                <div key={i} className="leading-6 h-6">{i + 1}</div>
              ))}
            </div>
            <pre className="p-3 font-mono text-xs sm:text-sm text-gray-200 leading-6 overflow-x-auto flex-1">
              <code 
                className={`language-${language}`}
                dangerouslySetInnerHTML={{ __html: highlightedImproved }} 
              />
            </pre>
          </div>
        )}
      </div>

      {/* 9. CHANGES MADE SECTION */}
      {changesMade && changesMade.length > 0 && (
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-lg p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 rounded bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <Sparkles className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-gray-200 uppercase tracking-tight">
              Detailed Changes Made & Rationales ({changesMade.length})
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {changesMade.map((change, idx) => (
              <div 
                key={idx}
                className="p-4 rounded-md bg-[#0b0f1a] border border-[#1e293b] space-y-2 hover:border-[#334155] transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-600/20 text-indigo-300 border border-indigo-500/30">
                    {change.category}
                  </span>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-white mb-1">
                    {change.before_after_summary}
                  </h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {change.reason}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
