export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export const DURATION_FAST = 0.22;
export const DURATION_BASE = 0.4;
export const DURATION_REVEAL = 0.5;
export const DURATION_MEDIA = 0.58;

export const VIEWPORT_ONCE = { once: true, amount: 0.16 };

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION_REVEAL,
      delay,
      ease: EASE_EDITORIAL,
    },
  }),
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const cardItemVariant = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.44,
      ease: EASE_EDITORIAL,
    },
  },
};

export const pageTransition = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: EASE_EDITORIAL },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: DURATION_FAST, ease: EASE_EDITORIAL },
  },
};
