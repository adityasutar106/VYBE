import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Send,
  Ticket,
} from 'lucide-react';
import { SmartImage } from '../../components/UI/SmartImage';
import { RevealImage } from '../../components/UI/RevealImage';
import { MagneticButton } from '../../components/UI/MagneticButton';
import { OpeningIntro } from '../../components/UI/OpeningIntro';
import { SectionHeader } from '../../components/UI/SectionHeader';
import { EventCard } from '../../components/EventCard/EventCard';
import { ApiErrorState } from '../../components/UI/ApiErrorState';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { EASE_EDITORIAL } from '../../utils/motion';

gsap.registerPlugin(ScrollTrigger);

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Discover your event',
    description:
      'Browse curated collections across music, tech, culture, and workshops. Filter by city, date, and vibe in seconds.',
  },
  {
    step: '02',
    title: 'Secure your tickets',
    description:
      'Compare General, VIP, and Exclusive tiers with transparent pricing and instant booking confirmation.',
  },
  {
    step: '03',
    title: 'Experience the moment',
    description:
      'Access your digital tickets anytime in your VYBE vault, show up effortlessly, and remember the night.',
  },
];

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  'LIVE CONCERTS',
  'ELECTRONIC FESTIVALS',
  'TECH SUMMITS',
  'CONTEMPORARY ART',
  'DESIGN WORKSHOPS',
  'FOUNDER SALONS',
];

export function HomePage() {
  const { isAuthenticated } = useAuth();
  const { events, eventsLoading, eventsError, retryLoadEvents, categories } = useAppData();
  const pageRef = useRef(null);

  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const previewEvents = events.slice(0, 6);
  const activeCategory = categories[activeCategoryIdx] || categories[0] || null;

  useEffect(() => {
    if (!pageRef.current) return;
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.to('.gsap-hero-bg', {
        yPercent: 8,
        scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: '.gsap-hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.gsap-step-item', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.gsap-steps-strip',
          start: 'top 84%',
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <div ref={pageRef} className="overflow-x-hidden bg-charcoal text-white">
      <OpeningIntro />

      {/* =========================================================
          1. HERO SECTION
      ========================================================== */}
      <section className="gsap-hero-section relative min-h-[88vh] flex items-center justify-center pt-28 pb-20 sm:pt-32 sm:pb-24 overflow-hidden">
        <motion.div
          initial={{ scale: 1.06, opacity: 0.85 }}
          animate={{ scale: 1.01, opacity: 1 }}
          transition={{ duration: 1.05, ease: EASE_EDITORIAL }}
          className="gsap-hero-bg absolute inset-0 will-change-transform"
        >
          <SmartImage
            src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=2000&q=85"
            alt="Electric live concert stage with dramatic crowd lighting"
            eager
            className="w-full h-full grayscale-[35%] brightness-90 contrast-105"
          />
          <div className="absolute inset-0 bg-[#1B1B1D]/45" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1B1B1D]/70 via-[#1B1B1D]/45 to-[#1B1B1D]" />
        </motion.div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.0]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.7, delay: 0.06, ease: EASE_EDITORIAL }}
                className="block"
              >
                WHERE MOMENTS
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.74, delay: 0.16, ease: EASE_EDITORIAL }}
                className="block"
              >
                BECOME{' '}
                <span className="font-serif italic font-normal text-white tracking-normal">
                  MEMORIES.
                </span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: EASE_EDITORIAL }}
            className="mt-6 text-base sm:text-xl text-ink-secondary max-w-2xl mx-auto leading-relaxed"
          >
            Discover extraordinary live concerts, electronic festivals, tech summits, and cultural
            experiences—and secure your tickets in seconds with VYBE.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32, ease: EASE_EDITORIAL }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton>
              <a
                href="#events-preview"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-crimson hover:bg-crimson-hover text-white font-semibold text-sm sm:text-base transition-colors duration-200"
              >
                <Ticket className="w-4 h-4" />
                <span>Explore Tickets &amp; Events</span>
              </a>
            </MagneticButton>

            <MagneticButton strength={0.14}>
              <Link
                to={isAuthenticated ? '/app' : '/register'}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/25 text-white font-semibold text-sm sm:text-base transition-colors duration-200"
              >
                <span>{isAuthenticated ? 'Enter Platform' : 'Create Account'}</span>
                <ArrowUpRight className="w-4 h-4 text-white" />
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </section>

      {/* Marquee Divider */}
      <div
        aria-hidden="true"
        className="border-y border-edge bg-surface py-3.5 overflow-hidden select-none"
      >
        <div className="animate-vybe-marquee flex items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-10 text-xs font-mono tracking-[0.22em] text-ink-secondary whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-crimson" />
            </span>
          ))}
        </div>
      </div>

      {/* =========================================================
          2. UPCOMING EVENTS
      ========================================================== */}
      <section id="events-preview" className="py-20 sm:py-24 bg-charcoal scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            title="Upcoming Events"
            description="Browse live concerts, electronic festivals, conferences, and cultural exhibitions across cities."
            action={
              <Link
                to={isAuthenticated ? '/app/discover' : '/login'}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-crimson text-sm font-semibold text-white hover:bg-crimson transition-colors"
              >
                <span>
                  {isAuthenticated
                    ? `All ${events.length} Events`
                    : 'Sign in for full discovery'}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            }
          />

          {eventsError ? (
            <ApiErrorState
              title="Unable to load upcoming events"
              message={eventsError}
              onRetry={retryLoadEvents}
            />
          ) : eventsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="h-96 rounded-2xl bg-surface-elevated animate-pulse" />
              ))}
            </div>
          ) : previewEvents.length === 0 ? (
            <div className="bg-surface-elevated border border-edge rounded-2xl p-12 text-center space-y-2">
              <p className="font-display text-xl font-bold text-white">No upcoming events available</p>
              <p className="text-sm text-ink-secondary">
                Check back shortly or connect your backend API to view live event listings.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {previewEvents.map((event, idx) => (
                <EventCard
                  key={event.id}
                  event={event}
                  mode={isAuthenticated ? 'app' : 'preview'}
                  index={idx}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =========================================================
          3. EVENT DISCOVERY FEATURES
      ========================================================== */}
      <section id="features" className="py-20 sm:py-24 bg-surface border-t border-edge scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
              className="lg:col-span-6 space-y-7"
            >
              <div className="space-y-3">
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.08]">
                  Event discovery, built for clarity.
                </h2>
                <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
                  VYBE unifies curated discovery, transparent ticket tiers, and personal ticket
                  management inside one calm interface.
                </p>
              </div>

              <dl className="divide-y divide-edge border-y border-edge">
                {[
                  {
                    title: 'Smart Discovery & Filters',
                    desc: 'Filter concerts, festivals, tech summits, and workshops by city, date window, or price ceiling.',
                  },
                  {
                    title: 'Tiered Ticket Pricing',
                    desc: 'Compare General Admission, Premium, and VIP perks with clear seat availability.',
                  },
                  {
                    title: 'Digital Tickets Vault',
                    desc: 'Access booking confirmations, reservation history, and digital ticket cards anytime.',
                  },
                  {
                    title: 'API-Ready Architecture',
                    desc: 'Structured around clean service contracts ready for relational event and booking APIs.',
                  },
                ].map((item) => (
                  <div key={item.title} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                    <dt className="sm:col-span-5 font-display text-sm font-semibold text-white">
                      {item.title}
                    </dt>
                    <dd className="sm:col-span-7 text-sm text-ink-secondary leading-relaxed">
                      {item.desc}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>

            <div className="lg:col-span-6 space-y-5">
              <RevealImage
                src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85"
                alt="Audience immersed in live concert lighting"
                className="aspect-[16/10] rounded-2xl border border-edge"
              />
              <div className="grid grid-cols-2 gap-5">
                <RevealImage
                  src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80"
                  alt="Speaker addressing packed conference hall"
                  delay={0.06}
                  className="aspect-[4/3] rounded-2xl border border-edge"
                />
                <RevealImage
                  src="https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=900&q=80"
                  alt="Contemporary art exhibition gallery"
                  delay={0.12}
                  className="aspect-[4/3] rounded-2xl border border-edge"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. EXPLORE EVENT CATEGORIES
      ========================================================== */}
      <section className="py-20 sm:py-24 bg-charcoal border-t border-edge">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            title="Explore Event Categories"
            description="Select a category to preview the atmosphere—from warehouse electronics to architectural workshops."
          />

          {categories.length === 0 ? (
            <div className="bg-surface-elevated border border-edge rounded-2xl p-10 text-center text-sm text-ink-secondary">
              No event categories available.
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 divide-y divide-edge border-y border-edge">
                {categories.map((cat, idx) => {
                  const active = idx === activeCategoryIdx;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onMouseEnter={() => setActiveCategoryIdx(idx)}
                      onFocus={() => setActiveCategoryIdx(idx)}
                      onClick={() => setActiveCategoryIdx(idx)}
                      className={`w-full py-4 px-3.5 flex items-center justify-between gap-4 text-left transition-colors ${
                        active
                          ? 'bg-burgundy/55 text-white border-l-4 border-crimson'
                          : 'text-ink-secondary hover:text-white'
                      }`}
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span className="font-mono text-xs text-crimson-bright shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-lg sm:text-xl font-bold truncate">
                          {cat.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs font-mono text-ink-muted hidden sm:inline">
                          {cat.eventCount} events
                        </span>
                        <ArrowRight
                          className={`w-4 h-4 transition-transform duration-200 ${
                            active ? 'translate-x-1 text-crimson-bright' : 'opacity-40'
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {activeCategory && (
                <div className="lg:col-span-6">
                  <Link
                    to={
                      isAuthenticated
                        ? `/app/discover?category=${encodeURIComponent(activeCategory.slug)}`
                        : '/login'
                    }
                    className="group block relative aspect-[4/3] rounded-2xl overflow-hidden bg-surface-elevated border border-edge"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeCategory.id}
                        initial={{ opacity: 0.35, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.35 }}
                        transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                        className="absolute inset-0"
                      >
                        <SmartImage
                          src={activeCategory.image}
                          alt={activeCategory.name}
                          className="w-full h-full group-hover:scale-[1.03] transition-transform duration-700"
                        />
                      </motion.div>
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1D] via-[#1B1B1D]/35 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                          {activeCategory.name}
                        </h3>
                        <p className="mt-1 text-sm text-ink-secondary max-w-md">
                          {activeCategory.tagline}
                        </p>
                      </div>
                      <span className="w-10 h-10 rounded-full bg-crimson text-white flex items-center justify-center shrink-0">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* =========================================================
          5. HOW VYBE WORKS
      ========================================================== */}
      <section className="py-20 sm:py-24 bg-surface border-t border-edge">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            title="How VYBE Works"
            description="Three clear steps from discovering an event to stepping inside the venue."
          />

          <div className="gsap-steps-strip grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div
                key={step.step}
                className="gsap-step-item pt-6 border-t-2 border-crimson/70 space-y-3"
              >
                <span className="font-mono text-sm text-crimson-bright block">{step.step}</span>
                <h3 className="font-display text-2xl font-bold text-white">{step.title}</h3>
                <p className="text-sm text-ink-secondary leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          6. WHY CHOOSE VYBE
      ========================================================== */}
      <section className="py-20 sm:py-24 bg-charcoal border-t border-edge">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <RevealImage
                src="https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1400&q=85"
                alt="Live crowd celebrating at an outdoor music concert"
                className="aspect-[16/11] rounded-2xl border border-edge"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-[1.08]">
                  Why Choose VYBE
                </h2>
                <p className="text-base text-ink-secondary leading-relaxed">
                  Designed for audiences and organizers who value visual clarity, transparent
                  pricing, and organized digital ticketing.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    title: 'Curated, Distraction-Free Discovery',
                    body: 'Every event listing highlights clear venues, dates, and authentic photography without ad clutter.',
                  },
                  {
                    title: 'Transparent Tier & Fee Breakdowns',
                    body: 'Inspect seat availability and exact service fees before confirming any simulated reservation.',
                  },
                  {
                    title: 'Unified Member Workspace',
                    body: 'Manage saved events, booking history, and digital tickets in one dark-mode workspace.',
                  },
                ].map((reason) => (
                  <div
                    key={reason.title}
                    className="p-4 rounded-xl bg-surface-elevated border border-edge"
                  >
                    <h3 className="font-display text-base font-bold text-white">{reason.title}</h3>
                    <p className="mt-1 text-sm text-ink-secondary leading-relaxed">{reason.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          7. FINAL CALL TO ACTION & DISPATCH
      ========================================================== */}
      <section className="py-20 sm:py-24 bg-surface border-t border-edge">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.06]">
                Ready to experience what&apos;s next?
              </h2>
              <p className="text-base sm:text-lg text-ink-secondary max-w-xl leading-relaxed">
                Create a free member account to unlock full event filtering, tiered ticket
                selection, and your personal digital ticket vault.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <MagneticButton>
                  <Link
                    to={isAuthenticated ? '/app' : '/register'}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-crimson hover:bg-crimson-hover text-white font-semibold text-sm transition-colors"
                  >
                    <span>{isAuthenticated ? 'Open Dashboard' : 'Get Started Free'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </MagneticButton>
                <Link
                  to={isAuthenticated ? '/app/discover' : '/login'}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-crimson hover:bg-crimson/20 text-white font-semibold text-sm transition-colors"
                >
                  <span>{isAuthenticated ? 'Discover Events' : 'Login'}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-surface-elevated border border-edge p-6 sm:p-8 space-y-5">
              <h3 className="font-display text-2xl font-bold text-white">
                First Access Dispatch
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Receive weekly curated event lineups, early-bird ticket windows, and city highlights.
              </p>

              <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-3">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterError) setNewsletterError('');
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="w-full px-4 py-3.5 rounded-xl bg-charcoal border border-edge text-sm text-white placeholder:text-ink-muted focus:outline-none focus:border-crimson"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-crimson hover:bg-crimson-hover text-white text-sm font-semibold transition-colors"
                >
                  <span>Subscribe</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>

              {newsletterError && (
                <p role="alert" className="text-xs text-crimson-bright font-medium">
                  {newsletterError}
                </p>
              )}

              {newsletterSubscribed && (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm text-white font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 text-crimson-bright" />
                  <span>You&apos;re on the list! Watch for our next curated dispatch.</span>
                </motion.p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
