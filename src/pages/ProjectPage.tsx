import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import SEO from "../components/SEO";
import ProjectVisual from "../components/ProjectVisual";
import NotFoundPage from "./NotFoundPage";
import { getProject, projects } from "../data/projects";

export default function ProjectPage() {
  const { slug = "" } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFoundPage />;

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const facts = [
    ["Client", project.client],
    ["Sector", project.sector],
    ["Languages", project.languages.join(", ")],
    ["Year", project.year],
  ];

  return (
    <>
      <SEO project={project} />
      <article>
        <header className="wrap pb-8 pt-24 sm:pb-10 sm:pt-28">
          <Link to="/work" className="text-action mb-4"><ArrowLeft size={16} /> All projects</Link>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h1 className="page-title">{project.name}</h1>
              <p className="page-intro mt-4 max-w-2xl">{project.summary}</p>
            </div>
            {project.url && <a href={project.url} target="_blank" rel="noreferrer" className="btn-ghost">
              Visit live site <ArrowUpRight size={16} />
            </a>}
          </div>
        </header>

        <div className="wrap">
          <div className="overflow-hidden rounded-2xl border border-ink/10 px-4 py-6 sm:px-10 sm:py-10 lg:px-20 lg:py-14"
            style={{ backgroundColor: project.tint }}>
            <div data-enter className="relative mx-auto max-w-[1040px]">
              <span aria-hidden="true" className="registration-mark absolute -left-3 -top-3 sm:-left-5 sm:-top-5" />
              <ProjectVisual project={project} eager />
              <span aria-hidden="true" className="registration-mark absolute -bottom-3 -right-3 sm:-bottom-5 sm:-right-5" />
            </div>
          </div>
          <dl data-enter className="grid grid-cols-2 gap-5 border-b border-line py-6 sm:grid-cols-[1.3fr_1.3fr_1fr_auto] sm:py-8">
            {facts.map(([label, value]) => <div key={label}>
              <dt className="eyebrow">{label}</dt><dd className="mt-1.5 font-medium">{value}</dd>
            </div>)}
          </dl>
        </div>

        <div className="wrap grid items-start gap-9 py-12 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16 xl:gap-24">
          <div className="space-y-8 sm:space-y-10">
            <section><h2 className="text-3xl tracking-tight">The challenge</h2>
              <p className="mt-3 max-w-prose leading-relaxed text-muted sm:text-lg">{project.challenge}</p></section>
            <section><h2 className="text-3xl tracking-tight">Our approach</h2>
              <p className="mt-3 max-w-prose leading-relaxed text-muted sm:text-lg">{project.approach}</p></section>
          </div>
          <section className="rounded-2xl border border-line bg-panel p-5 sm:p-8">
            <h2 className="text-3xl tracking-tight">What we built</h2>
            <ul className="mt-4 divide-y divide-line">
              {project.built.map(item => <li key={item} className="flex gap-3 py-3 text-muted">
                <Check size={16} className="mt-1 shrink-0 text-accent-strong" />{item}
              </li>)}
            </ul>
            {project.stack.length > 0 && <div className="mt-2 border-t border-line pt-5">
              <h3 className="eyebrow">Technology stack</h3>
              <ul className="mt-3 flex flex-wrap gap-2">{project.stack.map(tool => <li key={tool} className="chip">{tool}</li>)}</ul>
            </div>}
          </section>
        </div>
      </article>

      <nav data-enter aria-label="Continue from this case study" className="border-t border-line bg-panel">
        <div className="wrap grid gap-7 py-9 sm:py-12 md:grid-cols-2 md:items-center">
          <div><h2 className="text-2xl tracking-tight">Plan a similar project</h2>
            <Link to={`/start?like=${project.slug}`} className="text-action mt-1">Start with {project.name} <ArrowRight size={16} /></Link>
          </div>
          <Link to={`/work/${next.slug}`} className="group flex items-center gap-4 border-t border-line pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <img src={next.thumb} alt="" loading="lazy" width={120} height={75} className="w-20 rounded-lg border border-line sm:w-28" />
            <div className="flex-1"><span className="eyebrow">Next project</span>
              <p className="mt-1 text-xl font-semibold tracking-tight group-hover:text-accent-strong sm:text-2xl">{next.name}</p></div>
            <ArrowRight size={20} className="shrink-0 text-accent-strong" />
          </Link>
        </div>
      </nav>
    </>
  );
}
