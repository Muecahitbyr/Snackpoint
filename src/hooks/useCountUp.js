import { useEffect, useState } from 'react';
import { useReveal } from './useReveal';
import { prefersReducedMotion } from './motion';
import { IS_PRERENDER } from '../site/env';

export function useCountUp(target, { decimals = 0, duration = 1400 } = {}) {
  const { ref, visible } = useReveal({ threshold: 0.5 });
  const [value, setValue] = useState(IS_PRERENDER ? target : 0);

  useEffect(() => {
    if (!visible) return;
    if (prefersReducedMotion()) {
      setValue(target);
      return;
    }
    const start = performance.now();

    function frame(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) requestAnimationFrame(frame);
      else setValue(target);
    }
    requestAnimationFrame(frame);
  }, [visible, target, duration]);

  // German number format everywhere (4,9 not 4.9), like the rest of the site.
  const formatted = decimals > 0
    ? value.toLocaleString('de-DE', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    : Math.floor(value).toLocaleString('de-DE');

  return { ref, formatted };
}
