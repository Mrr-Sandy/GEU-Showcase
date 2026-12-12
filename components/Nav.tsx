"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";

// Section links start with "/" so they also work from the leaderboard and project pages.
const links = [
  { href: "/#explore", label: "Explore" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/#featured", label: "Featured" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#about", label: "About" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav${scrolled ? " nav--scrolled" : ""}`}>
      <div className="nav__inner container">
        <a href="/" className="nav__brand" aria-label="GEU Build Hub home" onClick={close}>
          <Logo />
        </a>

        <nav aria-label="Main" className="nav__links">
          {links.map((l) => (
            <a key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a href="/#explore" className="btn btn--ghost btn--sm">
            Explore projects
          </a>
          <a href="/#submit" className="btn btn--primary btn--sm">
            Submit your project
          </a>
        </div>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            {open ? (
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            ) : (
              <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      <div id="mobile-menu" className="nav__mobile" hidden={!open}>
        <nav aria-label="Mobile" className="container">
          {links.map((l) => (
            <a key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined} onClick={close}>
              {l.label}
            </a>
          ))}
          <div className="nav__mobile-actions">
            <a href="/#explore" className="btn btn--ghost" onClick={close}>
              Explore projects
            </a>
            <a href="/#submit" className="btn btn--primary" onClick={close}>
              Submit your project
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
