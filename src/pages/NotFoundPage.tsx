import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import BirdLogo from "../components/BirdLogo";
import SEO from "../components/SEO";

export default function NotFoundPage() {
  return (
    <section className="wrap page-top flex min-h-[72svh] items-center pb-14 sm:pb-20">
      <SEO page="notFound" />
      <div className="grid w-full items-center gap-6 rounded-2xl border border-line bg-panel p-6 sm:p-10 md:grid-cols-[auto_1fr] md:gap-12 xl:gap-20">
        <div data-enter className="flex items-center justify-between gap-3 rounded-xl border border-accent/15 bg-[#eaf1ff] px-6 py-5 md:px-10 md:py-16">
          <p className="text-[clamp(4rem,10vw,9rem)] font-semibold leading-none tracking-[-0.085em] text-accent-strong">404</p><BirdLogo size={76} />
        </div>
        <div>
          <h1 className="page-title">Page not found</h1>
          <p className="page-intro mt-4">We couldn’t find a page at this address.</p>
          <div className="mt-6 grid gap-2.5 sm:flex sm:flex-wrap">
            <Link to="/" className="btn-accent"><ArrowLeft size={16} /> Back home</Link>
            <Link to="/work" className="btn-ghost">See our work <ArrowRight size={16} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
