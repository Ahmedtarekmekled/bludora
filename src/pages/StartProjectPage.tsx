import { useMemo, useState, useSyncExternalStore } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Mail, MessageCircle } from "lucide-react";
import SEO from "../components/SEO";
import {
  features,
  getProject,
  matchProjects,
  projectTypes,
  type FeatureId,
  type ProjectType,
} from "../data/projects";
import { mailLink, whatsappLink } from "../data/site";

type TypeChoice = ProjectType | "custom";

const timelines = ["As soon as possible", "Within 1 to 2 months", "Flexible, just exploring"];
const startingPoints = ["Starting from scratch", "Redesigning an existing site"];
const steps = ["Type", "Features", "Timing", "About you"];

function initialState(params: URLSearchParams) {
  const liked = getProject(params.get("like") ?? "");
  if (liked) return { type: liked.type as TypeChoice, picked: liked.features, liked: liked.name };
  const t = params.get("type");
  const type = projectTypes.some((p) => p.id === t) ? (t as ProjectType) : null;
  return { type: type as TypeChoice | null, picked: [] as FeatureId[], liked: null as string | null };
}

const subscribe = () => () => {};

export default function StartProjectPage() {
  const [params] = useSearchParams();
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const query = hydrated ? params.toString() : "";
  return <Planner key={query} query={query} />;
}

function Planner({ query }: { query: string }) {
  const init = useMemo(() => initialState(new URLSearchParams(query)), [query]);

  const [step, setStep] = useState(init.type ? 1 : 0);
  const [type, setType] = useState<TypeChoice | null>(init.type);
  const [picked, setPicked] = useState<FeatureId[]>(init.picked);
  const [timeline, setTimeline] = useState<string | null>(null);
  const [start, setStart] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [notes, setNotes] = useState("");

  const typeLabel = type === "custom" ? "Something custom" : projectTypes.find((t) => t.id === type)?.label;
  const matches = matchProjects(type === "custom" ? null : type, picked).filter((m) => m.score > 0).slice(0, 2);

  const toggle = (id: FeatureId) =>
    setPicked((cur) => (cur.includes(id) ? cur.filter((f) => f !== id) : [...cur, id]));

  const canNext = [!!type, true, !!timeline, name.trim().length > 1][step];

  const details = [
    name && `Name: ${name}`,
    business && `Business: ${business}`,
    typeLabel && `Project: ${typeLabel}`,
    picked.length > 0 && `Needs: ${picked.map((id) => features.find((f) => f.id === id)?.label).join(", ")}`,
    timeline && `Timeline: ${timeline}`,
    start && `Starting point: ${start}`,
    init.liked && `Inspired by: ${init.liked}`,
    notes && `Notes: ${notes}`,
  ].filter(Boolean);
  const brief = ["Hi Bludora! I'd like to start a project.", "", ...details].join("\n");

  const ready = !!type && !!timeline && name.trim().length > 1;

  return (
    <>
      <SEO page="start" />

      <section className="wrap page-top pb-16 sm:pb-20">
        <p className="section-kicker">Project planner</p>
        <h1 className="page-title">Plan your project</h1>
        <p className="page-intro mt-4">Build a brief in four steps, then send it to the studio by WhatsApp or email.</p>
        {init.liked && (
          <p className="mt-4 text-muted">
            Starting from <span className="font-medium text-ink">{init.liked}</span>. Change anything you like.
          </p>
        )}

        <div className="mt-8 grid items-start gap-5 sm:mt-10 lg:grid-cols-12 xl:gap-8">
          {/* Steps */}
          <div className="min-w-0 rounded-2xl border border-line bg-panel p-5 sm:p-8 lg:col-span-7">
            <ol className="mb-6 flex gap-2 border-b border-line pb-4" aria-label="Progress">
              {steps.map((s, i) => (
                <li key={s} className="flex-1">
                  <button
                    type="button"
                    onClick={() => i < step && setStep(i)}
                    disabled={i > step}
                    aria-current={i === step ? "step" : undefined}
                    className="min-h-[44px] w-full text-left disabled:cursor-default"
                  >
                    <span className={`block h-1 rounded-full ${i <= step ? "bg-accent" : "bg-raised"}`} />
                    <span className={`mt-2 block text-sm font-medium ${i === step ? "text-accent-strong" : "text-muted"}`}>
                      {s}
                    </span>
                  </button>
                </li>
              ))}
            </ol>

            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.12 }}
              >
                {step === 0 && (
                  <fieldset>
                    <legend className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">Project type</legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {[...projectTypes, { id: "custom" as const, label: "Something custom", blurb: "An app, an internal tool or another idea." }].map((t) => (
                        <Option key={t.id} selected={type === t.id} onClick={() => setType(t.id)} title={t.label} body={t.blurb} />
                      ))}
                    </div>
                  </fieldset>
                )}

                {step === 1 && (
                  <fieldset>
                    <legend className="mb-2 text-2xl font-semibold tracking-tight sm:text-3xl">Project features</legend>
                    <p className="mb-5 text-muted">Choose the features you need, or skip this step.</p>
                    <div className="flex flex-wrap gap-2.5">
                      {features.map((f) => {
                        const on = picked.includes(f.id);
                        return (
                          <button
                            key={f.id}
                            type="button"
                            aria-pressed={on}
                            onClick={() => toggle(f.id)}
                            className={`flex min-h-[44px] items-center gap-2 rounded-lg border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                              on ? "border-accent bg-accent/5 text-accent-strong" : "border-line hover:border-ink/40"
                            }`}
                          >
                            <span className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${on ? "border-accent-strong bg-accent-strong text-white" : "border-ink/30"}`}>
                              {on && <Check size={10} strokeWidth={3} />}
                            </span>
                            {f.label}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                {step === 2 && (
                  <div className="space-y-10">
                    <fieldset>
                      <legend className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">Project timeline</legend>
                      <div className="grid gap-3 sm:grid-cols-3">
                        {timelines.map((t) => (
                          <Option key={t} selected={timeline === t} onClick={() => setTimeline(t)} title={t} />
                        ))}
                      </div>
                    </fieldset>
                    <fieldset>
                      <legend className="mb-4 eyebrow">Starting point (optional)</legend>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {startingPoints.map((s) => (
                          <Option key={s} selected={start === s} onClick={() => setStart(start === s ? null : s)} title={s} />
                        ))}
                      </div>
                    </fieldset>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h2 className="mb-5 text-2xl tracking-tight sm:text-3xl">Your details</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Your name" value={name} onChange={setName} autoComplete="name" required />
                      <Field label="Business name (optional)" value={business} onChange={setBusiness} autoComplete="organization" />
                      <div className="sm:col-span-2">
                        <Field label="Project notes (optional)" value={notes} onChange={setNotes} multiline />
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-7 flex items-center justify-between gap-4 border-t border-line pt-5">
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className={`btn-ghost ${step === 0 ? "invisible" : ""}`}
              >
                <ArrowLeft size={16} /> Back
              </button>
              {step < steps.length - 1 && (
                <button type="button" disabled={!canNext} onClick={() => setStep((s) => s + 1)} className="btn-accent disabled:cursor-not-allowed disabled:bg-raised disabled:text-muted">
                  {step === 1 && picked.length === 0 ? "Skip" : "Continue"} <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Live brief */}
          <aside className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-2xl border border-line bg-[#eaf1ff] p-5 sm:p-8">
              <h2 className="mb-5 text-2xl tracking-tight">Your brief</h2>
              <dl className="space-y-3 text-sm">
                <BriefRow label="Project" value={typeLabel} />
                <BriefRow
                  label="Needs"
                  value={picked.length ? picked.map((id) => features.find((f) => f.id === id)?.label).join(" · ") : undefined}
                />
                <BriefRow label="Timeline" value={timeline ?? undefined} />
                <BriefRow label="From" value={name ? `${name}${business ? `, ${business}` : ""}` : undefined} />
              </dl>

              {matches.length > 0 && (
                <div className="mt-8 border-t border-line pt-6">
                  <h3 className="eyebrow mb-3">Related projects</h3>
                  <ul className="space-y-3">
                    {matches.map(({ project: p }) => (
                      <li key={p.slug}>
                        <Link to={`/work/${p.slug}`} className="group flex items-center gap-4 rounded-lg border border-line bg-panel p-2 transition-colors hover:border-accent">
                          <img src={p.thumb} alt="" className="h-12 w-20 shrink-0 rounded-md object-cover object-top" />
                          <div className="min-w-0">
                            <p className="font-medium leading-tight tracking-tight">{p.name}</p>
                            <p className="truncate text-xs text-muted">{p.sector}</p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-8 grid gap-2 border-t border-line pt-6">
                <a
                  href={ready ? whatsappLink(brief) : undefined}
                  target="_blank"
                  rel="noreferrer"
                  aria-disabled={!ready}
                  className={`btn-accent w-full ${ready ? "" : "pointer-events-none opacity-40"}`}
                >
                  <MessageCircle size={16} /> Send on WhatsApp
                </a>
                <a
                  href={ready ? mailLink(`New project: ${typeLabel ?? ""}`, brief) : undefined}
                  aria-disabled={!ready}
                  className={`btn-ghost w-full ${ready ? "" : "pointer-events-none opacity-40"}`}
                >
                  <Mail size={16} /> Send by email
                </a>
                <p className="mt-2 text-center text-xs text-muted">
                  {ready ? "Opens a ready-to-send message. We usually reply the same day." : "Fill in the steps to send your brief."}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Option({ selected, onClick, title, body }: { selected: boolean; onClick: () => void; title: string; body?: string }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`relative min-h-[44px] rounded-xl border p-4 text-left transition-colors ${
        selected ? "border-accent bg-accent/5" : "border-line bg-paper hover:border-ink/30 hover:bg-raised/50"
      }`}
    >
      <span className={`absolute right-4 top-4 flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${selected ? "border-accent-strong bg-accent-strong text-white" : "border-ink/25"}`}>
        {selected && <Check size={12} strokeWidth={3} />}
      </span>
      <span className="block pr-8 font-medium">{title}</span>
      {body && <span className="mt-1.5 block text-sm text-muted">{body}</span>}
    </button>
  );
}

function Field({
  label,
  value,
  onChange,
  multiline,
  ...rest
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm font-medium">
      {label}
      {multiline ? (
        <textarea rows={4} value={value} onChange={(e) => onChange(e.target.value)} className="form-control" {...rest} />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} className="form-control" {...rest} />
      )}
    </label>
  );
}

function BriefRow({ label, value }: { label: string; value?: string }) {
  return (
    <div className="grid grid-cols-[4.25rem_minmax(0,1fr)] gap-3">
      <dt className="text-muted">{label}</dt>
      <dd className={value ? "break-words font-medium text-ink" : "text-muted"}>{value ?? "Pending"}</dd>
    </div>
  );
}
