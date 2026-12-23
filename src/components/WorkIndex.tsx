import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ListChecks, MessagesSquare, Send } from "lucide-react";
import { getProject } from "../data/projects";
import BrowserFrame from "./BrowserFrame";
import GlowCard from "./GlowCard";

const studies = [
  { slug: "royal-perfumes", phone: "/work/royal-phone.webp", tint: "#efe3c8", text: "Wholesale buyers browse collections, check volume prices and order on WhatsApp or Telegram." },
  { slug: "sempati-hali", phone: "/work/sempati-phone.webp", tint: "#cfe9e6", text: "An Istanbul rug house sells one-of-a-kind rugs by size and colour, in English and Turkish." },
  { slug: "cangday", phone: "/work/cangday-phone.webp", tint: "#f3dcd3", text: "A perfume brand sells online in Turkish and English, from first look to checkout." },
  { slug: "muhtesem-telegram", phone: "", tint: "#dbe3ff", text: "Clothing photos arrive from suppliers. The bot adds prices and an order link. The owner checks each post before it goes out." },
];

function Flow() {
  const steps = [["Supplier photos", MessagesSquare], ["Owner checks", ListChecks], ["Goes live", Send]] as const;
  return (
    <ol aria-label="How the bot works" className="flow">
      {steps.map(([name, Icon], i) => (
        <li key={name}>
          {i < 2 && <span aria-hidden="true" className="flow-link"><span className="flow-dot" style={{ animationDelay: `${i * 1.2}s` }} /></span>}
          <span className="flow-icon" style={{ animationDelay: `${i * 1.2}s` }}><Icon size={26} /></span>
          <span>{name}</span>
        </li>
      ))}
    </ol>
  );
}

export default function WorkIndex() {
  return (
    <section className="wrap py-20 sm:py-32">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 sm:mb-14">
        <h2 className="section-title max-w-2xl">Real shops. Open right now.</h2>
        <Link to="/work" className="text-action">View all projects <ArrowRight size={16} /></Link>
      </div>
      <div className="work-stack">
        {studies.map(({ slug, phone, tint, text }, i) => {
          const project = getProject(slug);
          return project && (
            <div key={slug} className="work-stack-item" style={{ "--i": i } as React.CSSProperties}>
              <Link to={`/work/${slug}`} aria-label={`Read the ${project.name} case study`} className="group block rounded-[20px]">
                <GlowCard>
                  <div className="work-card">
                    <div className="work-copy">
                      <div>
                        <p className="eyebrow">{project.sector}</p>
                        <h3>{project.name}</h3>
                        <p className="work-text">{text}</p>
                      </div>
                      <span className="text-action">See the project <ArrowUpRight size={16} /></span>
                    </div>
                    <div className="work-visual" style={{ background: tint }}>
                      {project.url && phone
                        ? <>
                            <BrowserFrame src={project.image} thumb={project.thumb} url={project.url} alt={`${project.name} online store`} sizes="(min-width: 1024px) 700px, 88vw" className="work-browser" />
                            <img src={phone} alt="" loading="lazy" width={600} height={1080} className="work-phone" />
                          </>
                        : <Flow />}
                    </div>
                  </div>
                </GlowCard>
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
