import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { getSession, onAuthStateChange, signOut } from '../lib/auth';
import { supabase } from '../lib/supabase';
import type { Session } from '@supabase/supabase-js';

type GuardState = 'loading' | 'no-session' | 'not-admin' | 'admin';

const NOT_ADMIN_MESSAGE = 'This account does not have admin access.';

/**
 * Two-step guard:
 *  a) a Supabase session must exist (existing behaviour), and
 *  b) that user must have an active row in public.admins
 *     (user_id = session user, is_active = true) — the same table RLS
 *     checks via public.is_admin(). A signed-in non-admin is signed out
 *     and sent to /login with an error message in router state.
 */
export default function RequireAuth({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [state, setState] = useState<GuardState>('loading');
  // Set when we sign a non-admin out ourselves, so the resulting
  // null-session auth event does not downgrade 'not-admin' to 'no-session'.
  const signedOutNonAdmin = useRef(false);
  // Only the latest check may update state (getSession + auth events race).
  const latestCheck = useRef(0);

  useEffect(() => {
    let cancelled = false;

    const check = async (session: Session | null) => {
      const seq = ++latestCheck.current;

      if (!session) {
        if (!cancelled && seq === latestCheck.current) {
          setState(signedOutNonAdmin.current ? 'not-admin' : 'no-session');
        }
        return;
      }

      const { data, error } = await supabase
        .from('admins')
        .select('id')
        .eq('user_id', session.user.id)
        .eq('is_active', true)
        .maybeSingle();

      if (cancelled || seq !== latestCheck.current) return;

      if (error || !data) {
        signedOutNonAdmin.current = true;
        await signOut().catch(() => undefined);
        if (!cancelled && seq === latestCheck.current) setState('not-admin');
        return;
      }

      setState('admin');
    };

    getSession()
      .then((session) => {
        if (!cancelled) void check(session);
      })
      .catch(() => {
        if (!cancelled) setState('no-session');
      });

    const unsubscribe = onAuthStateChange((session) => {
      if (!cancelled) void check(session);
    });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  if (state === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-body">
        Loading…
      </div>
    );
  }

  if (state === 'admin') {
    return <>{children}</>;
  }

  return (
    <Navigate
      to="/login"
      replace
      state={{
        from: location.pathname + location.search,
        ...(state === 'not-admin' ? { error: NOT_ADMIN_MESSAGE } : {}),
      }}
    />
  );
}
