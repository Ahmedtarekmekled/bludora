import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import BackToTop from "./BackToTop";
import BrandLink from "./BrandLink";
import { projects } from "../data/projects";
import { site, whatsappLink } from "../data/site";

const columns = [
  { label: "Work", items: projects.map(p => [p.name, `/work/${p.slug}`]) },
  { label: "Services", items: [
    ["Online stores", "/services#store"], ["Booking systems", "/services#booking"], ["Company websites", "/services#company"],
    ["Messaging automation", "/services#automation"],
  ] },
  { label: "Company", items: [["About", "/about"], ["Contact", "/contact"], ["Get a price", "/start"]] },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-[#04061a] text-white">
      <div className="wrap py-9 sm:pb-5 sm:pt-14">
        <div className="grid gap-8 xl:grid-cols-[1fr_2.6fr] xl:gap-12">
          <div data-enter>
            <BrandLink />
            <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-slate-300">Websites, stores and automation in Arabic, English and Turkish.</p>
          </div>
          <div className="grid grid-cols-2 gap-x-5 gap-y-6 border-t border-white/15 pt-6 sm:grid-cols-4 xl:border-0 xl:pt-0">
            {columns.map(({label, items}) => <nav key={label} aria-label={`Footer ${label}`}>
              <h2 className="footer-heading">{label}</h2>
              <ul>{items.map(([name, to]) => <li key={to}><Link className="footer-link" to={to}>{name}</Link></li>)}</ul>
            </nav>)}
            <div>
              <h2 className="footer-heading">Contact</h2>
              <ul>
                <li><a className="footer-link" href={`mailto:${site.email}`}>{site.email}</a></li>
                <li><a className="footer-link" href={whatsappLink("Hi Bludora!")} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={14} /></a></li>
                <li><a className="footer-link" href={site.instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14} /></a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-4 border-t border-white/20 pt-3 sm:mt-12">
          <p className="text-sm text-slate-300">© 2027 Bludora Software. All rights reserved.</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
