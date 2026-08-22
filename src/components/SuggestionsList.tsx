import React from 'react';
import { Lightbulb } from 'lucide-react';

interface SuggestionsListProps {
  suggestions: string[];
}

export const SuggestionsList: React.FC<SuggestionsListProps> = ({ suggestions }) => {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <div className="bg-[#0f172a] border border-[#1e293b] rounded-lg p-5 sm:p-6 shadow-xl space-y-4">
      <div className="flex items-center space-x-2">
        <div className="p-1.5 rounded bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
          <Lightbulb className="w-4 h-4" />
        </div>
        <h3 className="text-xs font-bold text-gray-200 uppercase tracking-tight">
          Actionable Engineering Next Steps ({suggestions.length})
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {suggestions.map((suggestion, idx) => (
          <div
            key={idx}
            className="flex items-start space-x-3 p-3.5 rounded-md bg-[#0b0f1a] border border-[#1e293b] hover:border-[#334155] transition-colors"
          >
            <div className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 flex items-center justify-center text-xs font-mono font-bold">
              {idx + 1}
            </div>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              {suggestion}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
