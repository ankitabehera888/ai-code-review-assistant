import React from 'react';
import { Code2, Shield, Zap } from 'lucide-react';
import { ReviewResult } from '../types';

interface ScoreGaugesProps {
  result: ReviewResult;
}

interface GaugeProps {
  title: string;
  score: number;
  icon: React.ReactNode;
}

const CircularGauge: React.FC<GaugeProps> = ({ title, score, icon }) => {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const clampedScore = Math.min(100, Math.max(0, Math.round(score)));
  const strokeDashoffset = circumference - (clampedScore / 100) * circumference;

  return (
    <div className="bg-[#12161f] border border-[#1e2536] rounded-2xl p-6 flex flex-col items-center justify-center space-y-4 shadow-lg hover:border-[#2d3748] transition-all">
      {/* Top Icon */}
      <div className="text-emerald-400">
        {icon}
      </div>

      {/* Circle Gauge */}
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="48"
            cy="48"
            r={radius}
            className="text-[#1c2436]"
            strokeWidth="5"
            stroke="currentColor"
            fill="transparent"
          />
          <circle
            cx="48"
            cy="48"
            r={radius}
            stroke="#10b981"
            strokeWidth="5"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl sm:text-3xl font-bold font-mono text-white tracking-tight">
            {clampedScore}
          </span>
        </div>
      </div>

      {/* Label */}
      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
        {title}
      </span>
    </div>
  );
};

export const ScoreGauges: React.FC<ScoreGaugesProps> = ({ result }) => {
  const qualityScore = result.code_quality_score ?? result.score_breakdown?.maintainability_score ?? result.overall_score ?? 80;
  const securityScore = result.security_score ?? result.score_breakdown?.security_score ?? 100;
  const performanceScore = result.performance_score ?? result.score_breakdown?.performance_score ?? 90;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <CircularGauge
        title="CODE QUALITY"
        score={qualityScore}
        icon={<Code2 className="w-6 h-6 stroke-[2.2]" />}
      />

      <CircularGauge
        title="SECURITY"
        score={securityScore}
        icon={<Shield className="w-6 h-6 stroke-[2.2]" />}
      />

      <CircularGauge
        title="PERFORMANCE"
        score={performanceScore}
        icon={<Zap className="w-6 h-6 stroke-[2.2]" />}
      />
    </div>
  );
};
