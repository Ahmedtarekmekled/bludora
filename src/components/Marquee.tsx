import { lazy, Suspense, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useMediaQuery } from "../hooks/useMediaQuery";

const LogoLoop = lazy(() => import("./reactbits/LogoLoop"));
const technologies = ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS", "Telegram", "WhatsApp"];
const logos = technologies.map(name => ({
  node: <span className="whitespace-nowrap text-xl font-semibold tracking-[-0.045em]">{name}</span>,
}));

export default function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "160px" });
  const motionAllowed = useMediaQuery("(prefers-reduced-motion: no-preference)");
  const [paused, setPaused] = useState(false);
  const still = (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-base font-semibold tracking-tight">
      {technologies.map(name => <li key={name}>{name}</li>)}
    </ul>
  );
  return (
    <section aria-label="Tools we use" ref={ref} className="border-y border-line bg-panel">
      <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-4 py-5 sm:flex-nowrap lg:gap-x-10">
        <p data-enter className="eyebrow shrink-0 sm:border-r sm:border-line sm:py-3 sm:pr-7">Tools we use</p>
        <div className="order-last w-full min-w-0 text-muted sm:order-none sm:flex-1">
          {near && motionAllowed ? (
            <Suspense fallback={still}>
              <LogoLoop logos={logos} ariaLabel="Tools we use" speed={paused ? 0 : 25} logoHeight={22} gap={56}
                draggable={false} intro={false} pauseOnHover fadeOutWidth={0.12} />
            </Suspense>
          ) : still}
        </div>
        {motionAllowed && <button type="button" className="icon-button ml-auto" onClick={() => setPaused(value => !value)}
          aria-label={paused ? "Play tools strip" : "Pause tools strip"}>{paused ? <Play size={14} /> : <Pause size={14} />}</button>}
      </div>
    </section>
  );
}
