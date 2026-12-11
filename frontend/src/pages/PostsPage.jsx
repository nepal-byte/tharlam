import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, Search, Tag } from 'lucide-react';
import Section from '../components/Section';
import { useLanguage } from '../i18n';
import { usePosts } from '../lib/contentDb';

export default function PostsPage() {
  const { lang } = useLanguage();
  const { posts, loading: postsLoading } = usePosts();
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const categories = ['All', ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean)))];

  const filteredPosts = posts.filter(post => {
    const term = search.trim().toLowerCase();
    const matchCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchSearch = !term ||
      (post.title || '').toLowerCase().includes(term) ||
      (post.excerpt || '').toLowerCase().includes(term);
    return matchCategory && matchSearch;
  });

  const fontStyle =
    lang === 'ne'
      ? { fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif" }
      : lang === 'bo'
        ? { fontFamily: "'Noto Sans Tibetan', 'Monlam', sans-serif" }
        : undefined;

  return (
    <Section bg="neutral">
      <div lang={lang} style={fontStyle}>
        
        {/* Header */}
        <div className="mb-12">
          <div className="eyebrow-row">
            <div className="eyebrow-rule" />
            <span className="eyebrow">
              News & Updates
            </span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter">
            Latest from the School
          </h1>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`chip ${activeCategory === cat ? 'chip-active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
            <input
              type="text"
              placeholder="Search posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {/* Grid */}
        {postsLoading ? (
          <div className="card text-center py-20">
            <p className="text-neutral-500">Loading posts…</p>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="card text-center py-20">
            <p className="text-neutral-500">No posts found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <Link 
                key={post.id} 
                to={`/posts/${post.id}`}
                className="group card card-hover flex flex-col overflow-hidden"
              >
                <div className="aspect-[16/10] bg-neutral-100 overflow-hidden relative">
                  {post.image ? (
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-neutral-400 text-sm bg-neutral-50">
                      No Image
                    </div>
                  )}
                  {post.category && (
                    <span className="absolute left-3 top-3 rounded-full border border-neutral-200/80 bg-white/90 px-2.5 py-1 text-xs font-semibold text-black backdrop-blur-sm">
                      {post.category}
                    </span>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-neutral-500 mb-3">
                    <Calendar size={14} />
                    {post.date || 'Recent'}
                  </div>
                  <h2 className="mb-3 line-clamp-2 font-display text-xl font-bold text-black transition-colors group-hover:text-neutral-700">
                    {post.title}
                  </h2>
                  <p className="text-neutral-600 text-sm line-clamp-3 mb-4 flex-1">
                    {post.excerpt || 'Click to read more...'}
                  </p>
                  
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-black mt-auto">
                    Read More <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}