import React, { useRef, useState } from 'react';
import { 
  Play, 
  Trash2, 
  Sparkles, 
  Upload, 
  Copy, 
  Check, 
  AlertCircle
} from 'lucide-react';
import { Language, SampleCode } from '../types';

interface CodeEditorProps {
  code: string;
  onChangeCode: (code: string) => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  focus: string;
  onChangeFocus: (focus: string) => void;
  onReview: () => void;
  onClear: () => void;
  onOpenSamples: () => void;
  isLoading: boolean;
  onSelectSample: (sample: SampleCode) => void;
}

const LANGUAGES: { value: Language; label: string }[] = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'cpp', label: 'C++' },
  { value: 'go', label: 'Go' },
  { value: 'rust', label: 'Rust' },
  { value: 'php', label: 'PHP' },
  { value: 'ruby', label: 'Ruby' },
  { value: 'csharp', label: 'C#' },
  { value: 'swift', label: 'Swift' },
  { value: 'kotlin', label: 'Kotlin' },
];

const FOCUS_MODES = [
  { id: 'comprehensive', label: 'Comprehensive (All Categories)' },
  { id: 'security', label: 'Deep Security Audit (OWASP / Vulnerabilities)' },
  { id: 'performance', label: 'Performance & Complexity' },
  { id: 'clean_code', label: 'Code Quality & Maintainability' },
];

export const CodeEditor: React.FC<CodeEditorProps> = ({
  code,
  onChangeCode,
  language,
  onChangeLanguage,
  focus,
  onChangeFocus,
  onReview,
  onClear,
  onOpenSamples,
  isLoading,
}) => {
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Line count and character calculation
  const lines = code ? code.split('\n') : [''];
  const lineCount = lines.length;
  const charCount = code.length;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Support Tab key indentation inside editor
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.currentTarget.selectionStart;
      const end = e.currentTarget.selectionEnd;
      const newCode = code.substring(0, start) + '    ' + code.substring(end);
      onChangeCode(newCode);

      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 4;
        }
      }, 0);
    }
  };

  const handleCopy = () => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Detect language from extension
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext === 'py') onChangeLanguage('python');
    else if (ext === 'js' || ext === 'jsx') onChangeLanguage('javascript');
    else if (ext === 'ts' || ext === 'tsx') onChangeLanguage('typescript');
    else if (ext === 'java') onChangeLanguage('java');
    else if (ext === 'cpp' || ext === 'cc' || ext === 'cxx' || ext === 'hpp') onChangeLanguage('cpp');
    else if (ext === 'c' || ext === 'h') onChangeLanguage('c');
    else if (ext === 'go') onChangeLanguage('go');
    else if (ext === 'rs') onChangeLanguage('rust');
    else if (ext === 'php') onChangeLanguage('php');
    else if (ext === 'rb') onChangeLanguage('ruby');
    else if (ext === 'cs') onChangeLanguage('csharp');

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        onChangeCode(content);
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="bg-[#0b0f1a] border border-[#1e293b] rounded-lg overflow-hidden shadow-2xl flex flex-col h-full">
      {/* Editor Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#0f172a] border-b border-[#1e293b]">
        <div className="flex flex-wrap items-center gap-3">
          {/* Language Dropdown */}
          <div className="flex items-center gap-2">
            <label className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Language</label>
            <select
              id="select-language"
              value={language}
              onChange={(e) => onChangeLanguage(e.target.value as Language)}
              disabled={isLoading}
              className="bg-[#1e293b] border border-[#334155] text-white text-xs rounded-md px-2.5 py-1.5 font-medium focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.value} value={lang.value}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          {/* Review Focus Dropdown */}
          <div className="flex items-center gap-2">
            <label className="text-[10px] uppercase tracking-wider text-gray-400 font-bold hidden sm:inline">Focus</label>
            <select
              id="select-focus"
              value={focus}
              onChange={(e) => onChangeFocus(e.target.value)}
              disabled={isLoading}
              className="bg-[#1e293b] border border-[#334155] text-white text-xs rounded-md px-2.5 py-1.5 font-medium focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors max-w-[200px] sm:max-w-none truncate"
            >
              {FOCUS_MODES.map((mode) => (
                <option key={mode.id} value={mode.label}>
                  {mode.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Actions (Samples, Upload, Copy, Clear) */}
        <div className="flex items-center gap-2">
          <button
            id="btn-sample-code"
            onClick={onOpenSamples}
            disabled={isLoading}
            className="inline-flex items-center px-2.5 py-1.5 text-xs font-medium rounded-md text-indigo-300 bg-[#1e293b] hover:bg-[#2d3748] border border-[#334155] transition-colors"
            title="Load flawed sample codes for testing"
          >
            <Sparkles className="w-3.5 h-3.5 mr-1 text-indigo-400" />
            <span className="hidden xs:inline">Try</span> Sample Code
          </button>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            className="hidden"
            accept=".py,.js,.jsx,.ts,.tsx,.java,.cpp,.c,.h,.hpp,.go,.rs,.php,.rb,.cs,.txt,.json,.sql"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading}
            className="p-1.5 text-gray-400 hover:text-white hover:bg-[#1e293b] border border-[#334155] rounded-md transition-colors"
            title="Upload source code file"
          >
            <Upload className="w-4 h-4" />
          </button>

          {code && (
            <>
              <button
                onClick={handleCopy}
                disabled={isLoading}
                className="p-1.5 text-gray-400 hover:text-white hover:bg-[#1e293b] border border-[#334155] rounded-md transition-colors"
                title="Copy code to clipboard"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
              <button
                id="btn-clear-code"
                onClick={onClear}
                disabled={isLoading}
                className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 border border-[#334155] rounded-md transition-colors"
                title="Clear code"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Code Textarea & Line Numbers */}
      <div className="relative flex-1 flex bg-[#05080f] min-h-[340px] max-h-[560px] overflow-hidden">
        {/* Line Numbers Gutter */}
        <div className="w-12 py-3 bg-[#05080f] text-right pr-2 select-none border-r border-[#1e293b] font-mono text-xs text-gray-600 overflow-hidden">
          {lines.map((_, i) => (
            <div key={i} className="leading-6 h-6">
              {i + 1}
            </div>
          ))}
        </div>

        {/* Textarea */}
        <textarea
          id="code-input-textarea"
          ref={textareaRef}
          value={code}
          onChange={(e) => onChangeCode(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          placeholder={`// Paste or write your ${language} source code here...\n// Or click "Try Sample Code" above to load realistic test code.`}
          className="flex-1 p-3 bg-transparent font-mono text-xs sm:text-sm text-indigo-200 placeholder-gray-600 focus:outline-none resize-none leading-6 overflow-y-auto whitespace-pre tab-4"
          spellCheck={false}
        />
      </div>

      {/* Footer Bar: Stats & Main Submit Button */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#0f172a] border-t border-[#1e293b]">
        {/* Metadata info */}
        <div className="flex items-center space-x-3 text-xs text-gray-400 font-mono">
          <span>{lineCount} {lineCount === 1 ? 'line' : 'lines'}</span>
          <span className="text-gray-600">•</span>
          <span>{charCount} chars</span>
          {charCount > 40000 && (
            <span className="text-yellow-400 flex items-center gap-1 font-sans">
              <AlertCircle className="w-3.5 h-3.5" /> Approaching max length
            </span>
          )}
        </div>

        {/* Review Button */}
        <div className="flex items-center gap-2">
          {code && (
            <button
              onClick={onClear}
              disabled={isLoading}
              className="px-3.5 py-2 text-xs font-medium text-gray-400 hover:text-white bg-transparent border border-[#334155] rounded-md hover:bg-[#1e293b] transition-colors"
            >
              Clear
            </button>
          )}

          <button
            id="btn-submit-review"
            onClick={onReview}
            disabled={isLoading || !code.trim()}
            className={`inline-flex items-center justify-center px-5 py-2 rounded-md font-semibold text-xs sm:text-sm text-white transition-all duration-200 shadow-sm ${
              isLoading || !code.trim()
                ? 'bg-[#1e293b] text-gray-500 cursor-not-allowed border border-[#334155]'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white active:scale-[0.98]'
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Analyzing Code...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 mr-2 fill-current" />
                <span>Review Code</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
