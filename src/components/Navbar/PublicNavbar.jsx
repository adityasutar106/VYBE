import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from '../UI/BrandLogo';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useAuth } from '../../context/AuthContext';

export function PublicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollY = useScrollPosition();
  const scrolled = scrollY > 24;
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleEventsClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    if (isAuthenticated) {
      navigate('/app/discover');
      return;
    }
    if (location.pathname !== '/') {
      navigate('/#events-preview');
      setTimeout(() => {
        document.getElementById('events-preview')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById('events-preview')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium px-3 py-1.5 rounded-full transition-colors duration-200 whitespace-nowrap ${
      isActive
        ? 'text-white bg-crimson'
        : 'text-white/85 hover:text-white hover:bg-white/10'
    }`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 bg-[#171315]/95 backdrop-blur-md border-b border-crimson/55 ${
        scrolled ? 'py-3' : 'py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <BrandLogo to="/" />

        <nav aria-label="Public Navigation" className="hidden md:flex items-center gap-4 lg:gap-6">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <a
            href={isAuthenticated ? '/app/discover' : '/#events-preview'}
            onClick={handleEventsClick}
            className="text-sm font-medium px-3 py-1.5 rounded-full text-white/85 hover:text-white hover:bg-white/10 transition-colors duration-200 whitespace-nowrap"
          >
            Events
          </a>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          {isAuthenticated ? (
            <Link
              to="/app"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-crimson text-white text-sm font-semibold hover:bg-crimson-hover transition-colors duration-200"
            >
              <span>Open Platform</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-full text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-crimson text-white text-sm font-semibold hover:bg-crimson-hover transition-colors duration-200"
              >
                <span>Register</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden p-2 rounded-lg border border-edge text-white hover:bg-white/10 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-[#171315] border-t border-edge"
          >
            <div className="px-4 py-5 flex flex-col gap-3">
              <NavLink to="/" end className="text-base font-medium text-white py-1.5">
                Home
              </NavLink>
              <a
                href={isAuthenticated ? '/app/discover' : '/#events-preview'}
                onClick={handleEventsClick}
                className="text-base font-medium text-white py-1.5"
              >
                Events
              </a>
              <NavLink to="/about" className="text-base font-medium text-white py-1.5">
                About
              </NavLink>
              <NavLink to="/contact" className="text-base font-medium text-white py-1.5">
                Contact
              </NavLink>
              <div className="pt-3 border-t border-edge flex flex-col gap-2.5">
                {isAuthenticated ? (
                  <Link
                    to="/app"
                    className="w-full text-center py-3 rounded-full bg-crimson text-white font-semibold text-sm"
                  >
                    Open Platform
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="w-full text-center py-3 rounded-full border border-edge text-white font-medium text-sm"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="w-full text-center py-3 rounded-full bg-crimson text-white font-semibold text-sm"
                    >
                      Register
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
