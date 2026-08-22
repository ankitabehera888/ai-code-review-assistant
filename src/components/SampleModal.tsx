import React from 'react';
import { X, Sparkles, AlertTriangle, ArrowRight } from 'lucide-react';
import { SAMPLE_CODES } from '../data/sampleCodes';
import { SampleCode } from '../types';

interface SampleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSample: (sample: SampleCode) => void;
}

export const SampleModal: React.FC<SampleModalProps> = ({
  isOpen,
  onClose,
  onSelectSample,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#05080f]/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[85vh] bg-[#0f172a] border border-[#1e293b] rounded-lg shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1e293b] bg-[#0f172a]">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded bg-indigo-600 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white leading-tight">
                Try Realistic Flawed Code Samples
              </h3>
              <p className="text-xs text-gray-400">
                Select a test snippet with realistic bugs, security flaws, and performance anti-patterns.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-gray-400 hover:text-white hover:bg-[#1e293b] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content List */}
        <div className="p-6 overflow-y-auto space-y-3 bg-[#0b0f1a]">
          {SAMPLE_CODES.map((sample) => (
            <div
              key={sample.id}
              onClick={() => {
                onSelectSample(sample);
                onClose();
              }}
              className="group cursor-pointer p-4 rounded-md border border-[#1e293b] hover:border-indigo-500/50 bg-[#0f172a] hover:bg-[#1e293b]/40 transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors">
                      {sample.title}
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-mono font-medium rounded bg-[#1e293b] text-gray-300 border border-[#334155] uppercase">
                      {sample.language}
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-medium rounded bg-yellow-500/10 text-yellow-300 border border-yellow-500/20 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" />
                      {sample.badge}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {sample.flaws_description}
                  </p>
                </div>
                <div className="flex-shrink-0 self-center">
                  <span className="inline-flex items-center text-xs font-medium text-indigo-400 group-hover:translate-x-0.5 transition-transform">
                    Load <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-[#0f172a] border-t border-[#1e293b] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-gray-300 hover:text-white bg-[#1e293b] border border-[#334155] rounded-md hover:bg-[#2d3748] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
