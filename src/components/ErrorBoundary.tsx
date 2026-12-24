import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _errorInfo: ErrorInfo) {
    // Error is handled via the fallback UI without leaking internals.
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#F0FDF4] p-6 text-[#1F2937]">
          <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-[0_8px_30px_rgba(6,78,59,0.08)] ring-1 ring-[#064E3B]/10">
            <h1 className="text-2xl font-bold text-[#064E3B]">
              Something went wrong
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
              QuizNova ran into an unexpected error. Please reload the page to continue.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#064E3B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#022C22]"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
