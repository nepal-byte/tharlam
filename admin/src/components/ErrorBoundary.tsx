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
    console.error('Admin UI error:', error, info.componentStack);
    captureException(error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-[50vh] items-center justify-center p-6">
          <div className="card w-full max-w-md p-8 text-center" role="alert">
            <h2 className="text-lg font-bold text-black dark:text-white">Something went wrong</h2>
            <p className="mt-2 text-sm text-body">
              This page hit an unexpected error. Your saved content is unaffected —
              reloading usually fixes it.
            </p>
            <button
              type="button"
              className="btn btn-primary mt-5"
              onClick={() => window.location.reload()}
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
