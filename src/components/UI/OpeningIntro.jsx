import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const INTRO_SESSION_KEY = 'vybe_intro_shown_v2';

/**
 * Short opening curtain experience shown once per browsing session on `/`.
 * Includes a visible Skip Intro control and automatically disables for reduced motion.
 */
export function OpeningIntro({ onComplete, onExitStart }) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem(INTRO_SESSION_KEY);
  });
  const exitNotifiedRef = useRef(false);

  const notifyExitStart = () => {
    if (!exitNotifiedRef.current) {
      exitNotifiedRef.current = true;
      onExitStart?.();
    }
  };

  useEffect(() => {
    if (!visible || prefersReduced) {
      if (visible) {
        sessionStorage.setItem(INTRO_SESSION_KEY, '1');
        setVisible(false);
      }
      notifyExitStart();
      onComplete?.();
      return;
    }

    const timer = setTimeout(() => {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
      notifyExitStart();
      setVisible(false);
    }, 1150);

    return () => clearTimeout(timer);
  }, [visible, prefersReduced, onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    notifyExitStart();
    setVisible(false);
    onComplete?.();
  };

  return (
    <AnimatePresence onExitComplete={() => onComplete?.()}>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="VYBE opening sequence"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.52, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 bg-[#141416] flex flex-col items-center justify-center px-6 select-none"
        >
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3.5"
            >
              <div className="w-11 h-11 rounded-xl bg-crimson text-white flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                >
                  <path d="M4 6l8 13L20 6" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="6" r="1.75" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
                VYBE<span className="text-crimson-bright">.</span>
              </span>
            </motion.div>

            <div className="overflow-hidden mt-4">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.42, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="text-xs sm:text-sm font-mono uppercase tracking-[0.26em] text-ink-secondary"
              >
                Discover · Experience · Remember
              </motion.p>
            </div>

            <div className="w-40 h-[2px] bg-white/10 mt-8 overflow-hidden rounded-full">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '0% 50%' }}
                className="h-full bg-crimson"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="vybe-btn-interactive fixed bottom-8 right-6 sm:bottom-10 sm:right-10 px-4 py-2 rounded-full border border-white/20 bg-burgundy/60 hover:bg-crimson text-xs font-mono uppercase tracking-wider text-white"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
