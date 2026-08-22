import React from 'react';
import { 
  Code2, 
  History, 
  FileText, 
  Sparkles, 
} from 'lucide-react';

interface HeaderProps {
  historyCount: number;
  onOpenHistory: () => void;
  onOpenReport?: () => void;
  hasResult: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  historyCount,
  onOpenHistory,
  onOpenReport,
  hasResult,
}) => {
  return (
    <header className="border-b border-[#1e293b] bg-[#0f172a] sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Branding */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center shadow-sm">
              <Code2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-base sm:text-lg font-bold text-white leading-tight">
                  AI Code Review Assistant
                </h1>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 text-[11px] font-medium rounded-full bg-[#1e293b] text-indigo-400 border border-[#334155]">
                  <Sparkles className="w-3 h-3 mr-1 text-indigo-400" /> Gemini 3.7
                </span>
              </div>
              <p className="text-xs text-gray-400 hidden sm:block">
                Analyze. Improve. Write Better Code.
              </p>
            </div>
          </div>

          {/* Action Items */}
          <div className="flex items-center gap-2 sm:gap-3">
            {hasResult && onOpenReport && (
              <button
                id="btn-export-report"
                onClick={onOpenReport}
                className="inline-flex items-center px-3 py-1.5 rounded-md text-xs font-medium text-gray-300 bg-[#1e293b] hover:bg-[#2d3748] hover:text-white border border-[#334155] transition-colors"
                title="Export structured Markdown report"
              >
                <FileText className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />
                <span>Export Report</span>
              </button>
            )}

            <button
              id="btn-toggle-history"
              onClick={onOpenHistory}
              className="relative inline-flex items-center px-3 py-1.5 rounded-md text-xs font-medium text-gray-300 bg-[#1e293b] hover:bg-[#2d3748] hover:text-white border border-[#334155] transition-colors"
              title="View recent review history"
            >
              <History className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />
              <span>History</span>
              {historyCount > 0 && (
                <span className="ml-1.5 px-1.5 py-0.2 rounded-full bg-indigo-600/30 text-indigo-300 font-semibold text-[10px] border border-indigo-500/30">
                  {historyCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
