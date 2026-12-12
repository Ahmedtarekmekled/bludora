import { useRef } from "react";
import { useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ListChecks, MessagesSquare, Send } from "lucide-react";
import { getProject, type Project } from "../data/projects";
import { useMediaQuery } from "../hooks/useMediaQuery";
import SpotlightCard from "./reactbits/SpotlightCard";

const studies = [
  { slug: "royal-perfumes", description: "Wholesale fragrance buyers browse collections, check volume prices and order on WhatsApp or Telegram.", ground: "bg-[#e9e6e0]" },
  { slug: "sempati-hali", description: "An Istanbul rug house sells one-of-a-kind rugs by size and colour in English and Turkish.", ground: "bg-[#dfe9e6]" },
];

function StoreStudy({ project, description, ground, interactive }: {
  project: Project; description: string; ground: string; interactive: boolean;
}) {
  const image = (
    <div className={`overflow-hidden rounded-xl px-5 pt-6 sm:px-8 sm:pt-9 ${ground}`}>
      <img src={project.image} srcSet={`${project.thumb} 720w, ${project.image} 1600w`}
        sizes="(min-width: 1440px) 570px, (min-width: 768px) 42vw, 86vw" alt={`${project.name} storefront`}
        loading="lazy" decoding="async" width={1600} height={1000}
        className="block aspect-[16/10] sm:aspect-[1.95/1] w-full rounded-t-md object-cover object-top shadow-lg transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.015]" />
    </div>
  );
  const content = (
    <>
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">{project.sector}</p>
          <h3 className="mt-2 text-[clamp(1.5rem,2.5vw,2.3rem)] leading-tight tracking-[-0.05em]">{project.name}</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted sm:text-base">{description}</p>
        </div>
        <ArrowUpRight size={20} className="mt-1 shrink-0 text-muted group-hover:text-accent-strong" />
      </div>
      {image}
    </>
  );
  const card = "flex h-full flex-col justify-between !rounded-2xl !p-5 sm:!p-7";
  return (
    <Link to={`/work/${project.slug}`} aria-label={`Read the ${project.name} case study`} className="group block rounded-2xl">
      {interactive ? <SpotlightCard theme="light" spotlightColor="#346cff" intensity={0.2} flare={false}
        className={card}>{content}</SpotlightCard> :
        <div className={`${card} border border-line bg-panel`}>{content}</div>}
    </Link>
  );
}

export default function WorkIndex() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, margin: "160px" });
  const pointer = useMediaQuery("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const automation = getProject("muhtesem-telegram");
  return (
    <section className="wrap py-16 sm:py-24">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 sm:mb-10">
        <h2 className="section-title">Selected work</h2>
        <Link to="/work" className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-accent-strong hover:underline">
          View all projects <ArrowRight size={16} />
        </Link>
      </div>
      <div data-stagger className="grid gap-5 md:grid-cols-2 xl:gap-7" ref={ref}>
        {studies.map(({ slug, description, ground }) => {
          const project = getProject(slug);
          return project && <StoreStudy key={slug} project={project} description={description} ground={ground} interactive={visible && pointer} />;
        })}
      </div>
      {automation && (
        <article data-enter className="mt-5 grid items-center gap-7 rounded-2xl border border-line bg-panel p-5 sm:p-8 lg:grid-cols-[1fr_1fr] xl:gap-14">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <img src={automation.image} alt="" loading="lazy" width={52} height={52} className="rounded-lg border border-line" />
              <div><p className="eyebrow">Telegram automation</p><h3 className="mt-1 text-2xl tracking-tight">{automation.name}</h3></div>
            </div>
            <p className="max-w-lg leading-relaxed text-muted">Mühteşem receives clothing photos from suppliers. Its bot adds prices and a WhatsApp order link, then sends each post to the owner for review.</p>
            <Link to={`/work/${automation.slug}`} className="link-line mt-2 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-accent-strong">
              See how the bot works <ArrowRight size={16} />
            </Link>
          </div>
          <ol aria-label="Publishing workflow" className="flow-steps grid grid-cols-3 rounded-xl border border-line bg-paper p-3 sm:p-5">
            {[
              { name: "Supplier channels", Icon: MessagesSquare },
              { name: "Owner review", Icon: ListChecks },
              { name: "Brand channel", Icon: Send },
            ].map(({ name, Icon }, index) => (
              <li key={name} className="relative flex flex-col items-center gap-3 py-2 text-center">
                {index < 2 && <span aria-hidden="true" className="flow-link absolute left-1/2 top-[29px] w-full"><span className="flow-dot" style={{ animationDelay: `${index * 1.2}s` }} /></span>}
                <span className="flow-icon relative grid h-11 w-11 place-items-center rounded-xl border border-line bg-panel text-accent-strong" style={{ animationDelay: `${index * 1.2}s` }}><Icon size={19} /></span>
                <span className="max-w-20 text-sm font-medium text-muted sm:text-sm">{name}</span>
              </li>
            ))}
          </ol>
        </article>
      )}
    </section>
  );
}
