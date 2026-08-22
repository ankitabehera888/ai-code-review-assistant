import React, { useState } from 'react';
import { 
  Bug, 
  ShieldAlert, 
  Zap, 
  Sparkles, 
  CheckCircle, 
  ChevronDown, 
  ChevronUp, 
  MapPin, 
  Wrench, 
  Shield,
  Layers
} from 'lucide-react';
import { ReviewResult } from '../types';

interface IssuesListProps {
  result: ReviewResult;
}

type TabType = 'all' | 'bugs' | 'security' | 'performance' | 'quality';

export const IssuesList: React.FC<IssuesListProps> = ({ result }) => {
  const { bugs, security_issues, performance_issues, code_quality } = result;
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const getSeverityBadge = (severity?: string) => {
    const s = (severity || 'Medium').toLowerCase();
    if (s.includes('crit')) {
      return {
        label: 'Critical',
        bg: 'bg-red-500/10 text-red-400 border-red-500/30',
        dot: 'bg-red-500',
      };
    }
    if (s.includes('high')) {
      return {
        label: 'High',
        bg: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
        dot: 'bg-orange-500',
      };
    }
    if (s.includes('med')) {
      return {
        label: 'Medium',
        bg: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
        dot: 'bg-yellow-500',
      };
    }
    return {
      label: 'Low',
      bg: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
      dot: 'bg-blue-500',
    };
  };

  const totalBugs = bugs?.length || 0;
  const totalSec = security_issues?.length || 0;
  const totalPerf = performance_issues?.length || 0;
  const totalQuality = code_quality?.length || 0;
  const grandTotal = totalBugs + totalSec + totalPerf + totalQuality;

  return (
    <div className="bg-[#0f172a] border border-[#1e293b] rounded-lg overflow-hidden shadow-xl">
      {/* Category Tabs Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#0b0f1a] border-b border-[#1e293b]">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'all'
                ? 'bg-[#1e293b] text-white border border-[#334155]'
                : 'text-gray-400 hover:text-white hover:bg-[#1e293b]/50 border border-transparent'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-indigo-400" />
            <span>All Findings</span>
            <span className="px-1.5 py-0.2 rounded bg-[#0b0f1a] text-[10px] font-mono text-gray-300 border border-[#1e293b]">
              {grandTotal}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('bugs')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'bugs'
                ? 'bg-red-500/10 text-red-300 border border-red-500/30'
                : 'text-gray-400 hover:text-white hover:bg-[#1e293b]/50 border border-transparent'
            }`}
          >
            <Bug className="w-3.5 h-3.5 text-red-400" />
            <span>Bugs & Errors</span>
            <span className="px-1.5 py-0.2 rounded bg-[#0b0f1a] text-[10px] font-mono text-red-400 border border-[#1e293b]">
              {totalBugs}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'security'
                ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                : 'text-gray-400 hover:text-white hover:bg-[#1e293b]/50 border border-transparent'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5 text-cyan-400" />
            <span>Security</span>
            <span className="px-1.5 py-0.2 rounded bg-[#0b0f1a] text-[10px] font-mono text-cyan-300 border border-[#1e293b]">
              {totalSec}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('performance')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'performance'
                ? 'bg-yellow-500/10 text-yellow-300 border border-yellow-500/30'
                : 'text-gray-400 hover:text-white hover:bg-[#1e293b]/50 border border-transparent'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-yellow-400" />
            <span>Performance</span>
            <span className="px-1.5 py-0.2 rounded bg-[#0b0f1a] text-[10px] font-mono text-yellow-400 border border-[#1e293b]">
              {totalPerf}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('quality')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'quality'
                ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                : 'text-gray-400 hover:text-white hover:bg-[#1e293b]/50 border border-transparent'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Code Quality</span>
            <span className="px-1.5 py-0.2 rounded bg-[#0b0f1a] text-[10px] font-mono text-emerald-400 border border-[#1e293b]">
              {totalQuality}
            </span>
          </button>
        </div>
      </div>

      {/* Content Feed */}
      <div className="p-4 sm:p-5 space-y-4">
        {grandTotal === 0 && (
          <div className="py-12 text-center text-gray-400 space-y-2">
            <CheckCircle className="w-10 h-10 text-emerald-400 mx-auto" />
            <p className="text-sm font-semibold text-gray-200">No issues found in this code snippet</p>
            <p className="text-xs text-gray-500">The submitted code meets standard safety, performance, and style guidelines.</p>
          </div>
        )}

        {/* 1. BUGS SECTION */}
        {(activeTab === 'all' || activeTab === 'bugs') && bugs && bugs.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-xs font-bold text-red-400 uppercase tracking-wider">
              <Bug className="w-4 h-4" />
              <span>Bugs & Logical Errors ({bugs.length})</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {bugs.map((bug, index) => {
                const itemId = `bug-${index}`;
                const isExpanded = expandedItems[itemId] ?? true;
                const sev = getSeverityBadge(bug.severity);

                return (
                  <div
                    key={itemId}
                    className="rounded-lg border border-red-500/30 bg-[#0b0f1a] hover:border-red-500/50 transition-colors overflow-hidden flex flex-col"
                  >
                    <div
                      onClick={() => toggleExpand(itemId)}
                      className="p-3.5 cursor-pointer flex items-start justify-between gap-3 select-none"
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${sev.bg}`}>
                            {sev.label} Bug
                          </span>

                          {bug.location && (
                            <span className="inline-flex items-center text-xs text-gray-500 font-mono">
                              <MapPin className="w-3 h-3 mr-1 text-gray-600" />
                              {bug.location}
                            </span>
                          )}
                        </div>

                        <h4 className="text-sm font-semibold text-white">
                          {bug.title}
                        </h4>
                      </div>

                      <button className="text-gray-400 hover:text-white p-1">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="px-3.5 pb-3.5 pt-1 border-t border-[#1e293b] space-y-2.5 text-xs">
                        <div>
                          <p className="text-gray-400 leading-relaxed">
                            {bug.description}
                          </p>
                        </div>

                        <div className="text-[11px] text-emerald-400 font-mono bg-emerald-500/5 border border-emerald-500/20 p-2.5 rounded space-y-1">
                          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">
                            Fix:
                          </span>
                          <span className="text-gray-200">
                            {bug.recommendation}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 2. SECURITY ISSUES SECTION */}
        {(activeTab === 'all' || activeTab === 'security') && security_issues && security_issues.length > 0 && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center space-x-2 text-xs font-bold text-cyan-400 uppercase tracking-wider">
              <ShieldAlert className="w-4 h-4" />
              <span>Security Vulnerabilities ({security_issues.length})</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {security_issues.map((sec, index) => {
                const itemId = `sec-${index}`;
                const isExpanded = expandedItems[itemId] ?? true;
                const sev = getSeverityBadge(sec.severity);

                return (
                  <div
                    key={itemId}
                    className="rounded-lg border border-red-500/30 bg-[#0b0f1a] hover:border-red-500/50 transition-colors overflow-hidden flex flex-col"
                  >
                    <div
                      onClick={() => toggleExpand(itemId)}
                      className="p-3.5 cursor-pointer flex items-start justify-between gap-3 select-none"
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${sev.bg}`}>
                            {sev.label} Vulnerability
                          </span>

                          {sec.location && (
                            <span className="inline-flex items-center text-xs text-gray-500 font-mono">
                              <MapPin className="w-3 h-3 mr-1 text-gray-600" />
                              {sec.location}
                            </span>
                          )}

                          {sec.cwe_or_category && (
                            <span className="inline-flex items-center text-[10px] font-mono text-cyan-400 bg-cyan-950/40 px-1.5 py-0.5 rounded border border-cyan-800/40">
                              <Shield className="w-3 h-3 mr-1" />
                              {sec.cwe_or_category}
                            </span>
                          )}
                        </div>

                        <h4 className="text-sm font-semibold text-white">
                          {sec.title}
                        </h4>
                      </div>

                      <button className="text-gray-400 hover:text-white p-1">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="px-3.5 pb-3.5 pt-1 border-t border-[#1e293b] space-y-2.5 text-xs">
                        <div>
                          <p className="text-gray-400 leading-relaxed">
                            {sec.description}
                          </p>
                        </div>

                        <div className="text-[11px] text-emerald-400 font-mono bg-emerald-500/5 border border-emerald-500/20 p-2.5 rounded space-y-1">
                          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">
                            Mitigation:
                          </span>
                          <span className="text-gray-200">
                            {sec.recommendation}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. PERFORMANCE ISSUES SECTION */}
        {(activeTab === 'all' || activeTab === 'performance') && performance_issues && performance_issues.length > 0 && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center space-x-2 text-xs font-bold text-yellow-400 uppercase tracking-wider">
              <Zap className="w-4 h-4" />
              <span>Performance & Complexity ({performance_issues.length})</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {performance_issues.map((perf, index) => {
                const itemId = `perf-${index}`;
                const isExpanded = expandedItems[itemId] ?? true;

                return (
                  <div
                    key={itemId}
                    className="rounded-lg border border-yellow-500/30 bg-[#0b0f1a] hover:border-yellow-500/50 transition-colors overflow-hidden flex flex-col"
                  >
                    <div
                      onClick={() => toggleExpand(itemId)}
                      className="p-3.5 cursor-pointer flex items-start justify-between gap-3 select-none"
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-yellow-400 uppercase bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20">
                            Performance
                          </span>
                          {perf.complexity_impact && (
                            <span className="text-xs text-gray-500 font-mono">
                              {perf.complexity_impact}
                            </span>
                          )}
                        </div>

                        <h4 className="text-sm font-semibold text-white">
                          {perf.problem}
                        </h4>
                      </div>

                      <button className="text-gray-400 hover:text-white p-1">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="px-3.5 pb-3.5 pt-1 border-t border-[#1e293b] space-y-2.5 text-xs">
                        <div>
                          <p className="text-gray-400 leading-relaxed">
                            {perf.why_it_matters}
                          </p>
                        </div>

                        <div className="text-[11px] text-emerald-400 font-mono bg-emerald-500/5 border border-emerald-500/20 p-2.5 rounded space-y-1">
                          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">
                            Optimization:
                          </span>
                          <span className="text-gray-200">
                            {perf.suggested_optimization}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 4. CODE QUALITY SECTION */}
        {(activeTab === 'all' || activeTab === 'quality') && code_quality && code_quality.length > 0 && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Code Quality & Best Practices ({code_quality.length})</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {code_quality.map((item, index) => {
                const itemId = `quality-${index}`;
                const isExpanded = expandedItems[itemId] ?? true;

                return (
                  <div
                    key={itemId}
                    className="rounded-lg border border-[#1e293b] bg-[#0b0f1a] hover:border-[#334155] transition-colors overflow-hidden flex flex-col"
                  >
                    <div
                      onClick={() => toggleExpand(itemId)}
                      className="p-3.5 cursor-pointer flex items-start justify-between gap-3 select-none"
                    >
                      <div className="space-y-1.5 flex-1">
                        <span className="inline-flex items-center text-[10px] font-bold text-emerald-400 uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                          {item.aspect}
                        </span>

                        <h4 className="text-sm font-semibold text-white">
                          {item.observation}
                        </h4>
                      </div>

                      <button className="text-gray-400 hover:text-white p-1">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="px-3.5 pb-3.5 pt-1 border-t border-[#1e293b] space-y-2.5 text-xs">
                        <div className="text-[11px] text-emerald-400 font-mono bg-emerald-500/5 border border-emerald-500/20 p-2.5 rounded space-y-1">
                          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">
                            Recommendation:
                          </span>
                          <span className="text-gray-200">
                            {item.improvement}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
