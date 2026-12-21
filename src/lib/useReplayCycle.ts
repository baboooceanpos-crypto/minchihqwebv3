import { useEffect, useState } from 'react';

/**
 * Increments a cycle counter on an interval while the content is in view,
 * so keyed children remount and their entrance animations replay.
 * Respects prefers-reduced-motion.
 */
export default function useReplayCycle(inView: boolean, ms: number) {
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setCycle((c) => c + 1), ms);
    return () => clearInterval(id);
  }, [inView, ms]);

  return cycle;
}
