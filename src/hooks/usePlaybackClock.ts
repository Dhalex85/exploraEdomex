import { useEffect, useRef } from "react";

/** Pausing (including a background tab) preserves the current frame's remaining time. */
export function usePlaybackClock(cycle: number, duration: number, running: boolean, advance: () => void) {
  const elapsed = useRef(0);
  const previousCycle = useRef(cycle);
  useEffect(() => {
    if (previousCycle.current !== cycle) {
      previousCycle.current = cycle;
      elapsed.current = 0;
    }
    if (!running) return;
    const started = performance.now();
    const timer = window.setTimeout(advance, Math.max(0, duration - elapsed.current));
    return () => {
      window.clearTimeout(timer);
      elapsed.current = Math.min(duration, elapsed.current + performance.now() - started);
    };
  }, [cycle, duration, running, advance]);
}
