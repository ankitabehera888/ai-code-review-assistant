import React from 'react';
import { CheckCircle2, Info, AlertTriangle, AlertCircle, Sparkles } from 'lucide-react';
import { FindingItem, ReviewResult } from '../types';

interface IssuesFoundListProps {
  result: ReviewResult;
}

export const IssuesFoundList: React.FC<IssuesFoundListProps> = ({ result }) => {
  // Normalize findings list from result
  let findings: FindingItem[] = [];

  if (result.findings && result.findings.length > 0) {
    findings = result.findings;
  } else {
    // Fallback normalization if model provided standard array breakdown
    if (result.bugs && result.bugs.length > 0) {
      result.bugs.forEach((b) => {
        const isCritical = b.severity === 'Critical' || b.severity === 'High';
        findings.push({
          type: isCritical ? 'ERROR' : 'WARN',
          title: b.title,
          description: b.description,
        });
      });
    }

    if (result.security_issues && result.security_issues.length > 0) {
      result.security_issues.forEach((s) => {
        findings.push({
          type: 'ERROR',
          title: s.title,
          description: s.description,
        });
      });
    }

    if (result.performance_issues && result.performance_issues.length > 0) {
      result.performance_issues.forEach((p) => {
        findings.push({
          type: 'WARN',
          title: p.problem,
          description: p.why_it_matters || p.suggested_optimization,
        });
      });
    }

    if (result.code_quality && result.code_quality.length > 0) {
      result.code_quality.forEach((q) => {
        findings.push({
          type: 'INFO',
          title: q.aspect,
          description: q.observation || q.improvement,
        });
      });
    }

    if (findings.length === 0) {
      findings.push({
        type: 'GOOD',
        title: 'Correctness',
        description: 'The logic of the code is correct and executes without errors.',
      });
    }
  }

  const renderBadge = (type: string) => {
    const t = type?.toUpperCase() || 'INFO';

    if (t === 'GOOD' || t === 'SUCCESS' || t === 'PASS') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>GOOD</span>
        </span>
      );
    }

    if (t === 'INFO') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
          <Info className="w-3.5 h-3.5" />
          <span>INFO</span>
        </span>
      );
    }

    if (t === 'WARN' || t === 'WARNING') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>WARN</span>
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/20">
        <AlertCircle className="w-3.5 h-3.5" />
        <span>ERROR</span>
      </span>
    );
  };

  return (
    <div className="space-y-2.5">
      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
        ISSUES FOUND ({findings.length})
      </h3>

      <div className="space-y-3">
        {findings.map((item, index) => (
          <div
            key={index}
            className="bg-[#12161f] border border-[#1e2536] rounded-2xl p-4 sm:p-5 flex flex-col space-y-2 hover:border-[#2d3748] transition-all shadow-md"
          >
            {/* Top row with badge + title */}
            <div className="flex flex-wrap items-center gap-2">
              {renderBadge(item.type)}
              <h4 className="text-sm font-semibold text-white">
                {item.title}
              </h4>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed pl-0.5">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
