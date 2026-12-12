import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { getProject, type Project } from "../data/projects";
import { useMediaQuery } from "../hooks/useMediaQuery";
import BrowserFrame from "./BrowserFrame";
import HeroBackground from "./HeroBackground";

const storefronts = ["cangday", "royal-perfumes", "sempati-hali"]
  .map(getProject).filter((project): project is Project & { url: string } => Boolean(project?.url));

export default function HeroShowcase() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const motionAllowed = useMediaQuery("(prefers-reduced-motion: no-preference)");
  const card = useRef<HTMLElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const project = storefronts[index];
  const running = motionAllowed && visible && !paused && !focused && !hovered && !interacting;

  useEffect(() => {
    if (!card.current) return;
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); });
    observer.observe(card.current);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);

  if (!project) return null;
  const change = (step: number) => setIndex(current => (current + step + storefronts.length) % storefronts.length);
  return (
    <section ref={card} aria-label="Featured storefronts" aria-roledescription="carousel" data-enter
      className="showcase min-w-0 overflow-hidden rounded-2xl border border-[#c9d5e7] bg-panel"
      data-running={running}
      onPointerEnter={e => { if (e.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={e => setFocused(e.currentTarget.contains(e.relatedTarget))}>
      <div className="relative isolate touch-pan-y overflow-hidden bg-[#e5edfa] px-4 pb-5 pt-3 sm:px-9 sm:pb-9 sm:pt-5 xl:px-12 xl:pb-12"
        onPointerDown={e => {
          if (e.pointerType === "mouse") return;
          pointer.current = { x: e.clientX, y: e.clientY };
          e.currentTarget.setPointerCapture(e.pointerId);
          setInteracting(true);
        }}
        onPointerCancel={() => { pointer.current = null; setInteracting(false); }}
        onPointerUp={e => {
          if (!pointer.current) return;
          const dx = e.clientX - pointer.current.x;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - pointer.current.y)) change(dx < 0 ? 1 : -1);
          pointer.current = null;
          setInteracting(false);
        }}>
        <HeroBackground />
        <div className="relative mb-3 flex items-center justify-between sm:mb-6">
          <span className="eyebrow text-[#495e7a]">Featured work</span>
          <span aria-hidden="true" className="font-mono text-xs tabular-nums text-[#495e7a]">
            {String(index + 1).padStart(2, "0")} / {String(storefronts.length).padStart(2, "0")}
          </span>
        </div>
        <div className="relative grid">
          {storefronts.map((item, i) => (
            <div className="showcase-slide" data-current={i === index} aria-hidden={i !== index} key={item.slug}>
              <BrowserFrame src={item.image} thumb={item.thumb} url={item.url} alt={`${item.name} storefront`}
                eager={i === 0} sizes="(min-width: 1440px) 600px, (min-width: 1024px) 43vw, (min-width: 640px) 76vw, 84vw" />
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="flex gap-1 bg-panel px-4 pt-3 sm:px-6">
        {storefronts.map((item, i) => <span key={item.slug} className="showcase-track" data-current={i === index}>
          {i === index && motionAllowed && <span className="showcase-clock" onAnimationEnd={() => change(1)} />}
        </span>)}
      </div>
      <div className="flex items-center justify-between gap-1 px-4 pb-3 pt-2 sm:px-6 sm:py-4">
        <div aria-live={running ? "off" : "polite"} aria-atomic="true" className="min-w-0">
          <Link to={`/work/${project.slug}`} className="group flex min-h-[44px] flex-col justify-center">
            <span className="flex items-center gap-1.5 text-lg font-semibold leading-tight tracking-tight group-hover:text-accent-strong">{project.name}<ArrowUpRight size={15} /></span>
            <span className="mt-1 text-sm text-muted">{project.sector}</span>
          </Link>
        </div>
        <div className="flex shrink-0 gap-0.5 sm:gap-1.5">
          {motionAllowed && <button className="icon-button !border-transparent" type="button" onClick={() => setPaused(!paused)}
            aria-label={paused ? "Resume slideshow" : "Pause slideshow"}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>}
          <button className="icon-button" type="button" onClick={() => change(-1)} aria-label="Previous storefront"><ArrowLeft size={17} /></button>
          <button className="icon-button" type="button" onClick={() => change(1)} aria-label="Next storefront"><ArrowRight size={17} /></button>
        </div>
      </div>
    </section>
  );
}
