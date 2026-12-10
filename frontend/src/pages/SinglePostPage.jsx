import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import Section from '../components/Section';
import { useLanguage } from '../i18n';
import { getPostById, subscribeToDataChanges } from '../lib/storage';
import { sanitizeHtml } from '../../../shared/sanitize';

export default function SinglePostPage() {
  const { id } = useParams();
  const { lang } = useLanguage();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const refresh = () => {
      const found = getPostById(id);
      setPost(found && found.status === 'Published' ? found : null);
    };
    refresh();
    return subscribeToDataChanges(refresh);
  }, [id]);

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  if (!post) {
    return (
      <Section>
        <div className="empty-state">
          <h1 className="mb-4 font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter text-black">Post not found</h1>
          <Link to="/posts" className="btn btn-secondary">
            ← Back to News
          </Link>
        </div>
      </Section>
    );
  }

  return (
    <Section>
      <div lang={lang} style={fontStyle}>
        <Link to="/posts" className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-500 hover:text-black mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to News
        </Link>

        {post.category && (
          <span className="mb-4 inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-neutral-600">
            {post.category}
          </span>
        )}
        
        <h1 className="mb-4 font-display text-3xl font-bold leading-tight tracking-tighter md:text-4xl lg:text-5xl">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-6 text-sm text-neutral-500 mb-8 pb-8 border-b border-neutral-200">
          <div className="flex items-center gap-2">
            <User size={16} /> {post.author || 'Admin Office'}
          </div>
          <div className="flex items-center gap-2">
            <Calendar size={16} /> {post.date || 'Recent'}
          </div>
        </div>

        {/* Big screens: image beside the post body (sticky), stacked on mobile */}
        <div className={`grid gap-8 lg:gap-12 ${post.image ? 'lg:grid-cols-2' : ''}`}>
          {post.image && (
            <img src={post.image} alt={post.title} className="media-frame w-full aspect-[4/3] object-cover self-start lg:sticky lg:top-28" />
          )}

          {/* Render the rich HTML content — sanitized with the same shared
              allowlist the admin uses (stored content is never trusted). */}
          <div
            className="post-content max-w-none"
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.content || '') }}
          />
        </div>
      </div>
    </Section>
  );
}