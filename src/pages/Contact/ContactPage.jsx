import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import {
  DURATION_BASE,
  EASE_EDITORIAL,
  VIEWPORT_ONCE,
  cardItemVariant,
  staggerContainer,
} from '../../utils/motion';

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please provide a subject.';
    if (form.message.trim().length < 10) {
      next.message = 'Message must be at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="pt-28 pb-24 bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="max-w-2xl mb-14"
        >
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-[1.05]">
            Let&apos;s talk about your next event.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-ink-secondary leading-relaxed">
            Questions about ticket reservations, organizer partnerships, or technical support? Reach
            our team directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-5 space-y-5"
          >
            {[
              {
                icon: Mail,
                label: 'General & Support Email',
                value: 'concierge@vybe.events',
                sub: 'Average response time under 4 business hours.',
              },
              {
                icon: Phone,
                label: 'Attendee Helpline',
                value: '+91 22 4890 7720',
                sub: 'Priority assistance for active ticket holders.',
              },
              {
                icon: MapPin,
                label: 'Studio Headquarters',
                value: 'Maker Maxity, BKC, Mumbai 400051',
                sub: 'Partnerships & organizer onboarding office.',
              },
              {
                icon: Clock,
                label: 'Support Hours',
                value: 'Monday – Saturday, 09:00 – 20:00 IST',
                sub: 'Live event-day support active until midnight.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  variants={cardItemVariant}
                  className="group vybe-card-interactive bg-plum-card border border-white/10 hover:border-crimson/55 rounded-2xl p-5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-burgundy border border-crimson/50 text-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:bg-crimson">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                      {item.label}
                    </p>
                    <p className="mt-1 font-display text-base font-semibold text-white">
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-secondary">{item.sub}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: DURATION_BASE, delay: 0.08, ease: EASE_EDITORIAL }}
            className="lg:col-span-7"
          >
            <div className="bg-plum-card border border-white/10 rounded-3xl p-6 sm:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-14 h-14 rounded-full bg-burgundy text-crimson-bright flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    Message received!
                  </h2>
                  <p className="text-sm text-ink-secondary max-w-md mx-auto">
                    Thank you for reaching out to VYBE. Our concierge team has logged your inquiry
                    (simulated frontend confirmation).
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-full bg-crimson text-white text-sm font-semibold hover:bg-crimson-hover transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-2">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Aditya Sharma"
                        className="w-full px-4 py-3 rounded-xl bg-charcoal border border-white/15 text-sm text-white placeholder:text-ink-muted focus:outline-none focus:border-crimson"
                      />
                      {errors.name && <p className="mt-1.5 text-xs text-crimson-bright">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-2">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-charcoal border border-white/15 text-sm text-white placeholder:text-ink-muted focus:outline-none focus:border-crimson"
                      />
                      {errors.email && <p className="mt-1.5 text-xs text-crimson-bright">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-2">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      placeholder="Organizer partnership or booking inquiry"
                      className="w-full px-4 py-3 rounded-xl bg-charcoal border border-white/15 text-sm text-white placeholder:text-ink-muted focus:outline-none focus:border-crimson"
                    />
                    {errors.subject && <p className="mt-1.5 text-xs text-crimson-bright">{errors.subject}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-2">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Tell us how we can help..."
                      className="w-full px-4 py-3 rounded-xl bg-charcoal border border-white/15 text-sm text-white placeholder:text-ink-muted focus:outline-none focus:border-crimson resize-none"
                    />
                    {errors.message && <p className="mt-1.5 text-xs text-crimson-bright">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="group vybe-btn-interactive w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-crimson text-white text-sm font-semibold hover:bg-crimson-hover"
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4 vybe-arrow-r" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
