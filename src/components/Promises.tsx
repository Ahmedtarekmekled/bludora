import { Check } from "lucide-react";
import GlowCard from "./GlowCard";

const month = Array.from({ length: 21 }, (_, i) => i + 1);
const days = Array.from({ length: 30 }, (_, i) => i);

export default function Promises() {
  return (
    <section className="wrap py-20 sm:py-32">
      <h2 className="section-title">What you always get</h2>
      <ul data-stagger className="promises">
        <li><GlowCard><div className="promise">
          <div aria-hidden="true" className="promise-visual quote">
            <p>Your quote</p><span /><span /><span />
            <p className="quote-total"><i><Check size={14} strokeWidth={3} /></i>Fixed price</p>
          </div>
          <h3>A fixed price</h3><p>You get the price in writing before we start. If you do not ask for something new, it does not change.</p>
        </div></GlowCard></li>
        <li><GlowCard><div className="promise">
          <div aria-hidden="true" className="promise-visual month">{month.map(day => <span key={day} data-on={day === 18}>{day}</span>)}</div>
          <h3>A set date</h3><p>We agree on the launch day together. You always know what is ready and what comes next.</p>
        </div></GlowCard></li>
        <li><GlowCard><div className="promise">
          <div aria-hidden="true" className="promise-visual thirty">{days.map(day => <span key={day} style={{ animationDelay: `${day * 60}ms` }} />)}</div>
          <h3>30 days of fixes</h3><p>After launch, your customers start using it. If something breaks in the first 30 days, we fix it.</p>
        </div></GlowCard></li>
      </ul>
    </section>
  );
}
