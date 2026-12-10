import { useEffect, useState } from 'react';

export interface Account {
  email: string;
  password: string;
}

export const defaultAccount: Account = {
  email: 'admin@tharlammj.edu.np',
  password: 'admin123',
};

const ACCOUNT_KEY = 'tms_account';
const REMEMBER_KEY = 'tms_logged_in';
const SESSION_KEY = 'tms_session';
const USER_EMAIL_KEY = 'tms_user_email';
const AUTH_EVENT = 'tms:auth-changed';

function emit() {
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function getAccount(): Account {
  try {
    const raw = localStorage.getItem(ACCOUNT_KEY);
    if (!raw) return { ...defaultAccount };
    const parsed = JSON.parse(raw) as Partial<Account>;
    if (!parsed.email || !parsed.password) return { ...defaultAccount };
    return { email: parsed.email, password: parsed.password };
  } catch {
    return { ...defaultAccount };
  }
}

function saveAccount(account: Account): boolean {
  try {
    localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
    return true;
  } catch (error) {
    console.error('Failed to save account:', error);
    return false;
  }
}

export function isAuthenticated(): boolean {
  try {
    return (
      sessionStorage.getItem(SESSION_KEY) === 'true' ||
      localStorage.getItem(REMEMBER_KEY) === 'true'
    );
  } catch {
    return false;
  }
}

export function getCurrentUserEmail(): string {
  try {
    return localStorage.getItem(USER_EMAIL_KEY) || getAccount().email;
  } catch {
    return getAccount().email;
  }
}

export function login(email: string, password: string, remember: boolean): string | null {
  const account = getAccount();
  const cleanEmail = email.trim().toLowerCase();

  if (!cleanEmail) return 'Please enter your email address.';
  if (!password) return 'Please enter your password.';
  if (cleanEmail !== account.email.toLowerCase()) {
    return 'No admin account found with that email address.';
  }
  if (password !== account.password) {
    return 'Incorrect password. Please try again.';
  }

  try {
    sessionStorage.removeItem(SESSION_KEY);
    if (remember) {
      localStorage.setItem(REMEMBER_KEY, 'true');
    } else {
      localStorage.removeItem(REMEMBER_KEY);
      sessionStorage.setItem(SESSION_KEY, 'true');
    }
    localStorage.setItem(USER_EMAIL_KEY, account.email);
  } catch (error) {
    console.error('Failed to persist login:', error);
    return 'Unable to save your session. Please check your browser storage settings.';
  }

  emit();
  return null;
}

export function logout(): void {
  try {
    localStorage.removeItem(REMEMBER_KEY);
    localStorage.removeItem(USER_EMAIL_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.error('Failed to clear login:', error);
  }
  emit();
}

export function changePassword(
  currentPassword: string,
  newPassword: string,
): string | null {
  const account = getAccount();
  if (currentPassword !== account.password) {
    return 'Your current password is incorrect.';
  }
  if (newPassword.length < 6) {
    return 'The new password must be at least 6 characters long.';
  }
  if (newPassword === currentPassword) {
    return 'The new password must be different from the current password.';
  }
  if (!saveAccount({ ...account, password: newPassword })) {
    return 'Unable to save the new password. Please check your browser storage settings.';
  }
  return null;
}

export function resetPassword(email: string, newPassword: string): string | null {
  const account = getAccount();
  if (email.trim().toLowerCase() !== account.email.toLowerCase()) {
    return 'No admin account found with that email address.';
  }
  if (newPassword.length < 6) {
    return 'The new password must be at least 6 characters long.';
  }
  if (!saveAccount({ ...account, password: newPassword })) {
    return 'Unable to save the new password. Please check your browser storage settings.';
  }
  return null;
}

export function useAuth(): boolean {
  const [authed, setAuthed] = useState(isAuthenticated);

  useEffect(() => {
    const refresh = () => setAuthed(isAuthenticated());
    window.addEventListener(AUTH_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(AUTH_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  return authed;
}
