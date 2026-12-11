import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

export function AnimatedCounter({ target, suffix = '', prefix = '', duration = 560 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();
  const numericTarget = Number(target) || 0;
  const [count, setCount] = useState(prefersReduced ? numericTarget : 0);
  const currentRef = useRef(prefersReduced ? numericTarget : 0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReduced) {
      currentRef.current = numericTarget;
      setCount(numericTarget);
      return;
    }

    const fromValue = currentRef.current === numericTarget ? 0 : currentRef.current;
    const delta = numericTarget - fromValue;
    const startTime = performance.now();
    let rafId;

    function frame(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextVal = Math.round(fromValue + eased * delta);
      currentRef.current = nextVal;
      setCount(nextVal);
      if (progress < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        currentRef.current = numericTarget;
      }
    }

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, numericTarget, duration, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}
