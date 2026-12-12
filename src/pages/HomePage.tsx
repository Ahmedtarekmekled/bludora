import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Languages } from "lucide-react";
import SEO from "../components/SEO";
import BlurText from "../components/reactbits/BlurText";
import HeroShowcase from "../components/HeroShowcase";
import Marquee from "../components/Marquee";
import HomeDetails from "../components/HomeDetails";
import { useMediaQuery } from "../hooks/useMediaQuery";

export default function HomePage() {
  const motionAllowed = useMediaQuery("(prefers-reduced-motion: no-preference)");
  return (
    <>
      <SEO page="home" />
      <section className="wrap home-hero">
        <div className="hero-intro">
          <p className="section-kicker">Software studio</p>
          <h1 className="font-semibold leading-[1.02] tracking-[-0.065em]">
            <span className="block">Websites, stores </span>
            {motionAllowed ? <BlurText className="text-accent-strong" text="& automation." trigger="load"
              delay={35} stepDuration={0.15} distance={4} blur={0} direction="bottom" /> :
              <span className="block text-accent-strong">&amp; automation.</span>}
          </h1>
          <p className="mt-4 max-w-[43ch] leading-relaxed text-muted sm:text-lg lg:mt-6">
            We build online stores and booking systems with their own admin dashboards. We also automate Telegram posts and WhatsApp orders.
          </p>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted lg:mt-5"><Languages size={17} aria-hidden="true" /> Arabic, English and Turkish</p>
        </div>
        <HeroShowcase />
        <div className="hero-actions">
          <Link to="/start" className="btn-accent">Plan your project <ArrowUpRight size={16} /></Link>
          <Link to="/work" className="btn-ghost">See our work <ArrowRight size={16} /></Link>
        </div>
      </section>
      <Marquee />
      <HomeDetails />
    </>
  );
}
