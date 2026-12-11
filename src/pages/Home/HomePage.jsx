import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Send,
  Ticket,
} from 'lucide-react';
import { SmartImage } from '../../components/UI/SmartImage';
import { RevealImage } from '../../components/UI/RevealImage';
import { MagneticButton } from '../../components/UI/MagneticButton';
import { OpeningIntro } from '../../components/UI/OpeningIntro';
import { HeroTicket3D } from '../../components/UI/HeroTicket3D';
import { VybeSoundwave } from '../../components/UI/VybeSoundwave';
import { SectionHeader } from '../../components/UI/SectionHeader';
import { AnimatedCounter } from '../../components/UI/AnimatedCounter';
import { EventCard } from '../../components/EventCard/EventCard';
import { ApiErrorState } from '../../components/UI/ApiErrorState';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import {
  DURATION_BASE,
  DURATION_MEDIA,
  DURATION_REVEAL,
  EASE_EDITORIAL,
  VIEWPORT_ONCE,
  cardItemVariant,
  staggerContainer,
} from '../../utils/motion';

gsap.registerPlugin(ScrollTrigger);

const HERO_WORDS_TOP = ['WHERE', 'MOMENTS'];
const HERO_WORDS_BOTTOM = [
  { text: 'BECOME', serif: false },
  { text: 'MEMORIES.', serif: true },
];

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
  const prefersReduced = useReducedMotion();
  const pageRef = useRef(null);
  const eventsCarouselRef = useRef(null);

  const scrollEvents = (direction) => {
    const carousel = eventsCarouselRef.current;
    if (!carousel) return;
    const card = carousel.querySelector('[data-event-slide]');
    carousel.scrollBy({
      left: direction * ((card?.getBoundingClientRect().width || 320) + 20),
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const [heroReady, setHeroReady] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    return Boolean(sessionStorage.getItem('vybe_intro_shown_v2'));
  });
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
        y: 16,
        opacity: 0,
        duration: 0.46,
        stagger: 0.09,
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
      <OpeningIntro
        onExitStart={() => setHeroReady(true)}
        onComplete={() => setHeroReady(true)}
      />

      {/* =========================================================
          1. HERO SECTION
      ========================================================== */}
      <section className="gsap-hero-section relative min-h-[88vh] flex items-center pt-28 pb-20 sm:pt-32 sm:pb-24 overflow-hidden">
        <motion.div
          initial={prefersReduced ? false : { scale: 1.07, opacity: 0.86 }}
          animate={heroReady ? { scale: 1, opacity: 1 } : { scale: 1.07, opacity: 0.86 }}
          transition={{ duration: DURATION_MEDIA, ease: EASE_EDITORIAL }}
          className="gsap-hero-bg absolute inset-0 will-change-transform"
        >
          <SmartImage
            src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=2000&q=85"
            alt="Electric live concert stage with dramatic crowd lighting"
            eager
            className="w-full h-full grayscale-[35%] brightness-90 contrast-105 vybe-image-cinematic"
          />
          <div className="absolute inset-0 bg-[#1B1B1D]/48" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1B1B1D]/70 via-[#1B1B1D]/45 to-[#1B1B1D]" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <h1 className="font-display text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.04]">
              <span className="flex flex-wrap justify-center lg:justify-start gap-x-[0.26em]">
                {HERO_WORDS_TOP.map((word, idx) => (
                  <span key={word} className="inline-block overflow-hidden py-0.5">
                    <motion.span
                      initial={prefersReduced ? false : { y: '108%', opacity: 0 }}
                      animate={heroReady ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                      transition={{
                        duration: 0.44,
                        delay: 0.04 + idx * 0.06,
                        ease: EASE_EDITORIAL,
                      }}
                      className="inline-block will-change-transform"
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </span>

              <span className="flex flex-wrap justify-center lg:justify-start gap-x-[0.26em]">
                {HERO_WORDS_BOTTOM.map((word, idx) => (
                  <span key={word.text} className="inline-block overflow-hidden py-0.5">
                    <motion.span
                      initial={prefersReduced ? false : { y: '108%', opacity: 0 }}
                      animate={heroReady ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                      transition={{
                        duration: 0.46,
                        delay: 0.16 + idx * 0.06,
                        ease: EASE_EDITORIAL,
                      }}
                      className={`inline-block will-change-transform ${
                        word.serif ? 'font-serif italic font-normal text-white tracking-normal' : ''
                      }`}
                    >
                      {word.text}
                    </motion.span>
                  </span>
                ))}
              </span>
            </h1>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.45, delay: 0.24, ease: EASE_EDITORIAL }}
              className="mt-6 flex flex-col items-center lg:items-start gap-4"
            >
              <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-ink-secondary">
                <VybeSoundwave size="md" />
                <span>Curated Live Sound &amp; Stages</span>
              </div>
              <p className="text-base sm:text-xl text-ink-secondary max-w-xl leading-relaxed">
                Discover extraordinary live concerts, electronic festivals, tech summits, and cultural
                experiences—and secure your tickets in seconds with VYBE.
              </p>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.45, delay: 0.32, ease: EASE_EDITORIAL }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <MagneticButton>
                <a
                  href="#events-preview"
                  className="group vybe-btn-interactive inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-crimson hover:bg-crimson-hover text-white font-semibold text-sm sm:text-base"
                >
                  <Ticket className="w-4 h-4 transition-transform duration-200 group-hover:-rotate-6" />
                  <span>Explore Tickets &amp; Events</span>
                </a>
              </MagneticButton>

              <MagneticButton strength={0.14}>
                <Link
                  to={isAuthenticated ? '/app' : '/register'}
                  className="group vybe-btn-interactive inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/25 text-white font-semibold text-sm sm:text-base"
                >
                  <span>{isAuthenticated ? 'Enter Platform' : 'Create Account'}</span>
                  <ArrowUpRight className="w-4 h-4 text-white vybe-arrow-tr" />
                </Link>
              </MagneticButton>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <HeroTicket3D
              ready={heroReady}
              featuredEvent={events[0] || null}
              onExplore={() => {
                document.getElementById('events-preview')?.scrollIntoView({ behavior: 'smooth' });
              }}
            />
          </div>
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
              <div className="flex items-center gap-3">
              <Link
                to={isAuthenticated ? '/app/discover' : '/login'}
                className="group vybe-btn-interactive inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-crimson text-sm font-semibold text-white hover:bg-crimson"
              >
                <span>
                  {isAuthenticated
                    ? `All ${events.length} Events`
                    : 'Sign in for full discovery'}
                </span>
                <ArrowUpRight className="w-4 h-4 vybe-arrow-tr" />
              </Link>
              <div className="hidden sm:flex items-center gap-2">
                <button type="button" onClick={() => scrollEvents(-1)} aria-label="Scroll upcoming events left" className="vybe-btn-interactive w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-crimson hover:bg-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => scrollEvents(1)} aria-label="Scroll upcoming events right" className="vybe-btn-interactive w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-crimson hover:bg-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              </div>
            }
          />

          {eventsError ? (
            <ApiErrorState
              title="Unable to load upcoming events"
              message={eventsError}
              onRetry={retryLoadEvents}
            />
          ) : eventsLoading ? (
            <div className="flex gap-5 overflow-hidden" aria-hidden="true">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="h-[390px] w-[min(88vw,340px)] shrink-0 rounded-2xl bg-surface-elevated animate-pulse" />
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
            <div
              ref={eventsCarouselRef}
              className="vybe-carousel flex gap-5 overflow-x-auto overflow-y-hidden pb-4 snap-x snap-mandatory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson rounded-2xl"
              role="region"
              aria-label="Upcoming events"
              tabIndex={0}
            >
              {previewEvents.map((event, idx) => (
                <div data-event-slide key={event.id} className="w-[min(88vw,340px)] sm:w-[320px] lg:w-[340px] shrink-0 snap-start">
                <EventCard
                  event={event}
                  mode={isAuthenticated ? 'app' : 'preview'}
                  index={idx}
                />
                </div>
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
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: DURATION_REVEAL, ease: EASE_EDITORIAL }}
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

              <motion.dl
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="divide-y divide-edge border-y border-edge"
              >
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
                  <motion.div
                    key={item.title}
                    variants={cardItemVariant}
                    className="vybe-feature-row group py-4 pl-3 pr-2 -mx-2 rounded-lg grid grid-cols-1 sm:grid-cols-12 gap-2 hover:bg-burgundy/10"
                  >
                    <dt className="sm:col-span-5 font-display text-sm font-semibold text-white transition-transform duration-300 group-hover:translate-x-1">
                      {item.title}
                    </dt>
                    <dd className="sm:col-span-7 text-sm text-ink-secondary leading-relaxed">
                      {item.desc}
                    </dd>
                  </motion.div>
                ))}
              </motion.dl>
            </motion.div>

            <div className="lg:col-span-6 space-y-5">
              <RevealImage
                src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85"
                alt="Audience immersed in live concert lighting"
                motionStyle="cinematic"
                className="aspect-[16/10] rounded-2xl border border-edge"
              />
              <div className="grid grid-cols-2 gap-5">
                <RevealImage
                  src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80"
                  alt="Speaker addressing packed conference hall"
                  delay={0.06}
                  motionStyle="detail-left"
                  className="aspect-[4/3] rounded-2xl border border-edge"
                />
                <RevealImage
                  src="https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=900&q=80"
                  alt="Contemporary art exhibition gallery"
                  delay={0.12}
                  motionStyle="detail-right"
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
              <LayoutGroup id="home-categories">
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="lg:col-span-6 divide-y divide-edge border-y border-edge"
                >
                  {categories.map((cat, idx) => {
                    const active = idx === activeCategoryIdx;
                    return (
                      <motion.button
                        key={cat.id}
                        variants={cardItemVariant}
                        type="button"
                        onMouseEnter={() => setActiveCategoryIdx(idx)}
                        onFocus={() => setActiveCategoryIdx(idx)}
                        onClick={() => setActiveCategoryIdx(idx)}
                        className={`relative w-full py-4 px-3.5 flex items-center justify-between gap-4 text-left transition-[color,background-color,transform] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson ${
                          active
                            ? 'text-white'
                            : 'text-ink-secondary hover:text-white hover:bg-white/[0.025]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="home-category-active"
                            transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                            className="absolute inset-0 bg-burgundy/55 border-l-4 border-crimson pointer-events-none"
                          />
                        )}
                        <div className="relative z-10 flex items-baseline gap-4 min-w-0">
                          <span className="font-mono text-xs text-crimson-bright shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="font-display text-lg sm:text-xl font-bold truncate">
                            {cat.name}
                          </span>
                        </div>
                        <div className="relative z-10 flex items-center gap-3 shrink-0">
                          <span className="text-xs font-mono text-ink-muted hidden sm:inline">
                            <AnimatedCounter target={cat.eventCount} duration={540} /> events
                          </span>
                          <ArrowRight
                            className={`w-4 h-4 transition-transform duration-200 ${
                              active ? 'translate-x-1 text-crimson-bright' : 'opacity-40'
                            }`}
                          />
                        </div>
                      </motion.button>
                    );
                  })}
                </motion.div>
              </LayoutGroup>

              {activeCategory && (
                <div className="lg:col-span-6">
                  <Link
                    to={
                      isAuthenticated
                        ? `/app/discover?category=${encodeURIComponent(activeCategory.slug)}`
                        : '/login'
                    }
                    className="group block relative aspect-[4/3] rounded-2xl overflow-hidden bg-surface-elevated border border-edge hover:border-crimson/70 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeCategory.id}
                        initial={{ opacity: 0.4, scale: 1.03 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.35 }}
                        transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                        className="absolute inset-0"
                      >
                        <SmartImage
                          src={activeCategory.image}
                          alt={activeCategory.name}
                          className="w-full h-full group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                        />
                      </motion.div>
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1D] via-[#1B1B1D]/35 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                          {activeCategory.name}
                        </h3>
                        <p className="mt-1 text-sm text-ink-secondary max-w-md transition-colors duration-200 group-hover:text-white/90">
                          {activeCategory.tagline}
                        </p>
                      </div>
                      <span className="w-10 h-10 rounded-full bg-crimson group-hover:bg-crimson-hover text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                        <ArrowUpRight className="w-4 h-4 vybe-arrow-tr" />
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
                className="gsap-step-item vybe-card-interactive group p-6 sm:p-7 rounded-2xl border border-edge border-t-2 border-t-crimson/70 bg-charcoal/45 space-y-3"
              >
                <span className="font-mono text-sm text-crimson-bright block transition-transform duration-300 group-hover:translate-x-1">{step.step}</span>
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
                motionStyle="cinematic"
                className="aspect-[16/11] rounded-2xl border border-edge"
              />
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="lg:col-span-6 space-y-6"
            >
              <motion.div variants={cardItemVariant} className="space-y-3">
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-[1.08]">
                  Why Choose VYBE
                </h2>
                <p className="text-base text-ink-secondary leading-relaxed">
                  Designed for audiences and organizers who value visual clarity, transparent
                  pricing, and organized digital ticketing.
                </p>
              </motion.div>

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
                  <motion.div
                    key={reason.title}
                    variants={cardItemVariant}
                    className="vybe-card-interactive group p-4 rounded-xl bg-surface-elevated border border-edge hover:border-crimson/55"
                  >
                    <h3 className="font-display text-base font-bold text-white transition-transform duration-300 group-hover:translate-x-0.5">{reason.title}</h3>
                    <p className="mt-1 text-sm text-ink-secondary leading-relaxed">{reason.body}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          7. FINAL CALL TO ACTION & DISPATCH
      ========================================================== */}
      <section className="py-20 sm:py-24 bg-surface border-t border-edge">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: DURATION_BASE, ease: EASE_EDITORIAL }}
              className="lg:col-span-7 space-y-6"
            >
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
                    className="group vybe-btn-interactive inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-crimson hover:bg-crimson-hover text-white font-semibold text-sm"
                  >
                    <span>{isAuthenticated ? 'Open Dashboard' : 'Get Started Free'}</span>
                    <ArrowUpRight className="w-4 h-4 vybe-arrow-tr" />
                  </Link>
                </MagneticButton>
                <Link
                  to={isAuthenticated ? '/app/discover' : '/login'}
                  className="vybe-btn-interactive inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-crimson hover:bg-crimson/20 text-white font-semibold text-sm"
                >
                  <span>{isAuthenticated ? 'Discover Events' : 'Login'}</span>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: DURATION_BASE, delay: 0.08, ease: EASE_EDITORIAL }}
              className="lg:col-span-5 rounded-2xl bg-surface-elevated border border-edge p-6 sm:p-8 space-y-5"
            >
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
                  className="w-full px-4 py-3.5 rounded-xl bg-charcoal border border-edge text-sm text-white placeholder:text-ink-muted focus:outline-none focus:border-crimson transition-colors duration-200"
                />
                <button
                  type="submit"
                  className="group vybe-btn-interactive w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-crimson hover:bg-crimson-hover text-white text-sm font-semibold"
                >
                  <span>Subscribe</span>
                  <Send className="w-4 h-4 vybe-arrow-r" />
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
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
