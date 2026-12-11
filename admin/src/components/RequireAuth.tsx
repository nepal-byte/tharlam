import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../lib/auth';

export default function RequireAuth({ children }: { children: ReactNode }) {
  const authed = useAuth();
  const location = useLocation();

  if (authed === null) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-body">
        Loading…
      </div>
    );
  }

  if (!authed) {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  }

  return <>{children}</>;
}
