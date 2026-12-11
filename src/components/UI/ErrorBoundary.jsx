import { Component } from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected application error occurred.',
    };
  }

  componentDidCatch(error, errorInfo) {
    if (import.meta.env.DEV) {
      console.error('VYBE ErrorBoundary caught an error:', error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-charcoal text-white flex items-center justify-center px-4">
          <div className="max-w-lg w-full bg-surface-elevated border border-edge rounded-3xl p-8 sm:p-10 text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-burgundy text-crimson-bright flex items-center justify-center mx-auto">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-crimson-bright">
                Application Error
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Something interrupted this view.
              </h1>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {this.state.errorMessage}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-crimson hover:bg-crimson-hover text-white text-sm font-semibold transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reload Page</span>
              </button>
              <a
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-edge hover:border-crimson text-white text-sm font-semibold transition-colors"
              >
                <Home className="w-4 h-4" />
                <span>Return Home</span>
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
