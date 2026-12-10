// Seed data shared by the admin dashboard and the public website.
// The admin app writes to localStorage; the public app uses these values as a
// fallback so a fresh browser still shows the same demo posts and events.

export interface SchoolPost {
  id: number;
  title: string;
  category: string;
  author: string;
  date: string;
  excerpt: string;
  content: string;
  image: string | null;
  status: string;
  views: number;
}

export interface SchoolEvent {
  id: number;
  title: string;
  date: string;
  type: string;
  color: string;
}

export const SCHOOL_POST_CATEGORIES = [
  'Events',
  'Notices',
  'Achievements',
  'Updates',
  'Announcements',
];

export const SEED_POSTS: SchoolPost[] = [
  {
    id: 1,
    title: 'Annual Sports Day 2024 — A Grand Success!',
    category: 'Events',
    author: 'Admin Office',
    date: '2024-10-15',
    excerpt: 'The annual sports day was held with great enthusiasm. Students showcased their athletic talents...',
    content: 'The annual sports day was held with great enthusiasm. Students from all classes participated in various track and field events. The day began with the traditional march past followed by the lighting of the ceremonial lamp by our principal.',
    image: null,
    status: 'Published',
    views: 342,
  },
  {
    id: 2,
    title: 'Notice: Parent-Teacher Meeting Scheduled',
    category: 'Notices',
    author: 'Admin Office',
    date: '2024-10-20',
    excerpt: 'All parents are requested to attend the PTM scheduled for November 5th...',
    content: 'All parents and guardians are cordially invited to attend the Parent-Teacher Meeting scheduled for November 5th, 2024. The meeting will be held from 10:00 AM to 1:00 PM in the school auditorium.',
    image: null,
    status: 'Published',
    views: 567,
  },
  {
    id: 3,
    title: 'Science Exhibition Winners Announced',
    category: 'Achievements',
    author: 'Science Dept.',
    date: '2024-10-18',
    excerpt: 'Congratulations to all participants of the inter-school science exhibition...',
    content: 'We are proud to announce the winners of the inter-school science exhibition held last week. Our students brought home 3 gold medals and 5 silver medals.',
    image: null,
    status: 'Published',
    views: 234,
  },
  {
    id: 4,
    title: 'Winter Vacation Schedule',
    category: 'Notices',
    author: 'Admin Office',
    date: '2024-10-22',
    excerpt: 'Winter vacation will commence from December 20th and school will reopen on January 5th...',
    content: 'Dear students and parents, this is to inform you that the winter vacation will commence from December 20th, 2024. School will reopen on January 5th, 2025.',
    image: null,
    status: 'Draft',
    views: 0,
  },
  {
    id: 5,
    title: 'New Library Books Arrived',
    category: 'Updates',
    author: 'Librarian',
    date: '2024-10-10',
    excerpt: 'Over 200 new books have been added to our school library covering various subjects...',
    content: 'We are happy to inform that over 200 new books have been added to our school library. The collection includes reference books, fiction, and educational materials for all classes.',
    image: null,
    status: 'Published',
    views: 189,
  },
  {
    id: 6,
    title: 'Cultural Program Rehearsal Schedule',
    category: 'Events',
    author: 'Cultural Committee',
    date: '2024-10-25',
    excerpt: 'Rehearsals for the annual cultural program will begin next week...',
    content: 'All students participating in the annual cultural program are requested to attend rehearsals starting from next Monday. Schedule will be shared by class coordinators.',
    image: null,
    status: 'Review',
    views: 0,
  },
];

function relativeDate(offsetDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

// Seed events are generated relative to today so the calendar and dashboard
// always have meaningful upcoming items on a fresh install.
export const SEED_EVENTS: SchoolEvent[] = [
  { id: 1, title: 'Parent-Teacher Meeting', date: relativeDate(3), type: 'meeting', color: 'bg-primary' },
  { id: 2, title: 'Mid-Term Exam Begins', date: relativeDate(8), type: 'exam', color: 'bg-danger' },
  { id: 3, title: 'Science Fair', date: relativeDate(12), type: 'event', color: 'bg-success' },
  { id: 4, title: 'Staff Meeting', date: relativeDate(5), type: 'meeting', color: 'bg-primary' },
  { id: 5, title: 'Sports Day', date: relativeDate(18), type: 'event', color: 'bg-success' },
  { id: 6, title: 'Public Holiday', date: relativeDate(24), type: 'holiday', color: 'bg-secondary' },
  { id: 7, title: 'Annual Day Celebration', date: relativeDate(32), type: 'event', color: 'bg-info' },
  { id: 8, title: 'Winter Break Begins', date: relativeDate(45), type: 'holiday', color: 'bg-secondary' },
];
