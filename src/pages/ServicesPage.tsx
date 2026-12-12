import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import SEO from "../components/SEO";
import { getProject, projects, type ProjectType } from "../data/projects";

const services: { type: ProjectType | null; title: string; body: string; includes: string[] }[] = [
  {
    type: "store", title: "Online stores",
    body: "Sell individual pieces or wholesale collections. Let buyers check out online or send their order on WhatsApp.",
    includes: ["Product catalogues and collections", "Cart and checkout", "Volume and wholesale pricing", "Product admin dashboard"],
  },
  {
    type: "booking", title: "Clinics and booking systems",
    body: "Help patients and clients compare services, see results and request an appointment.",
    includes: ["Appointment forms", "Before and after galleries", "WhatsApp enquiries", "Right-to-left Arabic layouts"],
  },
  {
    type: "marketplace", title: "Marketplaces",
    body: "Bring independent sellers into one marketplace. Give each shop an account to manage its listings and track sales.",
    includes: ["Customer and seller accounts", "Dashboards and sales charts", "Maps and store locations", "Supabase and PostgreSQL"],
  },
  {
    type: "company", title: "Company websites",
    body: "Explain what your company does and give customers a clear way to ask for a quote or book a consultation.",
    includes: ["Service and landing pages", "Enquiry and consultation forms", "Multilingual content", "Search engine optimisation"],
  },
  {
    type: "automation", title: "WhatsApp and Telegram automation",
    body: "Collect products from supplier channels, apply your prices and review posts before they reach customers.",
    includes: ["Telegram channel monitoring", "Product captions and WhatsApp order links", "Private approval dashboard", "24-hour server operation"],
  },
  {
    type: null, title: "Website redesigns",
    body: "We review your current site, reorganise its content and move it across when the new version is ready.",
    includes: ["Design audit", "Content structure", "Speed and search fixes", "Site migration"],
  },
];

const details = [
  ["Project timelines", "Most company and clinic sites take 2 to 4 weeks. Stores and platforms usually take 4 to 10 weeks, depending on the features. We agree on a timeline before work begins."],
  ["Languages and layouts", "We build right-to-left Arabic sites, as well as bilingual sites in Arabic and English or Turkish and English."],
  ["Content updates", "Every system includes an admin dashboard. You can update products, prices, orders and content yourself."],
  ["Hosting and domains", "We deploy the site and connect your domain. We set up hosting in your name."],
  ["Pricing", "We quote for the features you need. Send a brief through the planner or contact the studio for a quote with no obligation."],
];

export default function ServicesPage() {
  const example = getProject("cangday");
  return (
    <>
      <SEO page="services" />

      <header className="wrap page-top grid items-center gap-8 pb-12 sm:pb-16 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
        <div>
          <p className="section-kicker">Services</p>
          <h1 className="page-title max-w-2xl">Websites, stores and booking systems</h1>
          <p className="page-intro mt-5">We build the pages your customers use and the dashboard you use to manage products, orders and appointments.</p>
          <Link to="/start" className="btn-accent mt-6">Plan your project <ArrowUpRight size={16} /></Link>
        </div>
        {example && <Link to={`/work/${example.slug}`} className="group block overflow-hidden rounded-2xl border border-line bg-panel">
          <div className="overflow-hidden bg-[#f1e7e4] px-6 pt-6 sm:px-10 sm:pt-9">
            <img src={example.image} srcSet={`${example.thumb} 720w, ${example.image} 1600w`}
              sizes="(min-width: 1024px) 38vw, 85vw" width={1600} height={1000}
              alt="Cangday fragrance storefront" className="project-window aspect-[16/10] sm:aspect-[2/1] w-full rounded-t-lg object-cover object-top" />
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-4 sm:px-7">
            <div><p className="eyebrow">Online store</p><p className="mt-1 font-semibold tracking-tight">{example.name}</p></div>
            <ArrowUpRight aria-hidden="true" size={18} className="text-muted group-hover:text-accent-strong" />
          </div>
        </Link>}
      </header>

      <section aria-label="Our services" className="border-y border-line bg-panel">
        <ul className="wrap divide-y divide-line">
          {services.map(service => {
            const project = projects.find(p => p.type === service.type);
            return (
              <li id={service.type ?? "redesign"} data-enter key={service.title} className="grid gap-5 py-8 md:grid-cols-[1fr_1fr] md:gap-10 lg:grid-cols-[1.1fr_1fr_0.6fr] lg:gap-12 lg:py-10">
                <div>
                  <h2 className="text-2xl tracking-tight sm:text-3xl">{service.title}</h2>
                  <p className="mt-3 max-w-lg leading-relaxed text-muted">{service.body}</p>
                </div>
                <ul className="space-y-2 text-sm text-muted sm:text-base">
                  {service.includes.map(item => <li key={item} className="flex items-baseline gap-3">
                    <span aria-hidden="true" className="h-1 w-1 shrink-0 translate-y-[-2px] rounded-full bg-accent" />{item}
                  </li>)}
                </ul>
                <div className="flex flex-wrap items-start gap-x-4 md:col-span-2 lg:col-span-1 lg:flex-col lg:items-end">
                  <Link to={service.type ? `/start?type=${service.type}` : "/start"} className="text-action"
                    aria-label={`Plan a project: ${service.title}`}>Plan a project <ArrowRight size={15} /></Link>
                  {project && <Link to={`/work/${project.slug}`} className="text-action font-medium text-muted">See {project.name} <ArrowUpRight size={15} /></Link>}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="wrap grid items-start gap-7 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <h2 className="section-title">Before you start</h2>
        <div className="divide-y divide-line border-y border-line">
          {details.map(([title, body]) => <details key={title} className="group">
            <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-5 py-4 font-medium [&::-webkit-details-marker]:hidden">
              {title}<Plus size={18} className="shrink-0 text-accent-strong transition-transform group-open:rotate-45" />
            </summary>
            <p className="max-w-prose pb-5 leading-relaxed text-muted">{body}</p>
          </details>)}
        </div>
      </section>
    </>
  );
}
