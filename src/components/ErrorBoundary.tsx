import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
          <div className="max-w-md w-full p-6 rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline text-center flex flex-col gap-4 shadow-lg">
            <h1 className="font-display text-2xl">Something went wrong</h1>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Your local learning progress is safe. Reload the page to continue playing.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge border-b-4 font-label text-label-lg"
            >
              Reload App
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
