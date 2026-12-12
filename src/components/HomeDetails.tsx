import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import WorkIndex from "./WorkIndex";
import ProcessSteps from "./ProcessSteps";
import type { ProjectType } from "../data/projects";

const services: { type: ProjectType; label: string; detail: string }[] = [
  { type: "company", label: "Company websites", detail: "Service pages and enquiry forms" },
  { type: "store", label: "Online stores", detail: "Catalogues, checkout and wholesale pricing" },
  { type: "booking", label: "Booking systems", detail: "Appointment and consultation forms" },
  { type: "marketplace", label: "Marketplaces", detail: "Seller accounts and admin dashboards" },
  { type: "automation", label: "Messaging automation", detail: "WhatsApp orders and Telegram publishing" },
];

export default function HomeDetails() {
  return (
    <>
      <WorkIndex />
      <section className="border-y border-line bg-panel">
        <div className="wrap grid gap-8 py-16 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <h2 className="section-title">What we build</h2>
            <p className="section-lede mt-5 max-w-sm leading-relaxed text-muted">Every system comes with a private admin dashboard. Change a price, track an order or review a post from your phone.</p>
            <Link to="/services" className="link-line mt-4 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-accent-strong">
              Explore services <ArrowRight size={16} />
            </Link>
          </div>
          <ul data-stagger className="border-t border-line">
            {services.map(({ type, label, detail }) => (
              <li key={type}>
                <Link to={`/start?type=${type}`} className="service-row group flex items-center justify-between gap-5 border-b border-line py-4 sm:py-5">
                  <div>
                    <h3 className="text-xl tracking-tight group-hover:text-accent-strong">{label}</h3>
                    <p className="mt-1 text-sm text-muted">{detail}</p>
                  </div>
                  <span className="service-arrow"><ArrowUpRight size={18} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ProcessSteps title="How a project runs" />
    </>
  );
}
