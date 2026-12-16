import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import RequireAuth from './components/RequireAuth';
import ErrorBoundary from './components/ErrorBoundary';

// Route-level code splitting: each page (and its heavy deps, e.g. the
// Dashboard charts) loads only when its route is visited.
const Dashboard = lazy(() => import('./pages/Dashboard'));
const StudentDetails = lazy(() => import('./pages/StudentDetails'));
const CreatePost = lazy(() => import('./pages/CreatePost'));
const ManageContent = lazy(() => import('./pages/ManageContent'));
const ManageContentPosts = lazy(() => import('./pages/ManageContentPosts'));
const Calendar = lazy(() => import('./pages/Calendar'));
const Inbox = lazy(() => import('./pages/Inbox'));
const Settings = lazy(() => import('./pages/Settings'));
const Login = lazy(() => import('./pages/Login'));
const NotFound = lazy(() => import('./pages/NotFound'));

function PageFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center p-6" aria-busy="true">
      <p className="text-sm font-medium text-body">Loading…</p>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            element={
              <RequireAuth>
                <Layout />
              </RequireAuth>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="students" element={<StudentDetails />} />
            <Route path="create-post" element={<CreatePost />} />
            <Route path="manage-content" element={<ManageContent />} />
            <Route path="posts" element={<ManageContentPosts />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="inbox" element={<Inbox />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
