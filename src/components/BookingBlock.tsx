import { lazy, Suspense, useRef } from "react";
import { useInView } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { mailLink, site, whatsappLink } from "../data/site";

const Lightfall = lazy(() => import("./reactbits/Lightfall"));
const BookingCalendar = lazy(() => import("./BookingCalendar"));
const enquiry = "Hi Bludora, I'd like to arrange a 15-minute call about my project.";

export default function BookingBlock() {
  const ref = useRef<HTMLElement>(null);
  const near = useInView(ref, { once: true, margin: "200px" });
  const calLink = site.calLink.trim();
  return (
    <section ref={ref} id="book-a-call" aria-labelledby="booking-title" className="booking-band relative isolate overflow-hidden border-y border-line bg-[#0a0f33]">
      <div aria-hidden="true" className="booking-fall">{near && <Suspense fallback={null}><Lightfall colors={["#3a4dff", "#5fe3ff", "#8fa0ff"]} backgroundColor="#0a0f33" speed={0.6} mouseInteraction={false} dpr={1} /></Suspense>}</div>
      <div className={`relative wrap grid items-center gap-8 py-14 sm:py-20 ${calLink ? "" : "lg:grid-cols-2 lg:gap-16"}`}>
        <div>
          <h2 id="booking-title" className="section-title max-w-lg">Book a 15-minute call</h2>
          <p className="section-lede mt-4 max-w-md leading-relaxed text-muted">Tell us what you want to build. We’ll talk through what your customers need and what you want to manage yourself.</p>
        </div>
        {calLink ? (
          <div className="min-h-[480px] min-w-0 rounded-2xl border border-line bg-panel p-1 sm:p-3">
            {near && <Suspense fallback={<p role="status" className="p-5 text-muted">Loading available times…</p>}>
              <BookingCalendar calLink={calLink} />
            </Suspense>}
          </div>
        ) : (
          <div data-enter className="rounded-2xl border border-line bg-panel p-5 sm:p-7">
            <h3 className="text-xl tracking-tight">Arrange a time with the studio</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">Send a time that works for you by WhatsApp or email.</p>
            <div className="mt-5 grid gap-2.5 sm:flex sm:flex-wrap">
              <a href={whatsappLink(enquiry)} target="_blank" rel="noreferrer" className="btn-accent">
                <MessageCircle size={16} /> WhatsApp <ArrowUpRight size={15} />
              </a>
              <a href={mailLink("15-minute project call", enquiry)} className="btn-ghost"><Mail size={16} /> {site.email}</a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
