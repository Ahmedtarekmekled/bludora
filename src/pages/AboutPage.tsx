import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SEO from "../components/SEO";
import ProcessSteps from "../components/ProcessSteps";
import { projects } from "../data/projects";

const handover = [
  ["Your own dashboard", "Change a price, update content or check an order from your phone."],
  ["A mobile-first site", "Your customers can browse a catalogue, fill in a form or contact you on their phone."],
  ["Pages ready for search", "We organise your content so search engines can find your products and services."],
  ["Support after launch", "You own the code, domain and hosting. You can come back to the studio for help with your site."],
];

export default function AboutPage() {
  const stores = projects.filter(p => p.visual === "site");
  return (
    <>
      <SEO page="about" />
      <section className="wrap page-top pb-8 sm:pb-12">
        <p className="section-kicker">About the studio</p>
        <div className="grid items-end gap-5 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <h1 className="page-title">Bludora Software</h1>
          <div className="space-y-3 text-base leading-relaxed text-muted sm:text-lg">
            <p>We’re a small studio building websites, online stores, booking systems and admin dashboards for businesses. We also automate WhatsApp orders and Telegram posts.</p>
            <p>We work directly with business owners in Arabic, English and Turkish.</p>
          </div>
        </div>
      </section>
      <section aria-label="Storefronts by Bludora" className="wrap pb-12 sm:pb-16">
        <div className="studio-strip">
          {stores.map((p, i) => <Link key={p.slug} to={`/work/${p.slug}`} data-enter data-delay={i * 55}
            className="studio-study group" style={{ backgroundColor: p.tint }}>
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold tracking-tight">{p.name}</span><ArrowUpRight size={16} />
            </div>
            <img src={p.thumb} width={720} height={450} loading={i === 0 ? "eager" : "lazy"}
              alt={`${p.name} storefront`} className="w-full rounded-t-md object-contain object-top shadow-lg" />
          </Link>)}
        </div>
      </section>
      <div className="border-y border-line bg-panel"><ProcessSteps title="How we work" /></div>
      <section className="wrap grid items-start gap-7 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div><h2 className="section-title">What you take away</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">At handover, we connect your domain and give you access to the tools that run your site.</p></div>
        <dl className="divide-y divide-line border-y border-line">{handover.map(([title, body]) =>
          <div data-enter key={title} className="py-5"><dt className="text-xl font-semibold tracking-tight">{title}</dt>
            <dd className="mt-2 max-w-xl leading-relaxed text-muted">{body}</dd></div>)}</dl>
      </section>
    </>
  );
}
