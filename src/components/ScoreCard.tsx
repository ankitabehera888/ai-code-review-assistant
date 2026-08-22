import React from 'react';
import { 
  ShieldCheck, 
  Bug, 
  Zap, 
  CheckCircle2, 
  Sparkles
} from 'lucide-react';
import { ReviewResult } from '../types';

interface ScoreCardProps {
  result: ReviewResult;
}

export const ScoreCard: React.FC<ScoreCardProps> = ({ result }) => {
  const { overall_score, score_breakdown, summary, key_strengths, bugs, security_issues, performance_issues, code_quality } = result;

  // Grade calculation
  const getGradeInfo = (score: number) => {
    if (score >= 95) return { grade: 'A+', color: 'text-emerald-400', border: 'border-emerald-500/30', bg: 'bg-emerald-500/10', ring: '#10b981', label: 'Exceptional Quality' };
    if (score >= 85) return { grade: 'A', color: 'text-emerald-400', border: 'border-emerald-500/30', bg: 'bg-emerald-500/10', ring: '#10b981', label: 'High Quality' };
    if (score >= 70) return { grade: 'B', color: 'text-cyan-400', border: 'border-cyan-500/30', bg: 'bg-cyan-500/10', ring: '#06b6d4', label: 'Good / Minor Flaws' };
    if (score >= 50) return { grade: 'C', color: 'text-yellow-400', border: 'border-yellow-500/30', bg: 'bg-yellow-500/10', ring: '#eab308', label: 'Needs Improvement' };
    if (score >= 35) return { grade: 'D', color: 'text-orange-400', border: 'border-orange-500/30', bg: 'bg-orange-500/10', ring: '#f97316', label: 'Major Issues' };
    return { grade: 'F', color: 'text-red-400', border: 'border-red-500/30', bg: 'bg-red-500/10', ring: '#ef4444', label: 'Critical Risk' };
  };

  const gradeInfo = getGradeInfo(overall_score);

  // Issue counts
  const bugCount = bugs?.length || 0;
  const secCount = security_issues?.length || 0;
  const perfCount = performance_issues?.length || 0;
  const qualityCount = code_quality?.length || 0;
  const totalIssues = bugCount + secCount + perfCount + qualityCount;

  // Circumference for SVG gauge circle
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overall_score / 100) * circumference;

  return (
    <div className="bg-[#0f172a] border border-[#1e293b] rounded-lg p-5 sm:p-6 shadow-xl relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Score & Radial Gauge Section */}
        <div className="lg:col-span-4 flex flex-col sm:flex-row items-center gap-5 p-4 rounded-lg bg-[#0b0f1a] border border-[#1e293b]">
          <div className="relative flex items-center justify-center">
            <svg className="w-28 h-28 transform -rotate-90">
              <circle
                cx="56"
                cy="56"
                r={radius}
                className="text-[#1e293b]"
                strokeWidth="7"
                stroke="currentColor"
                fill="transparent"
              />
              <circle
                cx="56"
                cy="56"
                r={radius}
                stroke={gradeInfo.ring}
                strokeWidth="7"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-bold font-mono text-white tracking-tight">
                {overall_score}
              </span>
              <span className="text-[10px] uppercase font-semibold text-gray-400">
                Health Score
              </span>
            </div>
          </div>

          <div className="text-center sm:text-left space-y-1.5">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className={`text-lg font-bold font-mono px-2 py-0.5 rounded border ${gradeInfo.bg} ${gradeInfo.border} ${gradeInfo.color}`}>
                {gradeInfo.grade}
              </span>
              <span className="text-xs font-semibold text-gray-200">
                {gradeInfo.label}
              </span>
            </div>
            <p className="text-xs text-gray-400">
              {totalIssues === 0 
                ? 'No critical defects identified.' 
                : `${totalIssues} actionable ${totalIssues === 1 ? 'issue' : 'issues'} detected.`}
            </p>
          </div>
        </div>

        {/* Summary & Key Strengths */}
        <div className="lg:col-span-8 space-y-3.5">
          <div>
            <h3 className="text-xs font-bold text-gray-200 uppercase tracking-tight mb-1.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Review Summary
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              {summary}
            </p>
          </div>

          {/* Quick Issue Highlights / Pills */}
          <div className="flex flex-wrap gap-2 pt-1">
            {secCount > 0 && (
              <div className="flex items-center gap-2 bg-[#1e293b] px-3 py-1 rounded-full border border-[#334155]">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                <span className="text-[11px] text-gray-300 font-medium">{secCount} Security {secCount === 1 ? 'Vulnerability' : 'Vulnerabilities'}</span>
              </div>
            )}
            {bugCount > 0 && (
              <div className="flex items-center gap-2 bg-[#1e293b] px-3 py-1 rounded-full border border-[#334155]">
                <span className="w-2 h-2 rounded-full bg-red-400"></span>
                <span className="text-[11px] text-gray-300 font-medium">{bugCount} {bugCount === 1 ? 'Bug' : 'Bugs'} & Logic Errors</span>
              </div>
            )}
            {perfCount > 0 && (
              <div className="flex items-center gap-2 bg-[#1e293b] px-3 py-1 rounded-full border border-[#334155]">
                <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                <span className="text-[11px] text-gray-300 font-medium">{perfCount} Performance {perfCount === 1 ? 'Item' : 'Items'}</span>
              </div>
            )}
            {qualityCount > 0 && (
              <div className="flex items-center gap-2 bg-[#1e293b] px-3 py-1 rounded-full border border-[#334155]">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="text-[11px] text-gray-300 font-medium">{qualityCount} Quality Recommendations</span>
              </div>
            )}
          </div>

          {/* Quick Metrics Breakdown if present */}
          {score_breakdown && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              <div className="p-2.5 rounded-md bg-[#0b0f1a] border border-[#1e293b]">
                <div className="flex justify-between text-[11px] text-gray-400 mb-1">
                  <span>Security</span>
                  <span className="font-mono font-semibold text-white">{score_breakdown.security_score}%</span>
                </div>
                <div className="w-full bg-[#1e293b] h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-cyan-400 rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min(100, Math.max(0, score_breakdown.security_score))}%` }}
                  />
                </div>
              </div>

              <div className="p-2.5 rounded-md bg-[#0b0f1a] border border-[#1e293b]">
                <div className="flex justify-between text-[11px] text-gray-400 mb-1">
                  <span>Correctness</span>
                  <span className="font-mono font-semibold text-white">{score_breakdown.correctness_score}%</span>
                </div>
                <div className="w-full bg-[#1e293b] h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-indigo-400 rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min(100, Math.max(0, score_breakdown.correctness_score))}%` }}
                  />
                </div>
              </div>

              <div className="p-2.5 rounded-md bg-[#0b0f1a] border border-[#1e293b]">
                <div className="flex justify-between text-[11px] text-gray-400 mb-1">
                  <span>Performance</span>
                  <span className="font-mono font-semibold text-white">{score_breakdown.performance_score}%</span>
                </div>
                <div className="w-full bg-[#1e293b] h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-yellow-400 rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min(100, Math.max(0, score_breakdown.performance_score))}%` }}
                  />
                </div>
              </div>

              <div className="p-2.5 rounded-md bg-[#0b0f1a] border border-[#1e293b]">
                <div className="flex justify-between text-[11px] text-gray-400 mb-1">
                  <span>Quality</span>
                  <span className="font-mono font-semibold text-white">{score_breakdown.maintainability_score}%</span>
                </div>
                <div className="w-full bg-[#1e293b] h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-400 rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min(100, Math.max(0, score_breakdown.maintainability_score))}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Key strengths badge row */}
          {key_strengths && key_strengths.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] font-medium text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Strengths:
              </span>
              {key_strengths.map((str, i) => (
                <span 
                  key={i} 
                  className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 text-[11px] border border-emerald-500/20"
                >
                  {str}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
