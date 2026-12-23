import { lazy, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import BrowserFrame from "./BrowserFrame";
import ClientOnly from "./ClientOnly";
import { getProject, type Project } from "../data/projects";
import { useMediaQuery } from "../hooks/useMediaQuery";

const LaserFlow = lazy(() => import("./reactbits/LaserFlow"));
const stores = ["royal-perfumes", "sempati-hali", "cangday"]
  .map(getProject).filter((project): project is Project & { url: string } => Boolean(project?.url));

/** One beam of light lands on a client's store and switches it on. */
export default function Hero() {
  const screen = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const wide = useMediaQuery("(min-width: 768px)");
  const motionAllowed = useMediaQuery("(prefers-reduced-motion: no-preference)");
  const running = motionAllowed && !paused && !held;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex(i => (i + 1) % stores.length), 6000);
    return () => window.clearTimeout(timer);
  }, [running, index]);

  return (
    <section className="hero">
      <div aria-hidden="true" className="hero-light">
        <ClientOnly>
          <LaserFlow surfaceRef={screen} beamPosition={wide ? 0.76 : 0.93} color="#3a4dff" intensity={1.7} beamWidth={wide ? 1.5 : 1}
            fog={0.22} dust={1} streaks={1.2} mouseInteraction={wide} dpr={wide ? 1.5 : 1} style={{ position: "absolute", inset: 0 }} />
        </ClientOnly>
      </div>
      <div className="wrap hero-body">
        <div className="hero-copy">
          <h1>We build the online side of your business.</h1>
          <p>Websites, online stores and business systems. In Arabic, English and Turkish.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/start" className="btn-accent btn-lg">Get a price <ArrowUpRight size={18} /></Link>
            <Link to="/work" className="btn-ghost btn-lg">See our work <ArrowRight size={18} /></Link>
          </div>
        </div>

        <div className="hero-stage" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}
          onFocusCapture={() => setHeld(true)} onBlurCapture={() => setHeld(false)}>
          <div ref={screen} className="hero-screen">
            {stores.map((store, i) => (
              <div key={store.slug} className="hero-store" data-current={i === index} aria-hidden={i !== index}>
                <BrowserFrame src={store.image} thumb={store.thumb} url={store.url} alt={`${store.name} online store`} eager={i === 0}
                  sizes="(min-width: 1440px) 1310px, 92vw" />
              </div>
            ))}
          </div>
          <div className="hero-tabs" role="group" aria-label="Choose a store">
            {stores.map((store, i) => (
              <button key={store.slug} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
                {store.name}
              </button>
            ))}
            {motionAllowed && <button type="button" className="hero-pause" onClick={() => setPaused(!paused)}
              aria-label={paused ? "Play the store preview" : "Pause the store preview"}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>}
          </div>
        </div>
      </div>
    </section>
  );
}
