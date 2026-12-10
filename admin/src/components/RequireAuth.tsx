import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { isAuthenticated, useAuth } from '../lib/auth';

export default function RequireAuth({ children }: { children: ReactNode }) {
  const authed = useAuth();
  const location = useLocation();

  if (!authed && !isAuthenticated()) {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  }

  return <>{children}</>;
}
