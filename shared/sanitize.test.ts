import { describe, expect, it } from 'vitest';
import { htmlToText, sanitizeHtml } from './sanitize';

describe('sanitizeHtml (DOMPurify)', () => {
  it('empty input stays empty', () => {
    expect(sanitizeHtml('')).toBe('');
    expect(sanitizeHtml(null as unknown as string)).toBe('');
  });

  it('strips <script> tags and their payload', () => {
    const out = sanitizeHtml('<p>hi</p><script>alert(1)</script>');
    expect(out.toLowerCase()).not.toContain('<script');
    expect(out.toLowerCase()).not.toContain('alert');
    expect(out).toContain('hi');
  });

  it('strips event-handler attributes such as onerror', () => {
    const out = sanitizeHtml('<img src="https://example.com/a.png" onerror="alert(1)" alt="x">');
    expect(out.toLowerCase()).not.toContain('onerror');
    expect(out).toContain('src="https://example.com/a.png"');
    expect(out).toContain('alt="x"');
  });

  it('strips javascript: hrefs but keeps link text', () => {
    const out = sanitizeHtml('<a href="javascript:alert(1)">click</a>');
    expect(out.toLowerCase()).not.toContain('javascript:');
    expect(out).toContain('click');
  });

  it('preserves allowed formatting tags', () => {
    const html =
      '<p><strong>bold</strong> <em>italic</em></p><ul><li>one</li><li>two</li></ul>' +
      '<ol><li>first</li></ol><a href="https://example.com">link</a><br>';
    const out = sanitizeHtml(html);
    expect(out).toContain('<strong>bold</strong>');
    expect(out).toContain('<em>italic</em>');
    expect(out).toContain('<ul>');
    expect(out).toContain('<li>one</li>');
    expect(out).toContain('<ol>');
    expect(out).toContain('<li>first</li>');
    expect(out).toContain('<a href="https://example.com">link</a>');
    expect(out).toContain('<br');
  });

  it('preserves editor features (headings, quote, image, underline)', () => {
    const html =
      '<h1>Title</h1><h2>Sub</h2><blockquote>quote</blockquote>' +
      '<p><u>underlined</u> <img src="https://example.com/i.png" alt="pic"></p>';
    const out = sanitizeHtml(html);
    expect(out).toContain('<h1>Title</h1>');
    expect(out).toContain('<h2>Sub</h2>');
    expect(out).toContain('<blockquote>quote</blockquote>');
    expect(out).toContain('<u>underlined</u>');
    expect(out).toContain('<img src="https://example.com/i.png" alt="pic">');
  });

  it('strips iframes and other dangerous tags', () => {
    const out = sanitizeHtml('<iframe src="https://evil.example"></iframe><p>ok</p>');
    expect(out.toLowerCase()).not.toContain('<iframe');
    expect(out).toContain('<p>ok</p>');
  });
});

describe('htmlToText', () => {
  it('strips tags and collapses whitespace', () => {
    expect(htmlToText('<p>Hello <strong>world</strong></p>\n<p> again </p>')).toBe('Hello world again');
  });

  it('script payload does not leak into text', () => {
    expect(htmlToText('<script>alert(1)</script>Safe')).toBe('Safe');
  });
});
