import { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from './supabase';

// Supabase Auth (Pass 3). Sessions persist via supabase-js defaults
// (localStorage + auto-refresh), so a page refresh keeps the admin signed in
// and onAuthStateChange drives every UI reaction to sign-in/sign-out.
//
// Compatibility exports kept for existing callers:
//   - logout(): void            — Header.tsx fires it and navigates immediately
//   - getCurrentUserEmail(): string (sync, cached from the live session)

let currentEmail = '';

function cacheSession(session: Session | null): void {
  currentEmail = session?.user?.email ?? '';
}

// Prime the cached email and keep it fresh for sync readers (Settings page).
supabase.auth
  .getSession()
  .then(({ data }) => cacheSession(data.session))
  .catch(() => undefined);
supabase.auth.onAuthStateChange((_event, session) => {
  cacheSession(session);
});

export async function signIn(email: string, password: string): Promise<string | null> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail) return 'Please enter your email address.';
  if (!password) return 'Please enter your password.';

  const { error } = await supabase.auth.signInWithPassword({
    email: cleanEmail,
    password,
  });
  if (error) {
    return /invalid login credentials/i.test(error.message)
      ? 'Incorrect email or password. Please try again.'
      : `Sign-in failed: ${error.message}`;
  }
  return null;
}

export async function signOut(): Promise<string | null> {
  const { error } = await supabase.auth.signOut();
  return error ? `Sign-out failed: ${error.message}` : null;
}

/** Legacy fire-and-forget logout for Header.tsx (migrated properly in a later pass). */
export function logout(): void {
  void signOut().then((message) => {
    if (message) console.error(message);
  });
}

export async function getSession(): Promise<Session | null> {
  const { data } = await supabase.auth.getSession();
  cacheSession(data.session);
  return data.session;
}

export function onAuthStateChange(callback: (session: Session | null) => void): () => void {
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => callback(session));
  return () => subscription.unsubscribe();
}

/** Sync email of the signed-in user (cached from the session); '' when signed out. */
export function getCurrentUserEmail(): string {
  return currentEmail;
}

export async function updatePassword(
  currentPassword: string,
  newPassword: string,
): Promise<string | null> {
  if (!currentPassword) return 'Please enter your current password.';
  if (newPassword.length < 6) {
    return 'The new password must be at least 6 characters long.';
  }
  if (newPassword === currentPassword) {
    return 'The new password must be different from the current password.';
  }
  if (!currentEmail) return 'You must be signed in to change your password.';

  // Supabase has no "verify current password" call, so re-authenticate first.
  const { error: verifyError } = await supabase.auth.signInWithPassword({
    email: currentEmail,
    password: currentPassword,
  });
  if (verifyError) return 'Your current password is incorrect.';

  const { error } = await supabase.auth.updateUser({ password: newPassword });
  return error ? 'Unable to update your password. Please try again.' : null;
}

export async function sendPasswordReset(email: string): Promise<string | null> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail) return 'Please enter your email address.';
  const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
    redirectTo: `${window.location.origin}/admin/login`,
  });
  return error ? `Unable to send reset email: ${error.message}` : null;
}

/**
 * React hook: null while the stored session is being loaded,
 * then true/false from getSession + onAuthStateChange.
 */
export function useAuth(): boolean | null {
  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    let mounted = true;
    getSession().then((session) => {
      if (mounted) setAuthed(Boolean(session));
    });
    const unsubscribe = onAuthStateChange((session) => {
      if (mounted) setAuthed(Boolean(session));
    });
    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  return authed;
}
