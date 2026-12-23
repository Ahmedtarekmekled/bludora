import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import WorkIndex from "./WorkIndex";
import ProcessSteps from "./ProcessSteps";
import GlowCard from "./GlowCard";
import Promises from "./Promises";

function Tile({ type, title, text, className = "", children }: {
  type: string; title: string; text: string; className?: string; children: React.ReactNode;
}) {
  return (
    <li className={className}>
      <Link to={`/start?type=${type}`} className="group block h-full rounded-[20px]">
        <GlowCard className="h-full">
          <div className="tile">
            <div className="tile-copy">
              <h3>{title} <ArrowUpRight size={20} aria-hidden="true" /></h3>
              <p>{text}</p>
            </div>
            <div aria-hidden="true" className="tile-visual">{children}</div>
          </div>
        </GlowCard>
      </Link>
    </li>
  );
}

export default function HomeDetails() {
  return (
    <>
      <WorkIndex />
      <section className="wrap pb-20 sm:pb-32">
        <div className="mb-10 grid items-end gap-5 sm:mb-14 lg:grid-cols-2">
          <h2 className="section-title">What we build</h2>
          <p className="section-lede max-w-md leading-relaxed text-muted sm:text-lg lg:justify-self-end">You get your own dashboard with every system. Change a price or check an order from your phone.</p>
        </div>
        <ul data-stagger className="bento">
          <Tile type="store" title="Online stores" text="Products, cart, checkout and wholesale prices. Customers can order at any hour, even when your shop is closed." className="bento-wide">
            <div className="phones">
              <img src="/work/sempati-phone.webp" alt="" loading="lazy" width={600} height={1080} />
              <img src="/work/royal-phone.webp" alt="" loading="lazy" width={600} height={1080} />
            </div>
          </Tile>
          <Tile type="automation" title="Automation" text="We connect your orders, stock and messages, so your team stops copying the same details by hand." className="bento-tall">
            <div className="mini-list">
              {["New order received", "Stock updated", "Invoice sent"].map(item => <span key={item}><i><Check size={15} strokeWidth={3} /></i>{item}</span>)}
            </div>
          </Tile>
          <Tile type="company" title="Company websites" text="A clear page for each service, your own domain and email, and a button to call or message you.">
            <div className="mini-browser"><b /><b /><b /><span>yourname.com</span></div>
          </Tile>
          <Tile type="booking" title="Booking systems" text="Clients see your free times and choose one. You see every booking on your phone.">
            <div className="mini-slots">{["10:00", "11:30", "13:00", "15:30", "17:00", "18:30"].map((time, i) => <span key={time} data-on={i === 3}>{time}</span>)}</div>
          </Tile>
          <Tile type="marketplace" title="Marketplaces" text="Many sellers in one place. Each one adds products and follows their own orders.">
            <div className="mini-sellers">{["Seller A", "Seller B", "Seller C"].map(name => <span key={name}>{name}</span>)}</div>
          </Tile>
        </ul>
        <Link to="/services" className="text-action mt-8">Explore services <ArrowRight size={16} /></Link>
      </section>
      <ProcessSteps title="How a project runs" />
      <Promises />
    </>
  );
}
