// markdown.ts

import katex from 'katex';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderMath(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expr.trim(), { throwOnError: false, displayMode });
  } catch {
    return escapeHtml(displayMode ? `\\[${expr}\\]` : `\\(${expr}\\)`);
  }
}

// A control character that cannot appear in normal blog text, used to shield
// rendered math HTML from escapeHtml() and the inline-formatting regexes below.
const MATH_MARKER = String.fromCharCode(0);

function inline(value: string): string {
  const mathTokens: string[] = [];
  const withPlaceholders = value.replace(/\\\(([\s\S]+?)\\\)/g, (_, expr: string) => {
    const token = `${MATH_MARKER}${mathTokens.length}${MATH_MARKER}`;
    mathTokens.push(renderMath(expr, false));
    return token;
  });

  let html = escapeHtml(withPlaceholders)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="noreferrer">$1</a>',
    );

  const markerPattern = new RegExp(`${MATH_MARKER}(\\d+)${MATH_MARKER}`, 'g');
  html = html.replace(markerPattern, (_, i: string) => mathTokens[Number(i)]);
  return html;
}

// A full line consisting of a single \( ... \) or \[ ... \] expression is
// rendered as a centered display equation rather than an inline one.
const BLOCK_MATH = /^\\(?:\(|\[)([\s\S]+)\\(?:\)|\])$/;

// A line of three or more -, *, or _ (optionally spaced out) is a horizontal rule.
const HR = /^ {0,3}([-*_])( *\1){2,} *$/;

export function markdownToHtml(source: string): string {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const html: string[] = [];
  let inList = false;
  let inCode = false;
  let code: string[] = [];

  const closeList = (): void => {
    if (inList) {
      html.push('</ul>');
      inList = false;
    }
  };

  for (const line of lines) {
    // Code blocks
    if (line.startsWith('```')) {
      if (inCode) {
        html.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`);
        code = [];
        inCode = false;
      } else {
        closeList();
        inCode = true;
      }
      continue;
    }

    if (inCode) {
      code.push(line);
      continue;
    }

    const blockMath = line.trim().match(BLOCK_MATH);

    // Headings
    if (/^### /.test(line)) {
      closeList();
      html.push(`<h3>${inline(line.slice(4))}</h3>`);
    } else if (/^## /.test(line)) {
      closeList();
      html.push(`<h2>${inline(line.slice(3))}</h2>`);
    } else if (/^# /.test(line)) {
      closeList();
      html.push(`<h1>${inline(line.slice(2))}</h1>`);

    // Horizontal rules
    } else if (HR.test(line)) {
      closeList();
      html.push('<hr />');

    // Blockquotes
    } else if (/^> /.test(line)) {
      closeList();
      html.push(`<blockquote>${inline(line.slice(2))}</blockquote>`);

    // Lists (-, *, +)
    } else if (/^[-*+] /.test(line)) {
      const trimmed = line.slice(2).trim();
      if (!trimmed) continue;

      if (!inList) {
        html.push('<ul>');
        inList = true;
      }
      html.push(`<li>${inline(trimmed)}</li>`);

    // Empty line
    } else if (line.trim() === '') {
      closeList();

    // A standalone display equation
    } else if (blockMath) {
      closeList();
      html.push(`<div class="katex-block">${renderMath(blockMath[1], true)}</div>`);

    // Paragraphs
    } else {
      closeList();
      html.push(`<p>${inline(line)}</p>`);
    }
  }

  closeList();

  if (inCode) {
    html.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`);
  }

  return html.join('');
}

export function readingTime(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function slugFromTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 180);
}
