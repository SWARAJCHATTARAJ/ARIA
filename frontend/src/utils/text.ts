/**
 * Turns a Markdown research answer into a short, readable plain-text preview:
 * drops citation markers ([[c:0]], [1]), headings, list bullets, tables, math delimiters
 * and emphasis, then cuts on a word boundary.
 */
export function toPlainPreview(markdown: string, maxLen = 220): string {
  if (!markdown) return '';
  let s = markdown
    .replace(/\[\[c:\d+\]\]/g, '')
    .replace(/\bc:\d+\b/g, '')
    .replace(/\[(\d+(?:\s*[,–-]\s*\d+)*)\]/g, '')
    .replace(/^\s*\|.*\|\s*$/gm, '')
    .replace(/^\s*(?:[-*_]\s*){3,}$/gm, '')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s*>\s?/gm, '')
    .replace(/^\s*(?:[-*•+]|\d+[.)])\s+/gm, '')
    .replace(/\$\$?([^$]*)\$\$?/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`~]+/g, '')
    .replace(/\\([a-zA-Z]+)/g, '$1');
  s = s.replace(/\s+([.,;:!?])/g, '$1').replace(/\s+/g, ' ').trim();
  if (s.length <= maxLen) return s;
  const cut = s.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > maxLen * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[,;:\s]+$/, '')}…`;
}

/**
 * Builds a readable, filesystem-safe export name from a research question, e.g.
 * "/focus on LLM scaling laws?" -> "llm-scaling-laws". Leading slash commands are dropped.
 */
export function exportBaseName(query: string | undefined | null, fallback: string): string {
  let q = (query || '').trim();
  q = q.replace(/^\/[a-z-]+\s*(?:on\s+)?/i, '').replace(/^(?:focus|compare|explain|summari[sz]e)\s+(?:on\s+)?/i, '');
  const slug = q
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
    .replace(/-+$/g, '');
  return slug || fallback;
}
