import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function NotFoundPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 text-center bg-charcoal">
      <div className="max-w-md space-y-5">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-crimson-bright">404 Error</span>
        <h1 className="font-display text-5xl font-bold text-white">Stage not found.</h1>
        <p className="text-sm text-ink-secondary">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link
          to={isAuthenticated ? '/app' : '/'}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-crimson hover:bg-crimson-hover text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isAuthenticated ? 'Return to Dashboard' : 'Return Home'}</span>
        </Link>
      </div>
    </div>
  );
}
