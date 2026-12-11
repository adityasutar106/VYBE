import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function NotFoundPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-20 text-center bg-charcoal">
      <div className="max-w-lg w-full bg-surface-elevated border border-edge rounded-3xl p-8 sm:p-12 space-y-6">
        <span className="inline-block px-3.5 py-1 rounded-full bg-burgundy text-white font-mono text-xs uppercase tracking-[0.22em]">
          404 · Page Not Found
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
          We couldn&apos;t find that stage.
        </h1>
        <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
          The route you requested does not exist or may have been moved. Use the options below to
          return safely.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-crimson hover:bg-crimson/20 text-white text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go Back</span>
          </button>

          <Link
            to={isAuthenticated ? '/app' : '/'}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-crimson hover:bg-crimson-hover text-white text-sm font-semibold transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>{isAuthenticated ? 'Return to Dashboard' : 'Return to Homepage'}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
