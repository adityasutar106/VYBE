import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { SmartImage } from '../../components/UI/SmartImage';
import { EASE_EDITORIAL } from '../../utils/motion';

export function RegisterPage() {
  const { register, authLoading } = useAuth();
  const { showToast } = useAppData();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const next = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!/^[+\d\s-]{8,15}$/.test(form.phone.trim())) {
      next.phone = 'Enter a valid phone number.';
    }
    if (form.password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    if (form.confirmPassword !== form.password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    if (!form.acceptTerms) {
      next.acceptTerms = 'Please accept the terms to continue.';
    }
    return next;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await register({
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });
      showToast('Account created! Welcome to VYBE');
      navigate('/app', { replace: true });
    } catch (err) {
      setServerError(err.message || 'Could not create account.');
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 flex items-center bg-charcoal">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-plum-card border border-white/10 rounded-3xl overflow-hidden">
          <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-end p-10 bg-plum">
            <SmartImage
              src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1000&q=80"
              alt="Live indie musician performing on stage"
              eager
              className="absolute inset-0 w-full h-full opacity-55 vybe-image-cinematic"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1D] via-[#500B20]/50 to-transparent" />

            <div className="relative z-10 space-y-3">
              <h2 className="font-display text-3xl font-bold text-white leading-tight">
                Your world of live culture starts with one profile.
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Save favourite events, book tickets dynamically, and store every digital ticket in
                one place. (Mock frontend authentication for preview.)
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
            className="lg:col-span-7 p-6 sm:p-10 lg:p-12"
          >
            <div className="max-w-md w-full mx-auto">
              <h1 className="font-display text-3xl font-bold text-white">
                Create your VYBE account.
              </h1>

              {serverError && (
                <div
                  role="alert"
                  className="mt-5 p-3.5 rounded-xl bg-burgundy/80 border border-crimson text-xs text-white flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-crimson-bright shrink-0" />
                  <span>{serverError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label htmlFor="reg-name" className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="Aditya Sharma"
                    className="w-full px-4 py-2.5 rounded-xl bg-charcoal border border-white/15 text-sm text-white placeholder:text-ink-muted focus:outline-none focus:border-crimson"
                  />
                  {errors.fullName && <p className="mt-1 text-xs text-crimson-bright">{errors.fullName}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-email" className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-charcoal border border-white/15 text-sm text-white placeholder:text-ink-muted focus:outline-none focus:border-crimson"
                    />
                    {errors.email && <p className="mt-1 text-xs text-crimson-bright">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="reg-phone" className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="reg-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 98204 51120"
                      className="w-full px-4 py-2.5 rounded-xl bg-charcoal border border-white/15 text-sm text-white placeholder:text-ink-muted focus:outline-none focus:border-crimson"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-crimson-bright">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-password" className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="reg-password"
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={(e) => handleChange('password', e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full pl-4 pr-11 py-2.5 rounded-xl bg-charcoal border border-white/15 text-sm text-white placeholder:text-ink-muted focus:outline-none focus:border-crimson"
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
                  {errors.password && <p className="mt-1 text-xs text-crimson-bright">{errors.password}</p>}
                </div>

                <div>
                  <label htmlFor="reg-confirm" className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-1.5">
                    Confirm Password
                  </label>
                  <input
                    id="reg-confirm"
                    type={showPassword ? 'text' : 'password'}
                    value={form.confirmPassword}
                    onChange={(e) => handleChange('confirmPassword', e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full px-4 py-2.5 rounded-xl bg-charcoal border border-white/15 text-sm text-white placeholder:text-ink-muted focus:outline-none focus:border-crimson"
                  />
                  {errors.confirmPassword && (
                    <p className="mt-1 text-xs text-crimson-bright">{errors.confirmPassword}</p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={form.acceptTerms}
                      onChange={(e) => handleChange('acceptTerms', e.target.checked)}
                      className="w-4 h-4 mt-0.5 rounded accent-[#A50032]"
                    />
                    <span className="text-xs text-ink-secondary leading-relaxed">
                      I accept VYBE&apos;s simulated preview Terms &amp; Privacy Notice.
                    </span>
                  </label>
                  {errors.acceptTerms && (
                    <p className="mt-1 text-xs text-crimson-bright">{errors.acceptTerms}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-crimson hover:bg-crimson-hover text-white font-semibold text-sm disabled:opacity-60 transition-colors"
                >
                  <span>{authLoading ? 'Creating Account...' : 'Create Account'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-ink-secondary">
                Already have an account?{' '}
                <Link to="/login" className="text-crimson-bright font-semibold hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
