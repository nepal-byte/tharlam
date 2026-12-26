import { Component, type ErrorInfo, type ReactNode } from 'react';
import { captureException } from '../lib/sentry';

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

/** Catches render errors so a broken page shows a recoverable message
 *  instead of a blank screen. */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Page error:', error, info.componentStack);
    captureException(error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="mx-auto flex max-w-md flex-col items-center px-6 py-24 text-center" role="alert">
          <h1 className="font-display text-3xl font-bold tracking-tight text-black">Something went wrong</h1>
          <p className="mt-3 text-sm text-neutral-500">
            This page hit an unexpected error. Reloading usually fixes it.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex items-center rounded-full bg-black px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
