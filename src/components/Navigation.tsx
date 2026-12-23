import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import BrandLink from "./BrandLink";
import { site, whatsappLink } from "../data/site";

const links = [
  { to: "/work", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navigation() {
  const { pathname } = useLocation();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const timer = useRef(0);
  // The panel folds back into the button first, then the dialog really closes.
  const close = () => {
    if (!dialog.current?.open || timer.current) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setClosing(true);
    timer.current = window.setTimeout(() => dialog.current?.close(), calm ? 0 : 430);
  };
  const closed = () => {
    window.clearTimeout(timer.current);
    timer.current = 0;
    setClosing(false);
    setOpen(false);
  };

  useEffect(() => { close(); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => { if (desktop.matches) close(); };
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = overflow;
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-paper/95 backdrop-blur-xl">
      <nav className="wrap flex h-16 items-center justify-between gap-5 md:h-[76px]" aria-label="Main">
        <BrandLink />
        <ul className="hidden items-center gap-7 md:flex lg:gap-10">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} className="inline-flex min-h-[44px] items-center text-sm font-medium text-muted transition-colors hover:text-ink aria-[current=page]:text-accent-strong">{label}</NavLink>
            </li>
          ))}
        </ul>
        <Link to="/start" className="btn-accent hidden md:inline-flex">
          Get a price <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <button type="button" aria-label="Open menu" aria-haspopup="dialog" aria-expanded={open} aria-controls="mobile-navigation"
          onClick={() => { dialog.current?.showModal(); setOpen(true); }} className="menu-button md:hidden">
          <span /><span />
        </button>
      </nav>

      <dialog ref={dialog} id="mobile-navigation" aria-label="Site menu" data-closing={closing}
        onCancel={event => { event.preventDefault(); close(); }} onClose={closed} className="menu-panel light">
        <div className="wrap flex h-16 items-center justify-between">
          <BrandLink onClick={close} />
          <button type="button" autoFocus aria-label="Close menu" onClick={close} className="menu-button menu-button-x">
            <span /><span />
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap menu-links">
          {[{ to: "/", label: "Home" }, ...links].map(({ to, label }, i) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={close} className="menu-link" style={{ "--i": i } as React.CSSProperties}>
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="wrap menu-foot">
          <Link to="/start" onClick={close} className="btn-accent btn-lg w-full">Get a price <ArrowUpRight size={18} /></Link>
          <p>
            <a href={whatsappLink("Hi Bludora!")} target="_blank" rel="noreferrer">WhatsApp</a>
            <a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a href={`mailto:${site.email}`}>Email</a>
          </p>
        </div>
      </dialog>
    </header>
  );
}
