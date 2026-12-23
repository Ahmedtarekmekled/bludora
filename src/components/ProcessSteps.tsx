import type { ReactNode } from "react";
import { Check, LockKeyhole, MousePointer2 } from "lucide-react";

function Shop({ stage, bar }: { stage: "draft" | "test" | "live"; bar: string }) {
  return (
    <div className="shop" data-stage={stage}>
      <div className="shop-bar">{stage === "live" && <LockKeyhole size={12} />}{bar}{stage === "live" && <i>Live</i>}</div>
      <div className="shop-hero"><b>New season shoes</b><em>Shop now</em></div>
      <div className="shop-row"><span /><span /><span /></div>
      {stage === "test" && <MousePointer2 size={30} className="shop-cursor" />}
    </div>
  );
}

const steps: { name: string; text: string; get: string; visual: ReactNode }[] = [
  { name: "Brief", text: "Tell us what you sell and what your customers need to do. A short message is enough to start.", get: "A fixed price and a launch date",
    visual: <div className="chat"><span>I sell shoes. I want people to order online.</span><span>How many products do you have?</span><span>About 80.</span></div> },
  { name: "Design", text: "We draw every page first. You look at it, and we change what you do not like before writing the code.", get: "The full design to approve",
    visual: <Shop stage="draft" bar="Home page, draft" /> },
  { name: "Build", text: "We build your site on a private link. Open it on your phone, try an order and tell us what to fix.", get: "A working preview to test",
    visual: <Shop stage="test" bar="Private preview" /> },
  { name: "Launch", text: "We connect your domain, put the site online and show you how to use your dashboard.", get: "Your site, domain and dashboard",
    visual: <Shop stage="live" bar="yourshop.com" /> },
];

/** The same small shop in every step, from the first message to the live site. */
export default function ProcessSteps({ title }: { title: string }) {
  return (
    <div className="runs light">
      <section className="wrap py-20 sm:py-28">
        <h2 className="section-title">{title}</h2>
        <ol data-stagger className="runs-list">
          {steps.map(({ name, text, get, visual }, i) => (
            <li key={name}>
              <div aria-hidden="true" className="run-stage">{visual}</div>
              <h3>{i + 1}. {name}</h3>
              <p>{text}</p>
              <p className="run-get"><Check size={18} strokeWidth={3} aria-hidden="true" /><span><span className="sr-only">You get: </span>{get}</span></p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
