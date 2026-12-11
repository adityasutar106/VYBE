import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, Twitter, Linkedin, Youtube, Mail, Phone, MapPin, X } from 'lucide-react';
import { BrandLogo } from '../UI/BrandLogo';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { DURATION_FAST, EASE_EDITORIAL } from '../../utils/motion';

export function PublicFooter() {
  const [legalModal, setLegalModal] = useState(null);
  const { isAuthenticated } = useAuth();
  const { categories } = useAppData();

  return (
    <footer className="bg-surface border-t border-edge pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo to="/" size="lg" showTagline />
            <p className="text-sm text-ink-secondary leading-relaxed max-w-sm">
              VYBE is a modern event discovery, booking, and digital ticketing platform crafted for
              music festivals, tech summits, cultural exhibitions, and unforgettable live moments.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="VYBE on Instagram"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-ink-secondary hover:text-white hover:border-crimson hover:bg-crimson transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="VYBE on X"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-ink-secondary hover:text-white hover:border-crimson hover:bg-crimson transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="VYBE on LinkedIn"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-ink-secondary hover:text-white hover:border-crimson hover:bg-crimson transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="VYBE on YouTube"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-ink-secondary hover:text-white hover:border-crimson hover:bg-crimson transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white">Platform</h3>
            <ul className="space-y-2.5 text-sm text-ink-secondary">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About VYBE
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact & Support
                </Link>
              </li>
              <li>
                <Link
                  to={isAuthenticated ? '/app/discover' : '/login'}
                  className="hover:text-white transition-colors"
                >
                  {isAuthenticated ? 'Discover Events' : 'Login'}
                </Link>
              </li>
              <li>
                <Link
                  to={isAuthenticated ? '/app' : '/register'}
                  className="hover:text-white transition-colors"
                >
                  {isAuthenticated ? 'Member Dashboard' : 'Register'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white">
              Event Categories
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-ink-secondary">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={isAuthenticated ? `/app/discover?category=${encodeURIComponent(cat.slug)}` : '/login'}
                    className="hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white">
              Customer Support
            </h3>
            <ul className="space-y-3 text-sm text-ink-secondary">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-crimson-bright shrink-0 mt-0.5" />
                <a href="mailto:concierge@vybe.events" className="hover:text-white transition-colors">
                  concierge@vybe.events
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-crimson-bright shrink-0 mt-0.5" />
                <span>+91 22 4890 7720 (Mon–Sat, 9 AM – 8 PM)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-crimson-bright shrink-0 mt-0.5" />
                <span>Bandra Kurla Complex, Mumbai 400051, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <p>© {new Date().getFullYear()} VYBE Experiences Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-white transition-colors"
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {legalModal && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION_FAST, ease: EASE_EDITORIAL }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: DURATION_FAST, ease: EASE_EDITORIAL }}
              className="bg-plum-card border border-white/15 rounded-2xl max-w-lg w-full p-6 sm:p-8 relative"
            >
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal dialog"
                className="vybe-btn-interactive absolute top-5 right-5 p-1.5 rounded-lg text-ink-secondary hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-crimson-bright">
                VYBE Legal Notice
              </span>
              <h3 className="font-display text-2xl font-bold text-white mt-2">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <div className="mt-4 space-y-3 text-sm text-ink-secondary leading-relaxed">
                {legalModal === 'privacy' ? (
                  <>
                    <p>
                      VYBE stores demonstration profile, saved event, and mock booking records solely
                      inside your browser’s local storage to power the frontend experience.
                    </p>
                    <p>
                      No personal payment credentials are collected or transmitted to external servers
                      in this preview release.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      Event listings, ticket tier allocations, and digital ticket cards displayed on
                      VYBE represent a structured frontend prototype designed for future relational
                      database integration.
                    </p>
                    <p>
                      Simulated booking confirmations and decorative QR visual placeholders are for
                      demonstration only and do not constitute valid venue entry passes.
                    </p>
                  </>
                )}
              </div>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="vybe-btn-interactive px-5 py-2 rounded-full bg-crimson text-white text-sm font-semibold hover:bg-crimson-hover"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
