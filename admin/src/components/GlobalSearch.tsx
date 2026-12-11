import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, X, Users, FileText, Calendar } from 'lucide-react';
import { fetchStudents, fetchPosts, fetchEvents } from '../lib/contentDb';

interface GlobalSearchProps {
  onNavigate?: () => void;
  autoFocus?: boolean;
}

export default function GlobalSearch({ onNavigate, autoFocus = false }: GlobalSearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [refreshToken, setRefreshToken] = useState(0);
  const [results, setResults] = useState<{
    students: any[];
    posts: any[];
    events: any[];
  }>({ students: [], posts: [], events: [] });
  const [allStudents, setAllStudents] = useState<any[]>([]);
  const [allPosts, setAllPosts] = useState<any[]>([]);
  const [allEvents, setAllEvents] = useState<any[]>([]);

  useEffect(() => {
    let mounted = true;
    Promise.all([fetchStudents(), fetchPosts(), fetchEvents()])
      .then(([s, p, e]) => {
        if (!mounted) return;
        setAllStudents(s);
        setAllPosts(p);
        setAllEvents(e);
      })
      .catch(() => undefined);
    return () => {
      mounted = false;
    };
  }, []);
  const navigate = useNavigate();
  const location = useLocation();
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  // Reset the search when the user moves to another page so results never go stale.
  useEffect(() => {
    setSearchTerm('');
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchTerm.trim()) {
      const term = searchTerm.trim().toLowerCase();

      const students = allStudents.filter(s =>
        s.name.toLowerCase().includes(term) ||
        s.rollNo.toLowerCase().includes(term) ||
        s.parentName.toLowerCase().includes(term)
      ).slice(0, 5);

      const posts = allPosts.filter(p =>
        p.title.toLowerCase().includes(term) ||
        p.content.toLowerCase().includes(term) ||
        p.author.toLowerCase().includes(term)
      ).slice(0, 5);

      const events = allEvents.filter(e =>
        e.title.toLowerCase().includes(term) ||
        e.type.toLowerCase().includes(term) ||
        e.date.includes(term)
      ).slice(0, 5);

      setResults({ students, posts, events });
      setIsOpen(true);
    } else {
      setResults({ students: [], posts: [], events: [] });
      setIsOpen(false);
    }
  }, [searchTerm, refreshToken, allStudents, allPosts, allEvents]);

  const goTo = (path: string, query: string) => {
    navigate(`${path}?q=${encodeURIComponent(query)}`);
    setIsOpen(false);
    setSearchTerm('');
    onNavigate?.();
  };

  const hasResults = results.students.length > 0 || results.posts.length > 0 || results.events.length > 0;

  return (
    <div ref={searchRef} className="relative w-full">
      <div className="relative">
        <Search
          size={16}
          strokeWidth={1.75}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-bodydark"
        />
        <input
          ref={inputRef}
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => {
            if (searchTerm) {
              setRefreshToken(token => token + 1);
              setIsOpen(true);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setIsOpen(false);
              setSearchTerm('');
            }
          }}
          placeholder="Search students, posts, events..."
          className="w-full subcard bg-gray-50 py-2.5 pl-9 pr-9 text-sm font-medium text-black transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-graydark dark:bg-boxdark-2 dark:text-white"
        />
        {searchTerm && (
          <button
            onClick={() => {
              setSearchTerm('');
              setIsOpen(false);
              inputRef.current?.focus();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-bodydark transition-colors hover:text-black dark:hover:text-white"
            aria-label="Clear search"
          >
            <X size={14} strokeWidth={2} />
          </button>
        )}
      </div>

      {isOpen && searchTerm && (
        <div className="absolute top-full z-50 mt-2 max-h-96 w-full overflow-y-auto subcard bg-white shadow-2xl dark:border-graydark dark:bg-boxdark">
          {!hasResults ? (
            <div className="p-6 text-center">
              <div className="text-sm text-body">No results found for "{searchTerm}"</div>
            </div>
          ) : (
            <div className="p-2">
              {results.students.length > 0 && (
                <div className="mb-2">
                  <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-body">Students</div>
                  {results.students.map(student => (
                    <button
                      key={student.id}
                      onClick={() => goTo('/students', student.name)}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-gray-50 dark:hover:bg-boxdark-2"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Users size={15} strokeWidth={1.75} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-black dark:text-white">{student.name}</p>
                        <p className="text-xs text-body">Class {student.class}-{student.section} • {student.rollNo}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {results.posts.length > 0 && (
                <div className="mb-2">
                  <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-body">Posts</div>
                  {results.posts.map(post => (
                    <button
                      key={post.id}
                      onClick={() => goTo('/posts', post.title)}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-gray-50 dark:hover:bg-boxdark-2"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <FileText size={15} strokeWidth={1.75} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-black dark:text-white">{post.title}</p>
                        <p className="text-xs text-body">{post.category} • {post.author}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {results.events.length > 0 && (
                <div>
                  <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-body">Events</div>
                  {results.events.map(event => (
                    <button
                      key={event.id}
                      onClick={() => goTo('/calendar', event.title)}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-gray-50 dark:hover:bg-boxdark-2"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Calendar size={15} strokeWidth={1.75} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-black dark:text-white">{event.title}</p>
                        <p className="text-xs text-body">{event.date} • {event.type}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
