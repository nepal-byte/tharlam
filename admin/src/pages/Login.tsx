import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../theme';
import { useSettings } from '../lib/settings';
import {
  defaultAccount,
  getAccount,
  login,
  resetPassword,
  useAuth,
} from '../lib/auth';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Moon,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const settings = useSettings();
  const authed = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [showReset, setShowReset] = useState(false);

  const account = getAccount();
  const usingDefaultPassword = account.password === defaultAccount.password;

  const from = (location.state as { from?: string } | null)?.from || '/';

  if (authed) {
    return <Navigate to={from} replace />;
  }

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();
    const message = login(email, password, remember);
    if (message) {
      setError(message);
      return;
    }
    setError('');
    navigate(from, { replace: true });
  };

  const fillDemoCredentials = () => {
    setEmail(defaultAccount.email);
    setPassword(defaultAccount.password);
    setError('');
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gray-50 p-4 dark:bg-boxdark-2">
      <button
        onClick={toggleTheme}
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-lg text-bodydark transition-colors hover:bg-gray-100 hover:text-primary dark:hover:bg-boxdark"
        title="Toggle Theme"
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? <Sun size={20} strokeWidth={1.75} /> : <Moon size={20} strokeWidth={1.75} />}
      </button>

      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          {settings.profilePhoto ? (
            <img
              src={settings.profilePhoto}
              alt={settings.schoolName}
              className="mx-auto mb-4 h-16 w-16 rounded-2xl border border-border object-cover shadow-lg dark:border-graydark"
            />
          ) : (
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand-dark text-white shadow-lg">
              <GraduationCap size={32} strokeWidth={1.75} />
            </div>
          )}
          <h1 className="mb-2 page-title">
            {settings.schoolName}
          </h1>
          <p className="text-sm text-body">{settings.schoolAddress}</p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-8 shadow-xl dark:border-graydark dark:bg-boxdark">
          <h2 className="mb-6 text-center text-xl font-semibold text-black dark:text-white">
            Admin Login
          </h2>

          {error && (
            <div className="alert alert-danger mb-4">
              <p className="text-sm text-danger">{error}</p>
            </div>
          )}

          {notice && (
            <div className="alert alert-success mb-4">
              <p className="text-sm text-success">{notice}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="field-label-lg">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError('');
                  setNotice('');
                }}
                placeholder="admin@school.edu.np"
                className="w-full text-sm"
                autoComplete="username"
                required
              />
            </div>

            <div>
              <label className="field-label-lg">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError('');
                    setNotice('');
                  }}
                  placeholder="Enter your password"
                  className="w-full pr-11 text-sm"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-bodydark transition-colors hover:text-black dark:hover:text-white"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} strokeWidth={1.75} /> : <Eye size={16} strokeWidth={1.75} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                  className="rounded"
                />
                <span className="text-sm text-body">Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => {
                  setShowReset(true);
                  setError('');
                  setEmail((current) => current || defaultAccount.email);
                }}
                className="text-sm text-primary hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-full"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 subcard bg-gray/50 p-4 dark:border-graydark dark:bg-boxdark-2/50">
            <div className="flex items-start gap-2">
              <ShieldCheck size={16} strokeWidth={1.75} className="mt-0.5 shrink-0 text-primary" />
              <div className="flex-1">
                <p className="text-xs font-semibold text-black dark:text-white">Demo sign-in</p>
                <p className="mt-1 break-all font-mono text-xs text-body">{account.email}</p>
                {usingDefaultPassword ? (
                  <button
                    type="button"
                    onClick={fillDemoCredentials}
                    className="mt-2 text-xs font-medium text-primary hover:underline"
                  >
                    Fill demo credentials
                  </button>
                ) : (
                  <p className="mt-1 text-xs text-body">A custom password is set on this device.</p>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-border pt-6 text-center dark:border-graydark">
            <p className="text-xs text-body">Contact: {settings.contactEmail}</p>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-body">
          © {new Date().getFullYear()} {settings.schoolName}. All rights reserved.
        </p>
      </div>

      {showReset && (
        <ResetPasswordModal
          onClose={() => setShowReset(false)}
          onSuccess={(newEmail) => {
            setShowReset(false);
            setEmail(newEmail);
            setPassword('');
            setError('');
            setNotice('Password reset successfully. Sign in with your new password.');
          }}
        />
      )}
    </div>
  );
}

function ResetPasswordModal({
  onClose,
  onSuccess,
}: {
  onClose: () => void;
  onSuccess: (email: string) => void;
}) {
  const [email, setEmail] = useState(defaultAccount.email);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (newPassword !== confirmPassword) {
      setError('The passwords do not match.');
      return;
    }
    const message = resetPassword(email, newPassword);
    if (message) {
      setError(message);
      return;
    }
    onSuccess(email.trim());
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-boxdark"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <KeyRound size={18} strokeWidth={1.75} />
            </div>
            <div>
              <h3 className="font-bold text-black dark:text-white">Reset Password</h3>
              <p className="text-xs text-body">Verify your admin email to set a new password.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="icon-btn"
            aria-label="Close"
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        {error && (
          <div className="alert alert-danger mb-4 text-sm text-danger">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="field-label">Admin Email</label>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full text-sm"
              required
            />
          </div>
          <div>
            <label className="field-label">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              minLength={6}
              className="w-full text-sm"
              required
            />
          </div>
          <div>
            <label className="field-label">Confirm New Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              minLength={6}
              className="w-full text-sm"
              required
            />
          </div>
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              BACK
            </button>
            <button
              type="submit"
              className="btn btn-primary"
            >
              RESET PASSWORD
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
