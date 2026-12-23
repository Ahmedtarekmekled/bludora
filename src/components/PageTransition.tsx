import { useEffect, useRef, useState } from "react";
import { useLocation, type Location } from "react-router-dom";
import BirdLogo from "./BirdLogo";

type Phase = "idle" | "cover" | "reveal";
const COVER = 520;
const HOLD = 260;
const REVEAL = 620;

/** Keeps the old page on screen until the curtain has closed, then swaps to the new one. */
export function usePageTransition(): { shown: Location; phase: Phase } {
  const location = useLocation();
  const [shown, setShown] = useState(location);
  const [phase, setPhase] = useState<Phase>("idle");
  const current = useRef(location.pathname);

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (location.pathname === current.current || calm) {
      current.current = location.pathname;
      setShown(location);
      setPhase("idle");
      return;
    }
    setPhase("cover");
    const swap = window.setTimeout(() => {
      current.current = location.pathname;
      setShown(location);
    }, COVER + 40);
    const open = window.setTimeout(() => setPhase("reveal"), COVER + HOLD);
    const done = window.setTimeout(() => setPhase("idle"), COVER + HOLD + REVEAL);
    return () => [swap, open, done].forEach(window.clearTimeout);
  }, [location]);

  return { shown, phase };
}

/** A sheet of night rises behind a line of light. The bird waits in the middle. */
export default function PageTransition({ phase }: { phase: Phase }) {
  return (
    <div aria-hidden="true" className="curtain" data-phase={phase}>
      {phase !== "idle" && <div className="curtain-bird"><BirdLogo size={104} /><span /></div>}
    </div>
  );
}
