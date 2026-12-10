// Minimal allowlist sanitizer for rich-text post HTML.
// Content is authored in the admin portal and rendered as HTML on the public
// site, so unsafe tags, event handlers and javascript: URLs must never reach
// the DOM. Both apps sanitize at render time (defense in depth: the admin
// also sanitizes before saving).

const ALLOWED_TAGS = new Set([
  'p', 'br', 'div', 'span', 'b', 'strong', 'i', 'em', 'u', 's', 'strike',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'pre', 'code',
  'ul', 'ol', 'li', 'a', 'img', 'figure', 'figcaption', 'table', 'thead',
  'tbody', 'tr', 'th', 'td', 'hr',
]);

const DROPPED_TAGS = new Set([
  'script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'button',
  'svg', 'math', 'link', 'meta', 'base',
]);

const ALLOWED_ATTRS = new Set(['href', 'src', 'alt', 'title', 'colspan', 'rowspan', 'style']);
const ALLOWED_STYLE_PROPS = new Set([
  'text-align', 'font-weight', 'font-style', 'text-decoration', 'color',
  'background-color', 'font-size',
]);

function isSafeUrl(value: string, isSrc: boolean): boolean {
  const url = value.trim().replace(/[\u0000-\u001F\u007F]/g, '');
  if (!url || url.startsWith('//') || url.includes('\\')) return false;
  if (/^https?:\/\//i.test(url)) return true;
  if (!isSrc && /^mailto:[^\s]+@[^\s]+/i.test(url)) return true;
  if (isSrc && /^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=]+$/i.test(url)) return true;
  // Same-origin absolute path, in-page anchor, or scheme-less relative path.
  // Anything with a scheme (javascript:, data:, vbscript:, ...) is rejected
  // because it does not match these patterns.
  if (url.startsWith('/') || url.startsWith('#')) return true;
  if (/^[a-zA-Z0-9._~/-]+(?:[?#][^\s]*)?$/.test(url) && !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(url)) return true;
  return false;
}

const UNSAFE_STYLE_VALUE = /url\s*\(|expression\s*\(|javascript:|-moz-binding|behavior/i;

export function sanitizeHtml(html: string): string {
  if (!html) return '';
  const doc = new DOMParser().parseFromString(html, 'text/html');

  const cleanNode = (element: Element) => {
    for (const child of Array.from(element.children)) {
      const tag = child.tagName.toLowerCase();

      if (DROPPED_TAGS.has(tag)) {
        child.remove();
        continue;
      }

      if (!ALLOWED_TAGS.has(tag)) {
        child.replaceWith(...Array.from(child.childNodes));
        continue;
      }

      for (const attr of Array.from(child.attributes)) {
        const name = attr.name.toLowerCase();
        const value = attr.value;

        if (!ALLOWED_ATTRS.has(name)) {
          child.removeAttribute(attr.name);
          continue;
        }

        if (name === 'href' || name === 'src') {
          if (!isSafeUrl(value, name === 'src')) child.removeAttribute(attr.name);
          else if (name === 'href') child.setAttribute('rel', 'noopener noreferrer');
          continue;
        }

        if (name === 'style') {
          const safeStyle = value
            .split(';')
            .map(declaration => declaration.trim())
            .filter(declaration => {
              const [property, ...rest] = declaration.split(':').map(part => part.trim().toLowerCase());
              return ALLOWED_STYLE_PROPS.has(property) && !UNSAFE_STYLE_VALUE.test(rest.join(':'));
            })
            .join('; ');
          if (safeStyle) child.setAttribute('style', safeStyle);
          else child.removeAttribute('style');
        }
      }

      cleanNode(child);
    }
  };

  cleanNode(doc.body);
  return doc.body.innerHTML;
}

export function htmlToText(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
}
