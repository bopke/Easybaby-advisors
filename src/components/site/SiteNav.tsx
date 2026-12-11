"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { DIRECTORY_PATH } from "@/lib/easybaby/advisors";

// "#" = page not designed yet (O szkole, Kontakt, strefa kursanta).
const LINKS = [
  { label: "Kursy", href: "/kursy" },
  { label: "O szkole", href: "#" },
  { label: "Znajdź specjalistę", href: DIRECTORY_PATH },
  { label: "Kontakt", href: "#" },
];

export type NavLink = { label: string; href: string };

export function SiteNav({ links: items = LINKS, homeHref = "/" }: { links?: NavLink[]; homeHref?: string } = {}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => href !== "#" && (pathname === href || pathname.startsWith(href + "/"));
  const links = items.map((l) => (
    <Link key={l.label} href={l.href} className="s-navlink" aria-current={isActive(l.href) ? "page" : undefined}
      onClick={() => setOpen(false)}>
      {l.label}
    </Link>
  ));

  return (
    <nav className="s-nav s-wrap" aria-label="Główne menu">
      <Link href={homeHref} className="s-brand">
        <img src="/assets/easybaby-logo.png" alt="" />
        EasyBaby
      </Link>
      {links}
      <a href="#" className="s-btn s-btn--outline s-btn--nav">Zaloguj się</a>
      <button
        type="button"
        className="s-btn s-btn--outline s-burger"
        aria-label={open ? "Zamknij menu" : "Menu"}
        aria-expanded={open}
        aria-controls="s-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
        </svg>
      </button>
      <div id="s-menu" className="s-menu" data-open={open}>
        {links}
      </div>
    </nav>
  );
}
