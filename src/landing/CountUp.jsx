import React, { useEffect, useRef, useState } from 'react';

export default function CountUp({ end, pad = 0, suffix = '', duration = 1400 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const reduceMotion = typeof window !== 'undefined'
    && window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    if (reduceMotion || end === 0) return undefined;

    let rafId = 0;
    let started = false;

    const run = () => {
      if (started) return;
      started = true;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(end * eased));
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === 'undefined') {
      run();
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.4 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [end, duration, reduceMotion]);

  const displayValue = reduceMotion || end === 0 ? end : value;
  const label = String(displayValue).padStart(pad, '0');

  return (
    <span ref={ref} className="countup">
      {label}
      {suffix ? <span className="unit">{suffix}</span> : null}
    </span>
  );
}
