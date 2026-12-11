import { useEffect, useRef, useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import ConfirmDialog from '../components/ConfirmDialog';
import { categories } from '../lib/content';
import { savePost, upsertPost } from '../lib/contentDb';
import { fileToDataUrl } from '../lib/image';
import { toLocalDateString } from '../../../shared/date';
import { htmlToText, sanitizeHtml } from '../lib/sanitize';
import { useNavigate } from 'react-router-dom';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Code,
  Eye,
  Heading1,
  Heading2,
  Image as ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
  Save,
  Send,
  Trash2,
  Underline,
  Upload,
  X,
} from 'lucide-react';

const DRAFT_KEY = 'tms_post_draft';
const MAX_FEATURED_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_INLINE_IMAGE_BYTES = 2 * 1024 * 1024;

interface PostDraft {
  title: string;
  category: string;
  content: string;
  imagePreview: string | null;
  savedSlug: string | null;
  savedAt: string;
}

function readDraft(): PostDraft | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PostDraft>;
    if (!parsed.title && !parsed.content && !parsed.category && !parsed.imagePreview) return null;
    return {
      title: parsed.title || '',
      category: parsed.category || '',
      content: parsed.content || '',
      imagePreview: parsed.imagePreview || null,
      savedSlug: typeof parsed.savedSlug === 'string' ? parsed.savedSlug : null,
      savedAt: parsed.savedAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

function stripHtml(html: string): string {
  return htmlToText(html || '');
}

export default function CreatePost() {
  const navigate = useNavigate();
  const [draft] = useState<PostDraft | null>(readDraft);
  const [title, setTitle] = useState(draft?.title || '');
  const [category, setCategory] = useState(draft?.category || '');
  const [content, setContent] = useState(draft?.content || '');
  const [imagePreview, setImagePreview] = useState<string | null>(draft?.imagePreview || null);
  const [savedSlug, setSavedSlug] = useState<string | null>(draft?.savedSlug || null);
  const [showPreview, setShowPreview] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [draftSavedAt, setDraftSavedAt] = useState<string | null>(draft?.savedAt || null);
  const [restoredDraft, setRestoredDraft] = useState(Boolean(draft));
  const [showDiscardConfirm, setShowDiscardConfirm] = useState(false);

  const editorRef = useRef<HTMLDivElement>(null);
  const featuredInputRef = useRef<HTMLInputElement>(null);
  const inlineImageInputRef = useRef<HTMLInputElement>(null);
  const initialisedRef = useRef(false);
  const publishedRef = useRef(false);
  const savedSlugRef = useRef<string | null>(draft?.savedSlug || null);

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.innerHTML = sanitizeHtml(draft?.content || '');
    }
    initialisedRef.current = true;
  }, [draft]);

  // Persist the in-progress post locally so a refresh never loses work.
  useEffect(() => {
    if (!initialisedRef.current || publishedRef.current) return;

    const timer = window.setTimeout(() => {
      if (publishedRef.current) return;
      const hasContent = Boolean(title.trim() || content.trim() || category || imagePreview);
      if (!hasContent) {
        localStorage.removeItem(DRAFT_KEY);
        setDraftSavedAt(null);
        return;
      }
      const savedAt = new Date().toISOString();
      const data: PostDraft = {
        title,
        category,
        content: sanitizeHtml(content),
        imagePreview,
        savedSlug: savedSlugRef.current,
        savedAt,
      };
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
        setDraftSavedAt(savedAt);
      } catch (storageError) {
        console.error('Failed to autosave draft:', storageError);
      }
    }, 700);

    return () => window.clearTimeout(timer);
  }, [title, category, content, imagePreview]);

  const plainContent = stripHtml(content);
  const wordCount = plainContent ? plainContent.split(' ').filter(Boolean).length : 0;

  const runCommand = (command: string, value?: string) => {
    const editor = editorRef.current;
    if (!editor) return;
    editor.focus();

    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || !editor.contains(selection.anchorNode)) {
      const range = document.createRange();
      range.selectNodeContents(editor);
      range.collapse(false);
      selection?.removeAllRanges();
      selection?.addRange(range);
    }

    document.execCommand(command, false, value);
    setContent(editor.innerHTML);
    setError('');
  };

  const handleLink = () => {
    const url = window.prompt('Enter the link URL:', 'https://')?.trim();
    if (!url || url === 'https://') return;

    if (!/^(https?:\/\/|mailto:)/i.test(url)) {
      setError('Links must start with http://, https:// or mailto:.');
      return;
    }

    const safeUrl = url
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0 && !selection.isCollapsed) {
      runCommand('createLink', safeUrl);
    } else {
      runCommand('insertHTML', `<a href="${safeUrl}">${safeUrl}</a>`);
    }
  };

  const readImageFile = (
    file: File,
    maxBytes: number,
    onLoad: (dataUrl: string) => void,
  ) => {
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file (PNG, JPG, GIF or WEBP).');
      return;
    }
    if (file.size > maxBytes) {
      setError(`That image is too large. The maximum size is ${Math.round(maxBytes / (1024 * 1024))}MB.`);
      return;
    }
    fileToDataUrl(file, { maxWidth: 1200, maxHeight: 1200, quality: 0.82 })
      .then((dataUrl) => {
        setError('');
        onLoad(dataUrl);
      })
      .catch(() => {
        setError('The image could not be read. Please try another file.');
      });
  };

  const handleFeaturedUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) readImageFile(file, MAX_FEATURED_IMAGE_BYTES, setImagePreview);
    event.target.value = '';
  };

  const handleInlineUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      readImageFile(file, MAX_INLINE_IMAGE_BYTES, (dataUrl) => {
        runCommand('insertImage', dataUrl);
      });
    }
    event.target.value = '';
  };

  const validate = () => {
    if (!title.trim()) {
      setError('Please enter a post title before saving.');
      return false;
    }
    if (!plainContent) {
      setError('Please write some content before saving.');
      return false;
    }
    setError('');
    return true;
  };

  const handleSave = async (asDraft: boolean) => {
    if (!validate()) return;

    const payload = {
      title: title.trim(),
      category: category || 'Updates',
      author: 'Admin Office',
      date: toLocalDateString(),
      excerpt: plainContent.length > 150 ? `${plainContent.substring(0, 150)}...` : plainContent,
      content: sanitizeHtml(content),
      image: imagePreview,
      status: asDraft ? 'Draft' : 'Published',
    };

    try {
      if (savedSlugRef.current) {
        await upsertPost(savedSlugRef.current, payload);
      } else {
        const created = await savePost({ ...payload, views: 0 });
        savedSlugRef.current = created.slug;
        setSavedSlug(created.slug);
      }
    } catch (saveError) {
      console.error('Could not save post:', saveError);
      setError('Could not save the post. Please try again.');
      return;
    }

    setNotice(asDraft ? 'Draft saved successfully.' : 'Post published successfully.');
    setRestoredDraft(false);
    setDraftSavedAt(new Date().toISOString());

    if (asDraft) {
      window.setTimeout(() => setNotice(''), 3500);
      return;
    }

    publishedRef.current = true;
    localStorage.removeItem(DRAFT_KEY);
    window.setTimeout(() => navigate('/posts'), 1200);
  };

  const resetForm = () => {
    publishedRef.current = true;
    setTitle('');
    setCategory('');
    setContent('');
    setImagePreview(null);
    setSavedSlug(null);
    savedSlugRef.current = null;
    setError('');
    setNotice('');
    setDraftSavedAt(null);
    setRestoredDraft(false);
    setShowDiscardConfirm(false);
    localStorage.removeItem(DRAFT_KEY);
    if (editorRef.current) editorRef.current.innerHTML = '';
    publishedRef.current = false;
  };

  const toolbarButtons = [
    { icon: Bold, title: 'Bold', action: () => runCommand('bold') },
    { icon: Italic, title: 'Italic', action: () => runCommand('italic') },
    { icon: Underline, title: 'Underline', action: () => runCommand('underline') },
    { icon: Heading1, title: 'Heading 1', action: () => runCommand('formatBlock', 'H1') },
    { icon: Heading2, title: 'Heading 2', action: () => runCommand('formatBlock', 'H2') },
    { icon: List, title: 'Bullet List', action: () => runCommand('insertUnorderedList') },
    { icon: ListOrdered, title: 'Numbered List', action: () => runCommand('insertOrderedList') },
    { icon: Quote, title: 'Quote', action: () => runCommand('formatBlock', 'BLOCKQUOTE') },
    { icon: Link2, title: 'Insert Link', action: handleLink },
    { icon: AlignLeft, title: 'Align Left', action: () => runCommand('justifyLeft') },
    { icon: AlignCenter, title: 'Align Center', action: () => runCommand('justifyCenter') },
    { icon: AlignRight, title: 'Align Right', action: () => runCommand('justifyRight') },
  ];

  const draftLabel = draftSavedAt
    ? `Auto-saved at ${new Date(draftSavedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    : 'Auto-save is on';

  return (
    <div>
      <Breadcrumb items={[{ label: 'Dashboard', path: '/' }, { label: 'Create Post' }]} />

      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="page-title">Create New Post</h1>
          <p className="page-subtitle">Write and publish content for the school website</p>
        </div>
        <div className="flex items-center gap-3">
          {(title || content || imagePreview) && (
            <button
              onClick={() => setShowDiscardConfirm(true)}
              className="btn btn-danger"
            >
              <Trash2 size={16} strokeWidth={1.75} />
              DISCARD
            </button>
          )}
          <button
            onClick={() => setShowPreview(true)}
            className="btn btn-secondary"
          >
            <Eye size={16} strokeWidth={1.75} />
            PREVIEW
          </button>
        </div>
      </div>

      {restoredDraft && (
        <div className="mb-4 rounded-lg border border-info/20 bg-info/10 px-4 py-3 text-sm text-info">
          An unsaved draft was restored from your browser. You can continue where you left off or discard it.
        </div>
      )}

      {notice && (
        <div className="alert alert-success mb-4 items-center">
          <span className="text-success text-lg">✓</span>
          <p className="text-sm text-success font-medium">{notice}</p>
        </div>
      )}

      {error && (
        <div className="alert alert-danger mb-4">
          <p className="text-sm text-danger font-medium">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-12 gap-6">
        {/* Editor */}
        <div className="col-span-12 xl:col-span-8 space-y-6">
          {/* Title */}
          <div className="card p-5">
            <label className="block text-sm font-semibold text-black dark:text-white mb-2">
              Post Title <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setError('');
              }}
              placeholder="Enter an engaging title for your post..."
              className="w-full text-lg font-medium py-3"
            />
          </div>

          {/* Featured Image */}
          <div className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <label className="block text-sm font-semibold text-black dark:text-white">
                Featured Image
              </label>
              {imagePreview && (
                <button
                  onClick={() => setImagePreview(null)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-danger hover:underline"
                >
                  <Trash2 size={12} strokeWidth={1.75} /> REMOVE
                </button>
              )}
            </div>
            <input
              ref={featuredInputRef}
              type="file"
              accept="image/*"
              onChange={handleFeaturedUpload}
              className="hidden"
            />
            {imagePreview ? (
              <div
                className="relative cursor-pointer overflow-hidden rounded-lg"
                onClick={() => featuredInputRef.current?.click()}
                title="Click to change the featured image"
              >
                <img src={imagePreview} alt="Featured" className="h-48 w-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity hover:opacity-100">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-white/90 px-3 py-2 text-xs font-semibold text-black">
                    <Upload size={14} strokeWidth={1.75} /> CHANGE IMAGE
                  </span>
                </div>
              </div>
            ) : (
              <div
                onClick={() => featuredInputRef.current?.click()}
                className="cursor-pointer rounded-lg border-2 border-dashed border-border p-8 text-center transition-colors hover:border-primary hover:bg-primary/5 dark:border-graydark"
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Upload size={24} strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-black dark:text-white">Click to upload image</p>
                    <p className="text-xs text-body mt-1">PNG, JPG, GIF or WEBP up to 5MB</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Rich Text Editor */}
          <div className="card overflow-hidden">
            <label className="block text-sm font-semibold text-black dark:text-white px-5 pt-5 pb-2">
              Content <span className="text-danger">*</span>
            </label>

            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-1 px-3 py-2 border-b border-border dark:border-graydark bg-gray/30 dark:bg-boxdark-2/30">
              {toolbarButtons.map((btn) => {
                const Icon = btn.icon;
                return (
                  <button
                    key={btn.title}
                    type="button"
                    title={btn.title}
                    aria-label={btn.title}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={btn.action}
                    className="icon-btn"
                  >
                    <Icon size={16} strokeWidth={1.75} />
                  </button>
                );
              })}
              <div className="w-px h-5 bg-border dark:bg-graydark mx-1" />
              <input
                ref={inlineImageInputRef}
                type="file"
                accept="image/*"
                onChange={handleInlineUpload}
                className="hidden"
              />
              <button
                type="button"
                title="Insert Image"
                aria-label="Insert image"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => inlineImageInputRef.current?.click()}
                className="icon-btn"
              >
                <ImageIcon size={16} strokeWidth={1.75} />
              </button>
              <button
                type="button"
                title="Code Block"
                aria-label="Code block"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => runCommand('formatBlock', 'PRE')}
                className="icon-btn"
              >
                <Code size={16} strokeWidth={1.75} />
              </button>
            </div>

            {/* Content Area */}
            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              role="textbox"
              aria-multiline="true"
              aria-label="Post content"
              data-placeholder="Start writing your content here... You can write paragraphs, add headings, create lists, and more."
              onInput={(event) => {
                setContent(event.currentTarget.innerHTML);
                setError('');
              }}
              onPaste={(event) => {
                // Keep pasted content as plain text so the stored HTML stays clean.
                const text = event.clipboardData.getData('text/plain');
                if (text) {
                  event.preventDefault();
                  document.execCommand('insertText', false, text);
                  setContent(event.currentTarget.innerHTML);
                }
              }}
              className="rich-editor min-h-[340px] w-full resize-none overflow-y-auto bg-transparent p-5 text-sm leading-relaxed text-black focus:outline-none dark:text-white"
            />

            {/* Word count */}
            <div className="flex items-center justify-between px-5 py-3 border-t border-border dark:border-graydark bg-gray/30 dark:bg-boxdark-2/30">
              <span className="text-xs text-body">
                {wordCount} words • {plainContent.length} characters
              </span>
              <span className="text-xs text-body">{draftLabel}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              onClick={() => handleSave(true)}
              className="btn btn-secondary"
            >
              <Save size={16} strokeWidth={1.75} />
              SAVE DRAFT
            </button>
            <button
              onClick={() => handleSave(false)}
              className="btn btn-primary"
            >
              <Send size={16} strokeWidth={1.75} />
              PUBLISH POST
            </button>
          </div>
        </div>

        {/* Sidebar - Settings */}
        <div className="col-span-12 xl:col-span-4 space-y-6">
          {/* Category */}
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-black dark:text-white mb-3">CATEGORY</h3>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full text-sm"
            >
              <option value="">Select Category</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Live Preview Card */}
          <div className="card overflow-hidden">
            <div className="px-5 py-3 border-b border-border dark:border-graydark flex items-center justify-between">
              <h3 className="text-sm font-semibold text-black dark:text-white">LIVE PREVIEW</h3>
              <button onClick={() => setShowPreview(true)} className="text-xs font-medium text-primary hover:underline">
                FULL VIEW
              </button>
            </div>
            <div className="p-5">
              {imagePreview && (
                <img src={imagePreview} alt="" className="mb-3 h-32 w-full rounded-lg object-cover" />
              )}
              <span className="badge bg-primary/10 text-primary text-xs mb-2">{category || 'Uncategorized'}</span>
              <h4 className="text-lg font-bold text-black dark:text-white mt-2">
                {title || 'Your post title'}
              </h4>
              <p className="text-sm text-body mt-2 line-clamp-3">
                {plainContent || 'Start writing to see a preview of your content...'}
              </p>
            </div>
          </div>

          {/* Post Info */}
          <div className="card p-5 text-sm">
            <h3 className="text-sm font-semibold text-black dark:text-white mb-3">POST DETAILS</h3>
            <div className="space-y-2 text-body">
              <div className="flex justify-between">
                <span>Status</span>
                <span className="font-medium text-black dark:text-white">
                  {savedSlug ? 'Saved as draft' : 'Not saved yet'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Author</span>
                <span className="font-medium text-black dark:text-white">Admin Office</span>
              </div>
              <div className="flex justify-between">
                <span>Date</span>
                <span className="font-medium text-black dark:text-white">
                  {toLocalDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setShowPreview(false)}>
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl dark:bg-boxdark" onClick={(event) => event.stopPropagation()}>
            <div className="sticky top-0 flex items-center justify-between border-b border-border bg-white px-6 py-4 dark:border-graydark dark:bg-boxdark">
              <h3 className="font-bold text-black dark:text-white">Post Preview</h3>
              <button onClick={() => setShowPreview(false)} className="icon-btn">
                <X size={20} strokeWidth={1.75} />
              </button>
            </div>
            <div className="p-6">
              {imagePreview && (
                <img src={imagePreview} alt="" className="mb-6 h-64 w-full rounded-xl object-cover" />
              )}
              <span className="badge bg-primary/10 text-primary mb-3">{category || 'Uncategorized'}</span>
              <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
                {title || 'Untitled post'}
              </h1>
              <div className="mb-6 flex items-center gap-3 text-sm text-body">
                <span>Admin Office</span>
                <span>•</span>
                <span>{toLocalDateString()}</span>
              </div>
              {plainContent ? (
                <div className="rich-content" dangerouslySetInnerHTML={{ __html: sanitizeHtml(content) }} />
              ) : (
                <p className="text-sm text-body">Nothing to preview yet. Start writing your post.</p>
              )}
            </div>
            <div className="flex justify-end gap-3 border-t border-border px-6 py-4 dark:border-graydark">
              <button onClick={() => setShowPreview(false)} className="btn btn-ghost">
                BACK TO EDITOR
              </button>
              <button
                onClick={() => {
                  setShowPreview(false);
                  handleSave(false);
                }}
                className="btn btn-primary"
              >
                PUBLISH POST
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={showDiscardConfirm}
        title="Discard this post?"
        message="The title, content, image and local autosave for this post will be removed."
        confirmLabel="DISCARD"
        onConfirm={resetForm}
        onCancel={() => setShowDiscardConfirm(false)}
      />
    </div>
  );
}
