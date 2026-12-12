import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import BrandLink from "./BrandLink";
import { site } from "../data/site";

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
  const close = () => dialog.current?.close();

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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-panel">
      <nav className="wrap flex h-16 items-center justify-between gap-5 md:h-[76px]" aria-label="Main">
        <BrandLink />
        <ul className="hidden items-center gap-7 md:flex lg:gap-10">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} className="inline-flex min-h-[44px] items-center text-sm font-medium text-muted transition-colors hover:text-ink aria-[current=page]:text-accent-strong">{label}</NavLink>
            </li>
          ))}
        </ul>
        <Link to="/start" className="btn-primary hidden md:inline-flex">
          Start a project <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <button type="button" aria-haspopup="dialog" aria-expanded={open} aria-controls="mobile-navigation"
          onClick={() => { dialog.current?.showModal(); setOpen(true); }}
          className="btn-ghost gap-2 !px-3.5 md:hidden">
          Menu <Menu size={18} aria-hidden="true" />
        </button>
      </nav>

      <dialog ref={dialog} id="mobile-navigation" aria-label="Site menu" onClose={() => setOpen(false)}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-paper p-0 text-ink backdrop:bg-paper">
        <div className="wrap flex h-16 items-center justify-between border-b border-line bg-panel">
          <BrandLink onClick={close} />
          <button type="button" autoFocus onClick={close} className="btn-ghost !px-3.5">
            Close <X size={18} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap menu-sheet py-7">
          {[{ to: "/", label: "Home" }, ...links].map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={close}
              className="flex items-center justify-between border-b border-line py-4 text-3xl font-medium tracking-tight aria-[current=page]:text-accent-strong">
              {label}<ArrowUpRight size={18} aria-hidden="true" />
            </NavLink>
          ))}
          <Link to="/start" onClick={close} className="btn-accent mt-8 w-full">Start a project <ArrowUpRight size={16} /></Link>
          <a href={`mailto:${site.email}`} className="link-line mt-4 inline-flex min-h-[44px] items-center text-muted">{site.email}</a>
        </nav>
      </dialog>
    </header>
  );
}
