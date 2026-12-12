import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";

const poster = "/brand/icon-192.png";

export default function BirdLogo({ size = 44 }: { size?: number }) {
  const slot = useRef<HTMLSpanElement>(null);
  const motionAllowed = useMediaQuery("(prefers-reduced-motion: no-preference)");
  const [playable, setPlayable] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!motionAllowed || !slot.current) return;
    const ua = navigator.userAgent;
    const appleMobile = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const safari = /Safari/.test(ua) && !/Chrome|Chromium|Android|Edg\//.test(ua);
    if (appleMobile || safari || !document.createElement("video").canPlayType('video/webm; codecs="vp09.00.10.08"')) return;
    setPlayable(true);
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); });
    observer.observe(slot.current);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, [motionAllowed]);

  return (
    <span ref={slot} aria-hidden="true" className="inline-flex shrink-0" style={{ width: size, height: size }}>
      {motionAllowed && playable && visible
        ? <video src="/brand/bird.webm" autoPlay loop muted playsInline poster={poster} width={size} height={size}
            className="h-full w-full object-contain" onError={() => setPlayable(false)} />
        : <img src={poster} width={size} height={size} alt="" className="h-full w-full object-contain" />}
    </span>
  );
}
