import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import { authService } from '../../services/authService';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setLoading(true);
    try {
      const res = await authService.requestPasswordReset(email);
      setStatusMessage(res.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-16 flex items-center justify-center px-4 bg-charcoal">
      <div className="max-w-md w-full bg-plum-card border border-white/10 rounded-3xl p-8 sm:p-10">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-white mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Login</span>
        </Link>

        <h1 className="font-display text-3xl font-bold text-white">
          Reset your password.
        </h1>
        <p className="mt-2 text-sm text-ink-secondary">
          Enter your registered email to simulate password recovery instructions.
        </p>

        {statusMessage ? (
          <div className="mt-6 p-5 rounded-2xl bg-burgundy/60 border border-crimson space-y-3">
            <div className="flex items-center gap-2 text-white text-sm font-semibold">
              <CheckCircle2 className="w-5 h-5 text-crimson-bright" />
              <span>Recovery Simulated</span>
            </div>
            <p className="text-xs text-ink-secondary leading-relaxed">{statusMessage}</p>
            <Link
              to="/login"
              className="inline-block mt-2 text-xs font-semibold text-crimson-bright hover:underline"
            >
              Return to Login →
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="forgot-email"
                className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-ink-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="forgot-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-charcoal border border-white/15 text-sm text-white placeholder:text-ink-muted focus:outline-none focus:border-crimson"
                />
              </div>
              {error && <p className="mt-1.5 text-xs text-crimson-bright">{error}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full bg-crimson hover:bg-crimson-hover text-white font-semibold text-sm disabled:opacity-60 transition-colors"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
