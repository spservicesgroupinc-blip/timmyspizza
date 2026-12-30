import { Component, type ErrorInfo, type ReactNode } from 'react';
import { BUSINESS_INFO } from '../data/menuData';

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

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#0E0D0C] px-6 text-center text-[#FAF6F0]">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F4A926]">
            Timmy&apos;s Pizza &amp; BBQ · Garrett, IN
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight">
            Something went wrong loading this view
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C6BEB4]">
            Please refresh the page, or order directly online via Toast or by calling{' '}
            <a href={BUSINESS_INFO.phoneHref} className="font-semibold text-[#F4A926] underline">
              {BUSINESS_INFO.phoneDisplay}
            </a>
            .
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[44px] rounded-[10px] bg-[#E23421] px-5 text-sm font-bold text-[#FAF6F0] transition-colors hover:bg-[#C72817]"
            >
              Reload Page
            </button>
            <a
              href={BUSINESS_INFO.toastOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center rounded-[10px] border border-white/15 bg-[#191715] px-5 text-sm font-semibold text-[#FAF6F0] transition-colors hover:border-[#F4A926]/50"
            >
              Order Online (Toast)
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
