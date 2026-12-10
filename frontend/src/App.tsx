import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Breadcrumb from './components/Breadcrumb';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';

// Route-level code splitting: secondary pages (and their content) load
// only when visited; the home page stays eager for first paint.
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProgramsPage = lazy(() => import('./pages/ProgramsPage'));
const AdmissionPage = lazy(() => import('./pages/AdmissionPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const DonatePage = lazy(() => import('./pages/DonatePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const StudentsDistrictsPage = lazy(() => import('./pages/StudentsDistrictsPage'));
const PrivacyPage = lazy(() => import('./privacy/page'));
const TermsPage = lazy(() => import('./terms/page'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const CalendarPage = lazy(() => import('./pages/CalendarPage'));
const PostsPage = lazy(() => import('./pages/PostsPage'));
const SinglePostPage = lazy(() => import('./pages/SinglePostPage'));

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center px-6" aria-busy="true">
      <p className="text-sm font-medium text-neutral-500">Loading…</p>
    </div>
  );
}

function AppContent() {
  return (
    <>
      <TopBar />
      <Navbar />
      <Breadcrumb />
      <ScrollToTopOnRouteChange />

      <main className="min-h-[60vh]">
        <ErrorBoundary>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/programs" element={<ProgramsPage />} />
              <Route path="/admission" element={<AdmissionPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/donate" element={<DonatePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/students-districts" element={<StudentsDistrictsPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/calendar" element={<CalendarPage />} />
              <Route path="/posts" element={<PostsPage />} />
              <Route path="/posts/:id" element={<SinglePostPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-white text-black">
        <AppContent />
      </div>
    </Router>
  );
}
