import { useState, useSyncExternalStore } from "react";
import { useSearchParams } from "react-router-dom";
import { Mail, MessageCircle } from "lucide-react";
import SEO from "../components/SEO";
import { getProject } from "../data/projects";
import { mailLink, whatsappLink } from "../data/site";

const businesses = [
  ["Shop", "a shop"], ["Restaurant", "a restaurant"], ["Salon", "a salon"], ["Clinic", "a clinic"],
  ["Brand", "a brand"], ["Company", "a company"], ["Something else", "a business"],
] as const;
const needs = [
  ["Website", "a website"], ["Online store", "an online store"], ["Food menu", "an online food menu"], ["Booking page", "a booking page"],
  ["Automation", "automation"], ["Marketplace", "a marketplace"], ["Not sure yet", "help choosing"],
] as const;
const needForType: Record<string, string> = {
  store: "an online store", booking: "a booking page", company: "a website", automation: "automation", marketplace: "a marketplace",
};

const subscribe = () => () => {};

export default function StartProjectPage() {
  const [params] = useSearchParams();
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const query = hydrated ? params.toString() : "";
  return <Starter key={query} query={query} />;
}

/** One sentence the visitor completes with two taps, then sends as a message. */
function Starter({ query }: { query: string }) {
  const params = new URLSearchParams(query);
  const liked = getProject(params.get("like") ?? "");
  const [business, setBusiness] = useState<string | null>(null);
  const [need, setNeed] = useState<string | null>(needForType[liked?.type ?? params.get("type") ?? ""] ?? null);
  const [note, setNote] = useState("");

  const ready = Boolean(business && need);
  const message = [
    `Hi Bludora! I run ${business} and I need ${need}.`,
    liked && `I like what you did for ${liked.name}.`,
    note.trim(),
  ].filter(Boolean).join("\n");

  return (
    <>
      <SEO page="start" />
      <section className="wrap page-top pb-20 sm:pb-28">
        <h1 className="starter-line" aria-live="polite">
          I run <span data-filled={Boolean(business)}>{business ?? "a business"}</span> and I need <span data-filled={Boolean(need)}>{need ?? "something online"}</span>.
        </h1>
        {liked && <p className="mt-5 text-lg text-muted">Something like {liked.name}.</p>}

        <div className="starter-form">
          <Choices label="I run" options={businesses} value={business} onChange={setBusiness} />
          <Choices label="I need" options={needs} value={need} onChange={setNeed} />
          <label className="block text-lg font-semibold">
            Anything else? <span className="font-medium text-muted">You can skip this.</span>
            <input value={note} onChange={e => setNote(e.target.value)} className="form-control !mt-4 max-w-2xl" placeholder="We sell on Instagram and want our own store" />
          </label>
          <div>
            <div className="flex flex-wrap gap-3">
              <a href={ready ? whatsappLink(message) : undefined} target="_blank" rel="noreferrer" aria-disabled={!ready} className="btn-accent btn-lg aria-disabled:bg-raised aria-disabled:text-muted">
                <MessageCircle size={18} /> Send on WhatsApp
              </a>
              <a href={ready ? mailLink("New project", message) : undefined} aria-disabled={!ready} className="btn-ghost btn-lg aria-disabled:text-muted">
                <Mail size={18} /> Send by email
              </a>
            </div>
            <p className="mt-4 text-muted">{ready ? "We ask 3 short questions, then send you a fixed price." : "Choose one from each row to send."}</p>
          </div>
        </div>
      </section>
    </>
  );
}

function Choices({ label, options, value, onChange }: {
  label: string; options: readonly (readonly [string, string])[]; value: string | null; onChange: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-4 text-lg font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map(([name, phrase]) => (
          <button key={name} type="button" aria-pressed={value === phrase} onClick={() => onChange(phrase)} className="choice">{name}</button>
        ))}
      </div>
    </fieldset>
  );
}
