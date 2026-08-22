import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Language } from '../types';

interface ImprovedCodeBoxProps {
  improvedCode: string;
  language: Language;
  filename?: string;
}

export const ImprovedCodeBox: React.FC<ImprovedCodeBoxProps> = ({
  improvedCode,
  language,
  filename,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!improvedCode) return;
    navigator.clipboard.writeText(improvedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getDisplayFilename = () => {
    if (filename && filename.trim()) return filename;
    return `improved.${language.toLowerCase()}`;
  };

  return (
    <div className="space-y-2.5">
      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
        IMPROVED CODE
      </h3>

      <div className="bg-[#12161f] border border-[#1e2536] rounded-2xl overflow-hidden shadow-2xl">
        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#0d1017] border-b border-[#1e2536]">
          {/* Left: macOS dots + Filename */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1.5">
              <div className="w-3 h-3 rounded-full bg-[#ef4444]" />
              <div className="w-3 h-3 rounded-full bg-[#eab308]" />
              <div className="w-3 h-3 rounded-full bg-[#22c55e]" />
            </div>
            <span className="text-xs font-mono text-gray-400 ml-2">
              {getDisplayFilename()}
            </span>
          </div>

          {/* Right: Copy Button */}
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white px-2.5 py-1 rounded-md hover:bg-[#1e2536] transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-medium">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Code Content */}
        <pre className="p-5 font-mono text-sm leading-relaxed text-gray-200 overflow-x-auto bg-[#12161f]">
          <code>{improvedCode}</code>
        </pre>
      </div>
    </div>
  );
};
