export const STORAGE_KEY = 'site_content';
export const CONTENT_UPDATED_EVENT = 'content-updated';

export function readSiteContent(): Record<string, unknown> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function writeSiteContent(content: Record<string, unknown>): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    window.dispatchEvent(new Event(CONTENT_UPDATED_EVENT));
    return true;
  } catch (error) {
    console.error('Failed to save site content', error);
    return false;
  }
}