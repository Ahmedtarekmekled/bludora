import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SEO from "../components/SEO";
import ProjectVisual from "../components/ProjectVisual";
import SpotlightCard from "../components/reactbits/SpotlightCard";
import { projects, projectTypes, type ProjectType } from "../data/projects";
import { useMediaQuery } from "../hooks/useMediaQuery";

const filterLabels: Partial<Record<ProjectType, string>> = { store: "Stores", automation: "Automation" };
const filters: { id: ProjectType | "all"; label: string }[] = [
  { id: "all", label: "All projects" },
  ...projectTypes.filter(type => projects.some(project => project.type === type.id))
    .map(type => ({ id: type.id, label: filterLabels[type.id] ?? type.label })),
];

export default function SelectedWorkPage() {
  const [filter, setFilter] = useState<ProjectType | "all">("all");
  const pointer = useMediaQuery("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const shown = filter === "all" ? projects : projects.filter(project => project.type === filter);

  return (
    <>
      <SEO page="work" />
      <section className="wrap page-top pb-16 sm:pb-24">
        <header className="grid items-end gap-5 lg:grid-cols-2 lg:gap-12">
          <div><p className="section-kicker">Portfolio</p><h1 className="page-title">Selected work</h1></div>
          <p className="page-intro">See how a fragrance maker handles wholesale orders, how a rug house sells one-of-a-kind pieces, and how a clothing brand publishes new stock on Telegram.</p>
        </header>

        <div className="mb-6 mt-9 flex flex-wrap items-center justify-between gap-3 border-y border-line py-3 sm:mb-8 sm:mt-12">
          <div role="group" aria-label="Filter by project type" className="flex flex-wrap gap-1.5">
            {filters.map(({ id, label }) => (
              <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}
                className={`btn px-3 sm:px-4 ${filter === id ? "bg-ink text-white" : "text-muted hover:bg-raised hover:text-ink"}`}>
                {label}
              </button>
            ))}
          </div>
          <p role="status" className="eyebrow sr-only sm:not-sr-only">{shown.length} {shown.length === 1 ? "project" : "projects"}</p>
        </div>

        <ul className="grid items-stretch gap-5 md:grid-cols-2 xl:gap-7">
          {shown.map((project, index) => {
            const card = "flex h-full flex-col !rounded-2xl !p-0";
            const content = (
              <>
                <div className="grid flex-1 place-items-center overflow-hidden px-5 py-6 sm:px-8 sm:py-9"
                  style={{ backgroundColor: project.tint }}>
                  <div className="w-full motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-0.5">
                    <ProjectVisual project={project} compact eager={index === 0} />
                  </div>
                </div>
                <div className="border-t border-line p-5 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <p className="eyebrow">{project.sector}</p>
                    <ArrowUpRight size={18} className="shrink-0 text-muted group-hover:text-accent-strong" />
                  </div>
                  <h2 className="mt-2 text-2xl tracking-tight group-hover:text-accent-strong sm:text-3xl">{project.name}</h2>
                  <p className="mt-2 max-w-lg leading-relaxed text-muted">{project.tagline}</p>
                </div>
              </>
            );
            return (
              <li data-enter key={project.slug} className="min-w-0">
                <Link to={`/work/${project.slug}`} aria-label={`Read the ${project.name} case study`} className="group block h-full rounded-2xl">
                  {pointer && index < 2 ? (
                    <SpotlightCard theme="light" spotlightColor="#346cff" intensity={0.2} flare={false} className={card}>{content}</SpotlightCard>
                  ) : <div className={`${card} overflow-hidden border border-line bg-panel`}>{content}</div>}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="border-t border-line bg-panel">
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-10 sm:py-14">
          <div><h2 className="section-title">Plan your project</h2>
            <p className="mt-3 text-muted">Choose the features you need and send the studio a brief.</p></div>
          <Link to="/start" className="btn-accent">Open the planner <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
