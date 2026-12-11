import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, ShieldCheck, Sparkles, Layers } from 'lucide-react';
import { RevealImage } from '../../components/UI/RevealImage';
import { SectionHeader } from '../../components/UI/SectionHeader';
import { useAuth } from '../../context/AuthContext';
import {
  DURATION_BASE,
  EASE_EDITORIAL,
  VIEWPORT_ONCE,
  cardItemVariant,
  staggerContainer,
} from '../../utils/motion';

export function AboutPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="pt-28 pb-20 bg-charcoal text-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION_BASE, ease: EASE_EDITORIAL }}
          className="max-w-3xl"
        >
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.04]">
            Crafted for the moments people talk about for years.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-ink-secondary leading-relaxed">
            VYBE was born from a simple frustration: discovering unforgettable live music, design
            symposiums, and cultural festivals shouldn’t feel like navigating noisy classifieds.
            We built a platform where editorial storytelling meets effortless booking.
          </p>
        </motion.div>

        <RevealImage
          src="https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1800&q=85"
          alt="Crowd celebrating together at a live music festival"
          eager
          delay={0.08}
          motionStyle="cinematic"
          className="mt-12 aspect-[21/9] rounded-3xl border border-white/10 relative"
        />
      </section>

      <section className="py-20 bg-charcoal-deep border-y border-white/10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          <motion.div
            variants={cardItemVariant}
            className="vybe-card-interactive bg-plum-card border border-white/10 hover:border-crimson/50 rounded-2xl p-8"
          >
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-crimson-bright">01 · Our Story</span>
            <h2 className="font-display text-2xl font-bold text-white mt-3">
              From fragmented tabs to one luminous hub.
            </h2>
            <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
              Started in Mumbai as an event-tech architecture initiative, VYBE reimagines how
              attendees discover events, evaluate ticket tiers, and keep digital tickets organized in
              a clean personal vault.
            </p>
          </motion.div>

          <motion.div
            variants={cardItemVariant}
            className="vybe-card-interactive bg-plum-card border border-white/10 hover:border-crimson/50 rounded-2xl p-8"
          >
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-crimson-bright">02 · Our Mission</span>
            <h2 className="font-display text-2xl font-bold text-white mt-3">
              Make extraordinary live culture effortless to find.
            </h2>
            <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
              Whether it’s a 45-seat motion design workshop or a 20,000-person electronic festival,
              every creator deserves world-class presentation and every guest deserves clarity.
            </p>
          </motion.div>

          <motion.div
            variants={cardItemVariant}
            className="vybe-card-interactive bg-plum-card border border-white/10 hover:border-crimson/50 rounded-2xl p-8"
          >
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-crimson-bright">03 · Our Vision</span>
            <h2 className="font-display text-2xl font-bold text-white mt-3">
              The cultural operating system for live experiences.
            </h2>
            <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
              Connecting venues, verified organizers, sponsors, vendors, and attendees through a
              resilient, API-ready platform designed for scale.
            </p>
          </motion.div>
        </motion.div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Editorial rigor meets functional depth."
          description="Every screen is designed around how real attendees browse, compare, and attend."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {[
            {
              icon: Compass,
              title: 'Curated Signal Over Noise',
              body: 'Every event listing highlights clear venues, dates, highlights, and real organizer credentials.',
            },
            {
              icon: Sparkles,
              title: 'Two-Layer Experience',
              body: 'Visitors can explore our story and previews openly, while members access the complete private discovery & booking workspace.',
            },
            {
              icon: Layers,
              title: 'Relational Data Ready',
              body: 'Engineered cleanly with service contracts mirroring Event Categories, Venues, Bookings, Tickets, and Customer Profiles.',
            },
            {
              icon: ShieldCheck,
              title: 'Transparent Mock Checkout',
              body: 'Dynamic price calculation with clear fee breakdowns and instant booking history tracking.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={cardItemVariant}
                className="group vybe-card-interactive bg-plum-card border border-white/10 hover:border-crimson/60 rounded-2xl p-7 flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-burgundy border border-crimson/50 text-white flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-crimson group-hover:scale-105">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-ink-secondary leading-relaxed">{item.body}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: DURATION_BASE, ease: EASE_EDITORIAL }}
          className="mt-16 bg-plum border border-white/15 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Experience VYBE for yourself.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-ink-secondary">
              Sign in or create an account to explore all 14 curated events inside the private platform.
            </p>
          </div>
          <Link
            to={isAuthenticated ? '/app' : '/register'}
            className="group vybe-btn-interactive inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-crimson text-white font-semibold text-sm hover:bg-crimson-hover shrink-0"
          >
            <span>{isAuthenticated ? 'Open Dashboard' : 'Join VYBE Now'}</span>
            <ArrowUpRight className="w-4 h-4 vybe-arrow-tr" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
