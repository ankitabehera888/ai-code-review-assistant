import Prism from 'prismjs';

// Import essential Prism language definitions
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import 'prismjs/components/prism-go';
import 'prismjs/components/prism-rust';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-bash';

export function highlightCode(code: string, language: string): string {
  if (!code) return '';

  const normalizedLang = language.toLowerCase();
  let prismLang = Prism.languages[normalizedLang];

  if (!prismLang) {
    if (normalizedLang === 'c++' || normalizedLang === 'cpp') {
      prismLang = Prism.languages.cpp;
    } else if (normalizedLang === 'js' || normalizedLang === 'javascript/typescript') {
      prismLang = Prism.languages.javascript;
    } else if (normalizedLang === 'ts') {
      prismLang = Prism.languages.typescript;
    } else if (normalizedLang === 'py') {
      prismLang = Prism.languages.python;
    } else {
      prismLang = Prism.languages.javascript || Prism.languages.markup;
    }
  }

  if (prismLang) {
    try {
      return Prism.highlight(code, prismLang, normalizedLang);
    } catch {
      return escapeHtml(code);
    }
  }

  return escapeHtml(code);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
