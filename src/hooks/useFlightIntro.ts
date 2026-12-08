import { useCallback, useEffect, useState } from "react";

let seenThisVisit = false;
type FlightPhase = "waiting" | "flying" | "done";

export function useFlightIntro(ready: boolean, reduced: boolean, hidden: boolean) {
  const [phase, setPhase] = useState<FlightPhase>(() => seenThisVisit || reduced ? "done" : "waiting");
  const finish = useCallback(() => {
    seenThisVisit = true;
    setPhase("done");
  }, []);

  useEffect(() => {
    if (reduced || hidden) finish();
  }, [reduced, hidden, finish]);

  useEffect(() => {
    if (phase === "done") return;
    if (phase === "waiting" && ready) { setPhase("flying"); return; }
    // Escape hatch for a failed image request or a suppressed animationend event.
    const timer = window.setTimeout(finish, phase === "waiting" ? 4000 : 3000);
    return () => window.clearTimeout(timer);
  }, [phase, ready, finish]);

  return { phase, finish, active: phase !== "done" };
}
