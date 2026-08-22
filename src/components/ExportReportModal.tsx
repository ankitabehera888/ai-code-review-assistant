import React, { useState } from 'react';
import { X, Copy, Check, Download, FileText } from 'lucide-react';
import { ReviewResult } from '../types';

interface ExportReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: ReviewResult;
  language?: string;
  sourceCode?: string;
}

export const ExportReportModal: React.FC<ExportReportModalProps> = ({
  isOpen,
  onClose,
  result,
  language = 'code',
  sourceCode,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !result) return null;

  const displayLang = result.metadata?.language || language;

  // Generate Markdown
  const generateMarkdown = () => {
    let md = `# 🛡️ AI Code Review Audit Report\n\n`;
    md += `**Date:** ${new Date().toUTCString()}\n`;
    md += `**Language:** ${displayLang.toUpperCase()}\n`;
    md += `**Overall Code Health Score:** ${result.overall_score || result.code_quality_score || 85}/100\n\n`;

    md += `### 📊 Score Breakdown\n`;
    md += `- **Code Quality:** ${result.code_quality_score ?? 80}%\n`;
    md += `- **Security:** ${result.security_score ?? 100}%\n`;
    md += `- **Performance:** ${result.performance_score ?? 90}%\n\n`;

    md += `## 📝 Executive Summary\n${result.summary}\n\n`;

    if (result.findings && result.findings.length > 0) {
      md += `## 🔍 Issues Found (${result.findings.length})\n`;
      result.findings.forEach((f, i) => {
        md += `### ${i + 1}. [${f.type}] ${f.title}\n`;
        md += `${f.description}\n\n`;
      });
    }

    if (result.bugs && result.bugs.length > 0) {
      md += `## 🐛 Bugs & Logical Errors (${result.bugs.length})\n`;
      result.bugs.forEach((b, i) => {
        md += `### ${i + 1}. [${b.severity}] ${b.title}\n`;
        if (b.location) md += `- **Location:** \`${b.location}\`\n`;
        md += `- **Explanation:** ${b.description}\n`;
        md += `- **Recommended Fix:** ${b.recommendation}\n\n`;
      });
    }

    if (result.security_issues && result.security_issues.length > 0) {
      md += `## 🔒 Security Vulnerabilities (${result.security_issues.length})\n`;
      result.security_issues.forEach((s, i) => {
        md += `### ${i + 1}. [${s.severity}] ${s.title}\n`;
        if (s.cwe_or_category) md += `- **Category:** ${s.cwe_or_category}\n`;
        if (s.location) md += `- **Location:** \`${s.location}\`\n`;
        md += `- **Threat Impact:** ${s.description}\n`;
        md += `- **Mitigation:** ${s.recommendation}\n\n`;
      });
    }

    if (result.performance_issues && result.performance_issues.length > 0) {
      md += `## ⚡ Performance Bottlenecks (${result.performance_issues.length})\n`;
      result.performance_issues.forEach((p, i) => {
        md += `### ${i + 1}. ${p.problem}\n`;
        if (p.complexity_impact) md += `- **Complexity Impact:** ${p.complexity_impact}\n`;
        md += `- **Why It Matters:** ${p.why_it_matters}\n`;
        md += `- **Optimization:** ${p.suggested_optimization}\n\n`;
      });
    }

    if (result.improved_code) {
      md += `## 🚀 Improved & Refactored Code\n\`\`\`${displayLang}\n${result.improved_code}\n\`\`\`\n\n`;
    }

    if (result.changes_made && result.changes_made.length > 0) {
      md += `## 📋 Changes Applied\n`;
      result.changes_made.forEach((c) => {
        md += `- **[${c.category}]** ${c.before_after_summary}: ${c.reason}\n`;
      });
      md += `\n`;
    }

    return md;
  };

  const markdownText = generateMarkdown();

  const handleCopy = () => {
    navigator.clipboard.writeText(markdownText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([markdownText], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `code_review_report_${Date.now()}.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#05080f]/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[85vh] bg-[#0f172a] border border-[#1e293b] rounded-lg shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1e293b] bg-[#0f172a]">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white leading-tight">
                Export Code Review Audit Report
              </h3>
              <p className="text-xs text-gray-400">
                Formatted in Markdown ready to paste into GitHub PRs, GitLab MRs, or Jira tickets.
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

        {/* Markdown Preview Area */}
        <div className="p-6 overflow-y-auto flex-1 bg-[#05080f]">
          <pre className="text-xs font-mono text-gray-300 whitespace-pre-wrap leading-relaxed">
            {markdownText}
          </pre>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-3.5 bg-[#0f172a] border-t border-[#1e293b] flex items-center justify-between">
          <span className="text-xs text-gray-500 font-mono">
            {markdownText.length} characters
          </span>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleDownload}
              className="inline-flex items-center px-3 py-1.5 rounded-md text-xs font-medium text-gray-300 bg-[#1e293b] hover:bg-[#2d3748] hover:text-white border border-[#334155] transition-colors"
            >
              <Download className="w-3.5 h-3.5 mr-1" />
              Download .md
            </button>
            <button
              onClick={handleCopy}
              className="inline-flex items-center px-4 py-1.5 rounded-md text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors shadow-sm"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 mr-1 text-white" />
                  Copied Report!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 mr-1" />
                  Copy Markdown
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
