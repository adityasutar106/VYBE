import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { SmartImage } from '../../components/UI/SmartImage';
import { EASE_EDITORIAL } from '../../utils/motion';

export function LoginPage() {
  const { login, authLoading, sessionExpiredNotice, clearSessionExpiredNotice } = useAuth();
  const { isSeedMode, showToast } = useAppData();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname || '/app';
  const infoMessage = location.state?.message;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    try {
      clearSessionExpiredNotice();
      await login({ email, password, rememberMe });
      showToast('Welcome back to VYBE');
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || 'Sign in failed.');
    }
  };

  const fillDemoAccount = () => {
    setEmail('aditya@vybe.demo');
    setPassword('vybe2026');
    setError('');
  };

  return (
    <div className="min-h-screen pt-24 pb-16 flex items-center bg-charcoal">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-plum-card border border-white/10 rounded-3xl overflow-hidden">
          <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-end p-10 bg-plum">
            <SmartImage
              src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1000&q=80"
              alt="Stage lights and festival crowd"
              eager
              className="absolute inset-0 w-full h-full opacity-55 vybe-image-cinematic"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1D] via-[#500B20]/50 to-transparent" />

            <div className="relative z-10 space-y-3">
              <h2 className="font-display text-3xl font-bold text-white leading-tight">
                Step inside the private event platform.
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Search 14 curated events across 8 categories, reserve tiered passes, and manage your
                digital tickets.
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
            className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center"
          >
            <div className="max-w-md w-full mx-auto">
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Welcome back.
              </h1>
              <p className="mt-2 text-sm text-ink-secondary">
                Enter your credentials to access your VYBE dashboard.
              </p>

              {(infoMessage || sessionExpiredNotice) && (
                <div className="mt-5 p-3.5 rounded-xl bg-burgundy/60 border border-crimson/50 text-xs text-white">
                  {sessionExpiredNotice
                    ? 'Your previous session expired. Please sign in again.'
                    : infoMessage}
                </div>
              )}

              {isSeedMode && (
                <div className="mt-6 p-3.5 rounded-xl bg-charcoal border border-white/10 flex items-center justify-between gap-3">
                  <div className="text-xs text-ink-secondary">
                    <span className="text-white font-semibold block">Mock Demo Preview</span>
                    <span>Use demo account or any email (6+ char password)</span>
                  </div>
                  <button
                    type="button"
                    onClick={fillDemoAccount}
                    className="shrink-0 px-3 py-1.5 rounded-lg bg-plum hover:bg-crimson text-white text-xs font-semibold transition-colors"
                  >
                    Fill Demo
                  </button>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="mt-5 p-3.5 rounded-xl bg-burgundy/80 border border-crimson text-xs text-white flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-crimson-bright shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="login-email"
                    className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aditya@vybe.demo"
                    className="w-full px-4 py-3 rounded-xl bg-charcoal border border-white/15 text-sm text-white placeholder:text-ink-muted focus:outline-none focus:border-crimson"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="login-password"
                      className="text-xs font-mono uppercase tracking-wider text-ink-secondary"
                    >
                      Password
                    </label>
                    <Link
                      to="/forgot-password"
                      className="text-xs text-crimson-bright hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-4 pr-11 py-3 rounded-xl bg-charcoal border border-white/15 text-sm text-white placeholder:text-ink-muted focus:outline-none focus:border-crimson"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ink-secondary hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#A50032]"
                  />
                  <span className="text-xs text-ink-secondary">Remember me on this browser</span>
                </label>

                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-crimson hover:bg-crimson-hover text-white font-semibold text-sm disabled:opacity-60 transition-colors"
                >
                  <span>{authLoading ? 'Signing in...' : 'Sign In to Platform'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <p className="mt-7 text-center text-sm text-ink-secondary">
                New to VYBE?{' '}
                <Link to="/register" className="text-crimson-bright font-semibold hover:underline">
                  Create an account
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
