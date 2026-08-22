import React from 'react';
import { X, Clock, Trash2, Code2, Calendar } from 'lucide-react';
import { SavedReview } from '../types';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: SavedReview[];
  onSelectReview: (review: SavedReview) => void;
  onClearHistory: () => void;
  onDeleteReview: (id: string, e: React.MouseEvent) => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  history,
  onSelectReview,
  onClearHistory,
  onDeleteReview,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#05080f]/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-[#0f172a] border-l border-[#1e293b] shadow-2xl flex flex-col h-full overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#1e293b] bg-[#0f172a]">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-tight">
              Review History ({history.length})
            </h3>
          </div>
          <div className="flex items-center space-x-2">
            {history.length > 0 && (
              <button
                onClick={onClearHistory}
                className="text-xs text-red-400 hover:text-red-300 px-2 py-1 rounded hover:bg-red-500/10 transition-colors"
                title="Clear all saved history"
              >
                Clear All
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1 rounded-md text-gray-400 hover:text-white hover:bg-[#1e293b] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* History List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#0b0f1a]">
          {history.length === 0 ? (
            <div className="py-16 text-center text-gray-400 space-y-2">
              <Code2 className="w-8 h-8 text-gray-600 mx-auto" />
              <p className="text-sm text-gray-300">No review history yet</p>
              <p className="text-xs text-gray-500">Run a code review to automatically save it for reference.</p>
            </div>
          ) : (
            history.map((item) => {
              const dateStr = new Date(item.timestamp).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
                month: 'short',
                day: 'numeric',
              });

              return (
                <div
                  key={item.id}
                  onClick={() => {
                    onSelectReview(item);
                    onClose();
                  }}
                  className="group relative cursor-pointer p-3.5 rounded-md border border-[#1e293b] bg-[#0f172a] hover:border-indigo-500/50 hover:bg-[#1e293b]/40 transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-0.5 text-[10px] font-mono font-medium rounded bg-[#1e293b] text-gray-300 border border-[#334155] uppercase">
                          {item.language}
                        </span>
                        <span className="text-xs font-semibold text-gray-200 group-hover:text-indigo-400 transition-colors">
                          Score: {item.overallScore}/100
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 line-clamp-2">
                        {item.snippetTitle || item.result.summary}
                      </p>
                      <div className="flex items-center text-[10px] text-gray-500 pt-1">
                        <Calendar className="w-3 h-3 mr-1" />
                        <span>{dateStr}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1">
                      <button
                        onClick={(e) => onDeleteReview(item.id, e)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-all"
                        title="Delete this history entry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
