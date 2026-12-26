// Rich-text HTML sanitizer backed by DOMPurify.
//
// Content is authored in the admin portal and rendered as HTML on the public
// site, so unsafe tags, event handlers and javascript: URLs must never reach
// the DOM. Both apps sanitize at render time (defense in depth: the admin
// also sanitizes before saving). The allowlist mirrors what the CreatePost
// editor can produce (headings, blockquote, code, inline images, tables,
// underline, alignment styles) while DOMPurify enforces safe URLs/attrs.

import DOMPurify from 'dompurify';

const ALLOWED_TAGS = [
  'p', 'br', 'div', 'span', 'b', 'strong', 'i', 'em', 'u', 's', 'strike',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'pre', 'code',
  'ul', 'ol', 'li', 'a', 'img', 'figure', 'figcaption', 'table', 'thead',
  'tbody', 'tr', 'th', 'td', 'hr',
] as const;

const ALLOWED_ATTR = [
  'href', 'target', 'rel', 'src', 'alt', 'title', 'colspan', 'rowspan', 'style',
] as const;

export function sanitizeHtml(html: string): string {
  if (!html) return '';
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [...ALLOWED_TAGS],
    ALLOWED_ATTR: [...ALLOWED_ATTR],
    ADD_ATTR: ['target'],
    FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'button', 'svg', 'math', 'link', 'meta', 'base'],
  });
}

export function htmlToText(html: string): string {
  if (!html) return '';
  const text = DOMPurify.sanitize(html, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] });
  return text.replace(/\s+/g, ' ').trim();
}
