import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Instagram, Mail, MessageCircle } from "lucide-react";
import SEO from "../components/SEO";
import { mailLink, site, whatsappLink } from "../data/site";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    window.open(whatsappLink(`${message}\n\n${name}`), "_blank", "noopener");
  };

  return (
    <>
      <SEO page="contact" />

      <section className="wrap page-top grid items-start gap-9 pb-14 sm:pb-20 lg:grid-cols-[1fr_0.85fr] lg:gap-16 xl:gap-24">
        <div>
          <p className="section-kicker">Contact</p>
          <h1 className="page-title">Talk to the studio</h1>
          <p className="page-intro mt-5">Tell us about your business and what you want to build. If you’re planning a redesign, include a link to your current site.</p>
          <div className="mt-7 grid gap-2.5 sm:flex sm:flex-wrap">
            <a href={whatsappLink("Hi Bludora, I'd like to talk about a project.")} target="_blank" rel="noreferrer" className="btn-accent">
              <MessageCircle size={17} /> WhatsApp {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="btn-ghost"><Mail size={16} /> {site.email}</a>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-6 border-t border-line pt-3">
            <Link to="/start" className="text-action">Get a price in two taps <ArrowRight size={15} /></Link>
            <a href={site.instagram} target="_blank" rel="noreferrer" className="text-action font-medium text-muted">
              <Instagram size={15} /> @bludorasoftware <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <form onSubmit={onSubmit} data-enter className="rounded-2xl border border-line bg-panel p-5 sm:p-8">
          <h2 className="text-2xl tracking-tight">Send a project note</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">Your message opens in WhatsApp, ready to send.</p>
          <label className="mt-6 block text-sm font-medium">Name
            <input required autoComplete="name" value={name} onChange={event => setName(event.target.value)} className="form-control" />
          </label>
          <label className="mt-4 block text-sm font-medium">Message
            <textarea required rows={4} value={message} onChange={event => setMessage(event.target.value)} className="form-control" />
          </label>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <button type="submit" className="btn-accent"><MessageCircle size={16} /> Send on WhatsApp</button>
            <a href={mailLink(`Project enquiry from ${name}`, `${message}\n\n${name}`)} className="btn-ghost"><Mail size={16} /> Use email</a>
          </div>
        </form>
      </section>
    </>
  );
}
