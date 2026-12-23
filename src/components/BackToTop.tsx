import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowUp } from "lucide-react";
import BirdLogo from "./BirdLogo";

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Glides to the top while the bird flies up beside the page. Any scroll or key press stops it. */
export default function BackToTop() {
  const [flying, setFlying] = useState(0);
  const stop = useRef<() => void>();
  useEffect(() => () => stop.current?.(), []);

  const go = (event: MouseEvent) => {
    event.preventDefault();
    stop.current?.();
    const inner = document.querySelector<HTMLElement>(".site-scroll");
    const area = inner && inner.scrollTop > 0 ? inner : document.scrollingElement ?? document.documentElement;
    const from = area.scrollTop;
    const finish = () => document.getElementById("site-top")?.focus({ preventScroll: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      area.scrollTop = 0;
      finish();
      return;
    }
    const length = Math.min(2000, 900 + from * 0.16);
    const started = performance.now();
    let frame = 0;
    const events = ["wheel", "touchstart", "keydown"] as const;
    const end = () => {
      cancelAnimationFrame(frame);
      events.forEach(name => window.removeEventListener(name, end));
      stop.current = undefined;
      setFlying(0);
    };
    const step = (now: number) => {
      const t = Math.min(1, (now - started) / length);
      area.scrollTop = from * (1 - ease(t));
      if (t < 1) frame = requestAnimationFrame(step);
      else { end(); finish(); }
    };
    events.forEach(name => window.addEventListener(name, end, { passive: true }));
    stop.current = end;
    setFlying(length);
    frame = requestAnimationFrame(step);
  };

  return <>
    <a href="#site-top" onClick={go} className="footer-link">Back to top <ArrowUp size={15} /></a>
    {flying > 0 && <span aria-hidden="true" className="bird-up" style={{ animationDuration: `${flying}ms` }}><BirdLogo size={72} /></span>}
  </>;
}
