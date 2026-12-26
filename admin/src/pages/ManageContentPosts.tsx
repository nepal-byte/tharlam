import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import ConfirmDialog from '../components/ConfirmDialog';
import { categories } from '../lib/content';
import {
  fetchPosts,
  updatePost,
  softDeletePost,
  incrementPostViews,
  type AdminPost,
} from '../lib/contentDb';
import { htmlToText, sanitizeHtml } from '../lib/sanitize';
import { Search, Filter, Eye, Edit3, Grid3X3, List, FileText, Trash2, X } from 'lucide-react';

type Post = AdminPost;

function stripHtml(html: string): string {
  return htmlToText(html || '');
}

/**
 * Posts & articles manager. Reached from the sidebar, dashboard and global
 * search. Reads/writes the Supabase posts table (Pass 8).
 */
export default function PostsSection() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [editModal, setEditModal] = useState<Post | null>(null);
  const [postToDelete, setPostToDelete] = useState<Post | null>(null);

  useEffect(() => {
    let mounted = true;
    fetchPosts()
      .then((p) => { if (mounted) setPosts(p); })
      .catch((err) => console.error('Could not load posts:', err));
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    setSearchTerm(searchParams.get('q') ?? '');
  }, [searchParams]);

  const filtered = posts.filter(p => {
    const term = searchTerm.trim().toLowerCase();
    const matchSearch = !term ||
      p.title.toLowerCase().includes(term) ||
      p.author.toLowerCase().includes(term) ||
      (p.excerpt || '').toLowerCase().includes(term);
    const matchCategory = categoryFilter === 'All' || p.category === categoryFilter;
    const matchStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchSearch && matchCategory && matchStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Published': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'Draft': return 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400';
      case 'Review': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      default: return 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300';
    }
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Events': return 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300';
      case 'Notices': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      case 'Achievements': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'Updates': return 'bg-neutral-200 text-neutral-800 dark:bg-neutral-700 dark:text-neutral-200';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const handleEdit = async (post: Post, updates: Partial<Post>) => {
    try {
      await updatePost(post.id, updates);
      setPosts(await fetchPosts());
    } catch (err) {
      console.error('Could not update post:', err);
    }
    setEditModal(null);
  };

  const handleView = async (post: Post) => {
    try {
      await incrementPostViews(post.slug);
      const updated = await fetchPosts();
      setPosts(updated);
      setSelectedPost(updated.find(item => item.id === post.id) || post);
    } catch (err) {
      console.error('Could not record post view:', err);
      setSelectedPost(post);
    }
  };

  const handleDelete = async () => {
    if (!postToDelete) return;
    try {
      await softDeletePost(postToDelete.id);
      setPosts(await fetchPosts());
    } catch (err) {
      console.error('Could not delete post:', err);
    }
    if (selectedPost?.id === postToDelete.id) setSelectedPost(null);
    if (editModal?.id === postToDelete.id) setEditModal(null);
    setPostToDelete(null);
  };

  const publishedCount = posts.filter(p => p.status === 'Published').length;
  const draftCount = posts.filter(p => p.status === 'Draft').length;
  const reviewCount = posts.filter(p => p.status === 'Review').length;
  const totalViews = posts.reduce((sum, post) => sum + (post.views || 0), 0);

  return (
    <div>
      <Breadcrumb items={[{ label: 'Dashboard', path: '/' }, { label: 'Posts' }]} />

      <div className="mb-6">
        <h1 className="page-title">Posts</h1>
        <p className="page-subtitle">View, edit, and manage all published posts and articles</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <FileText size={20} strokeWidth={1.75} />
            </div>
            <div>
              <p className="text-xl font-bold text-black dark:text-white">{publishedCount}</p>
              <p className="text-xs text-body">Published</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400">
              <FileText size={20} strokeWidth={1.75} />
            </div>
            <div>
              <p className="text-xl font-bold text-black dark:text-white">{draftCount}</p>
              <p className="text-xs text-body">Drafts</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <Eye size={20} strokeWidth={1.75} />
            </div>
            <div>
              <p className="text-xl font-bold text-black dark:text-white">{reviewCount}</p>
              <p className="text-xs text-body">In Review</p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Eye size={20} strokeWidth={1.75} />
            </div>
            <div>
              <p className="text-xl font-bold text-black dark:text-white">{totalViews.toLocaleString()}</p>
              <p className="text-xs text-body">Total Views</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-3 p-4 border-b border-border dark:border-graydark">
          <div className="relative flex-1">
            <Search size={18} strokeWidth={1.75} className="absolute left-3 top-1/2 -translate-y-1/2 text-bodydark" />
            <input
              type="search"
              placeholder="Search posts by title, excerpt or author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Filter size={16} strokeWidth={1.75} className="text-bodydark" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="text-sm min-w-[120px]"
            >
              <option value="All">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-sm min-w-[110px]"
            >
              <option value="All">All Status</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
              <option value="Review">In Review</option>
            </select>
            {(searchTerm || categoryFilter !== 'All' || statusFilter !== 'All') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setCategoryFilter('All');
                  setStatusFilter('All');
                }}
                className="btn btn-ghost btn-sm"
              >
                <X size={12} strokeWidth={1.75} /> CLEAR
              </button>
            )}
            <div className="segmented">
              <button
                onClick={() => setViewMode('list')}
                className={`segmented-btn ${viewMode === 'list' ? 'segmented-btn-active' : ''}`}
                title="List view"
                aria-label="List view"
              >
                <List size={14} strokeWidth={1.75} />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`segmented-btn ${viewMode === 'grid' ? 'segmented-btn-active' : ''}`}
                title="Grid view"
                aria-label="Grid view"
              >
                <Grid3X3 size={14} strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'list' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left table-hover">
              <thead>
                <tr className="bg-gray/50 dark:bg-boxdark-2/50">
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase text-meta dark:text-bodydark">Post</th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase text-meta dark:text-bodydark hidden md:table-cell">Category</th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase text-meta dark:text-bodydark">Status</th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase text-meta dark:text-bodydark hidden lg:table-cell">Views</th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase text-meta dark:text-bodydark hidden sm:table-cell">Author</th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase text-meta dark:text-bodydark hidden xl:table-cell">Date</th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase text-meta dark:text-bodydark">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border dark:divide-graydark">
                {filtered.map((post) => (
                  <tr key={post.id} className="hover:bg-gray/50 dark:hover:bg-boxdark-2/50">
                    <td className="px-5 py-4">
                      <div className="flex items-start gap-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                          <FileText size={18} strokeWidth={1.75} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-black dark:text-white truncate max-w-[250px]">{post.title}</p>
                          <p className="text-xs text-body mt-0.5 truncate max-w-[250px]">{post.excerpt}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <span className={`badge ${getCategoryColor(post.category)}`}>
                        {post.category}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`badge ${getStatusColor(post.status)}`}>
                        {post.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 hidden lg:table-cell">
                      <span className="text-sm text-black dark:text-white">{(post.views || 0).toLocaleString()}</span>
                    </td>
                    <td className="px-5 py-4 hidden sm:table-cell">
                      <span className="text-sm text-body">{post.author}</span>
                    </td>
                    <td className="px-5 py-4 hidden xl:table-cell">
                      <span className="text-sm text-body">{post.date}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleView(post)}
                          className="icon-btn"
                          title="View"
                        >
                          <Eye size={16} strokeWidth={1.75} />
                        </button>
                        <button
                          onClick={() => setEditModal(post)}
                          className="icon-btn icon-btn-edit"
                          title="Edit"
                        >
                          <Edit3 size={16} strokeWidth={1.75} />
                        </button>
                        <button
                          onClick={() => setPostToDelete(post)}
                          className="icon-btn icon-btn-danger"
                          title="Delete"
                        >
                          <Trash2 size={16} strokeWidth={1.75} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="empty-state">
                <p className="text-body">No posts found matching your criteria.</p>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
            {filtered.map((post) => (
              <div key={post.id} className="card overflow-hidden transition-shadow hover:shadow-md">
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <span className={`badge ${getStatusColor(post.status)}`}>
                      {post.status}
                    </span>
                    <button
                      onClick={() => setPostToDelete(post)}
                      className="icon-btn icon-btn-danger"
                      title="Delete"
                    >
                      <Trash2 size={14} strokeWidth={1.75} />
                    </button>
                  </div>
                  <h4 className="text-sm font-semibold text-black dark:text-white mb-2 line-clamp-2">{post.title}</h4>
                  <p className="text-xs text-body line-clamp-2 mb-3">{post.excerpt}</p>
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`badge ${getCategoryColor(post.category)} text-[10px]`}>
                      {post.category}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-body pt-3 border-t border-border dark:border-graydark">
                    <span>{post.author}</span>
                    <span>{(post.views || 0).toLocaleString()} views</span>
                  </div>
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border dark:border-graydark">
                    <button
                      onClick={() => handleView(post)}
                      className="flex-1 text-center py-2 text-xs font-medium text-primary hover:bg-primary/5 rounded-lg transition-colors flex items-center justify-center gap-1"
                    >
                      <Eye size={12} strokeWidth={1.75} /> VIEW
                    </button>
                    <button
                      onClick={() => setEditModal(post)}
                      className="flex-1 text-center py-2 text-xs font-medium text-body hover:bg-gray dark:hover:bg-boxdark-2 rounded-lg transition-colors flex items-center justify-center gap-1"
                    >
                      <Edit3 size={12} strokeWidth={1.75} /> EDIT
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full py-12 text-center text-sm text-body">
                No posts found matching your criteria.
              </div>
            )}
          </div>
        )}

        {/* Footer info */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-border dark:border-graydark">
          <span className="text-sm text-body">
            Showing {filtered.length} of {posts.length} posts
          </span>
        </div>
      </div>

      {/* View Post Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setSelectedPost(null)}>
          <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-boxdark shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="card-header">
              <div>
                <span className={`badge ${getStatusColor(selectedPost.status)} mb-2`}>{selectedPost.status}</span>
                <h3 className="text-lg font-bold text-black dark:text-white mt-2">{selectedPost.title}</h3>
              </div>
              <button onClick={() => setSelectedPost(null)} className="icon-btn">
                <X size={20} strokeWidth={1.75} />
              </button>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap items-center gap-4 text-sm text-body mb-4">
                <span>{selectedPost.author}</span>
                <span>•</span>
                <span>{selectedPost.date}</span>
                <span className={`badge ${getCategoryColor(selectedPost.category)}`}>{selectedPost.category}</span>
              </div>
              {selectedPost.image && (
                <img src={selectedPost.image} alt="" className="mb-4 max-h-64 w-full rounded-lg object-cover" />
              )}
              <div className="rich-content" dangerouslySetInnerHTML={{ __html: sanitizeHtml(selectedPost.content || '') }} />
              <div className="flex items-center gap-2 mt-6 pt-4 border-t border-border dark:border-graydark text-sm text-body">
                <span>{(selectedPost.views || 0).toLocaleString()} views</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-border dark:border-graydark bg-gray/30 dark:bg-boxdark-2/30">
              <button
                onClick={() => setPostToDelete(selectedPost)}
                className="btn btn-danger"
              >
                <Trash2 size={16} strokeWidth={1.75} />
                DELETE
              </button>
              <div className="flex items-center gap-3">
                <button onClick={() => setSelectedPost(null)} className="px-4 py-2 text-sm font-medium text-body hover:text-black dark:hover:text-white rounded-lg">
                  CLOSE
                </button>
                <button
                  onClick={() => { setEditModal(selectedPost); setSelectedPost(null); }}
                  className="btn btn-primary"
                >
                  EDIT POST
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Post Modal */}
      {editModal && (
        <EditPostModal
          key={editModal.id}
          post={editModal}
          onClose={() => setEditModal(null)}
          onSave={(updates) => handleEdit(editModal, updates)}
        />
      )}

      <ConfirmDialog
        open={Boolean(postToDelete)}
        title="Delete this post?"
        message={
          postToDelete
            ? `"${postToDelete.title}" will be permanently deleted. This action cannot be undone.`
            : ''
        }
        confirmLabel="DELETE"
        onConfirm={handleDelete}
        onCancel={() => setPostToDelete(null)}
      />
    </div>
  );
}

// Edit Post Modal Component
function EditPostModal({ post, onClose, onSave }: {
  post: Post;
  onClose: () => void;
  onSave: (updates: Partial<Post>) => void;
}) {
  const [title, setTitle] = useState(post.title);
  const [category, setCategory] = useState(post.category);
  const [content, setContent] = useState(post.content);
  const [status, setStatus] = useState(post.status);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const safeContent = sanitizeHtml(content);
    const excerpt = stripHtml(safeContent);
    onSave({
      title: title.trim(),
      category,
      content: safeContent,
      status,
      excerpt: excerpt.length > 150 ? `${excerpt.substring(0, 150)}...` : excerpt,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-boxdark shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="card-header">
            <h3 className="text-lg font-bold text-black dark:text-white">Edit Post</h3>
            <button type="button" onClick={onClose} className="icon-btn">
              <X size={20} strokeWidth={1.75} />
            </button>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="field-label">Title</label>
              <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full text-sm" />
            </div>
            <div>
              <label className="field-label">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full text-sm">
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="field-label">Content</label>
              <textarea rows={8} required value={content} onChange={(e) => setContent(e.target.value)} className="w-full text-sm resize-none font-mono" />
              <p className="mt-1 text-[11px] text-body">HTML formatting is preserved. You can edit the text directly.</p>
            </div>
            <div>
              <label className="field-label">Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full text-sm">
                <option value="Draft">Draft</option>
                <option value="Review">In Review</option>
                <option value="Published">Published</option>
              </select>
            </div>
          </div>
          <div className="card-footer justify-end">
            <button type="button" onClick={onClose} className="btn btn-ghost">
              CANCEL
            </button>
            <button type="submit" className="btn btn-primary">
              UPDATE POST
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
