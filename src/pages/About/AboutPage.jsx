import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, ShieldCheck, Sparkles, Layers } from 'lucide-react';
import { SmartImage } from '../../components/UI/SmartImage';
import { SectionHeader } from '../../components/UI/SectionHeader';
import { useAuth } from '../../context/AuthContext';
import { EASE_EDITORIAL } from '../../utils/motion';

export function AboutPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="pt-28 pb-20 bg-charcoal text-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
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

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: EASE_EDITORIAL }}
          className="mt-12 aspect-[21/9] rounded-3xl overflow-hidden border border-white/10 relative"
        >
          <SmartImage
            src="https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1800&q=85"
            alt="Crowd celebrating together at a live music festival"
            eager
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1D] via-transparent to-transparent" />
        </motion.div>
      </section>

      <section className="py-20 bg-charcoal-deep border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-plum-card border border-white/10 rounded-2xl p-8">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-crimson-bright">01 · Our Story</span>
            <h2 className="font-display text-2xl font-bold text-white mt-3">
              From fragmented tabs to one luminous hub.
            </h2>
            <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
              Started in Mumbai as an event-tech architecture initiative, VYBE reimagines how
              attendees discover events, evaluate ticket tiers, and keep digital tickets organized in
              a clean personal vault.
            </p>
          </div>

          <div className="bg-plum-card border border-white/10 rounded-2xl p-8">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-crimson-bright">02 · Our Mission</span>
            <h2 className="font-display text-2xl font-bold text-white mt-3">
              Make extraordinary live culture effortless to find.
            </h2>
            <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
              Whether it’s a 45-seat motion design workshop or a 20,000-person electronic festival,
              every creator deserves world-class presentation and every guest deserves clarity.
            </p>
          </div>

          <div className="bg-plum-card border border-white/10 rounded-2xl p-8">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-crimson-bright">03 · Our Vision</span>
            <h2 className="font-display text-2xl font-bold text-white mt-3">
              The cultural operating system for live experiences.
            </h2>
            <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
              Connecting venues, verified organizers, sponsors, vendors, and attendees through a
              resilient, API-ready platform designed for scale.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Editorial rigor meets functional depth."
          description="Every screen is designed around how real attendees browse, compare, and attend."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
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
              <div key={item.title} className="bg-plum-card border border-white/10 rounded-2xl p-7 flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-burgundy border border-crimson/50 text-white flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-ink-secondary leading-relaxed">{item.body}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-plum border border-white/15 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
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
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-crimson text-white font-semibold text-sm hover:bg-crimson-hover transition-colors shrink-0"
          >
            <span>{isAuthenticated ? 'Open Dashboard' : 'Join VYBE Now'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
