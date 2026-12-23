import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { whatsappLink } from "../data/site";
import { useMediaQuery } from "../hooks/useMediaQuery";

export default function MobileCTA() {
  const { pathname } = useLocation();
  const phone = useMediaQuery("(max-width: 767px)");
  const [visible, setVisible] = useState(false);
  const enabled = phone && !["/contact", "/start"].includes(pathname.replace(/\/$/, ""));
  useEffect(() => {
    const top = document.getElementById("site-top");
    const booking = document.getElementById("book-a-call");
    if (!enabled || !top || !booking) return;
    let pastIntro = false;
    let reachedBooking = false;
    const introObserver = new IntersectionObserver(([entry]) => {
      pastIntro = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      setVisible(pastIntro && !reachedBooking);
    }, { rootMargin: "420px 0px 0px" });
    const endObserver = new IntersectionObserver(([entry]) => {
      reachedBooking = entry.isIntersecting || entry.boundingClientRect.top <= 0;
      setVisible(pastIntro && !reachedBooking);
    });
    // A fast jump can skip over the booking block, so the footer counts as "reached" too.
    const footer = document.querySelector("footer");
    const footObserver = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { reachedBooking = true; setVisible(false); } });
    if (footer) footObserver.observe(footer);
    introObserver.observe(top);
    endObserver.observe(booking);
    return () => { introObserver.disconnect(); endObserver.disconnect(); footObserver.disconnect(); };
  }, [enabled, pathname]);

  if (!enabled) return null;
  return (
    <aside aria-label="Project enquiries" className="mobile-actions" data-visible={visible}>
      <Link to="/start" className="btn-accent flex-1">Get a price <ArrowUpRight size={16} /></Link>
      <a href={whatsappLink("Hi Bludora, I'd like to talk about a project.")} target="_blank" rel="noreferrer" className="btn-ghost">
        <MessageCircle size={17} /> WhatsApp
      </a>
    </aside>
  );
}
