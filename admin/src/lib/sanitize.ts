// The sanitizer lives in shared/ so the admin and the public site always use
// exactly the same allowlist. Re-exported here for existing admin imports.
export { sanitizeHtml, htmlToText } from '../../../shared/sanitize';
