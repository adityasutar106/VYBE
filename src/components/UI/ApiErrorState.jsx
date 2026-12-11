import { WifiOff, RotateCcw } from 'lucide-react';

export function ApiErrorState({
  title = 'Unable to load data',
  message = 'Could not connect to the backend service. Please verify your network connection or try again.',
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="bg-surface-elevated border border-crimson/50 rounded-3xl p-8 sm:p-10 text-center space-y-4"
    >
      <div className="w-12 h-12 rounded-full bg-burgundy text-crimson-bright flex items-center justify-center mx-auto">
        <WifiOff className="w-5 h-5" />
      </div>
      <div className="space-y-1.5 max-w-md mx-auto">
        <h3 className="font-display text-xl font-bold text-white">{title}</h3>
        <p className="text-sm text-ink-secondary leading-relaxed">{message}</p>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-crimson hover:bg-crimson-hover text-white text-xs sm:text-sm font-semibold transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Retry Request</span>
        </button>
      )}
    </div>
  );
}
