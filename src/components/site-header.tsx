"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { label: "Introduction", href: "/#intro", section: "intro" },
  { label: "About", href: "/#about", section: "about" },
  { label: "Work Experience", href: "/#experience", section: "experience" },
  { label: "Projects", href: "/#projects", section: "projects" },
  { label: "Contact", href: "/#contact", section: "contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <header className="ex-header" id="site-top">
      <div className="ex-shell ex-header-inner">
        <Link aria-label="Ambika G, home" className="ex-brand" href="/" onClick={() => setOpen(false)}>Ambika G</Link>
        <span className="ex-header-role">Interior portfolio</span>
        <button aria-controls="ex-navigation" aria-expanded={open} className="ex-menu" onClick={() => setOpen(!open)} type="button">{open ? "Close −" : "Menu +"}</button>
        <nav aria-label="Primary" className={open ? "ex-nav is-open" : "ex-nav"} id="ex-navigation">
          <ul>{links.map((link) => (
            <li key={link.href}><Link aria-current={(link.section === "projects" && (pathname.startsWith("/projects/") || pathname.startsWith("/collections/"))) ? "page" : undefined} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link></li>
          ))}</ul>
        </nav>
      </div>
    </header>
  );
}
