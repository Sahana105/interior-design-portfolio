"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Home", id: "top" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("top");
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const onProject = pathname.startsWith("/projects/");

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 24);
      const current = navigation.filter(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.35;
      }).at(-1);
      if (!onProject) setActive(current?.id ?? "top");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("popstate", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); window.removeEventListener("popstate", update); };
  }, [onProject]);

  return (
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <div className="wrap bar">
        <Link aria-label="Ambika G, home" className="logo" href="/#top" onClick={() => setMenuOpen(false)}>Ambika <span>G</span></Link>
        <button aria-controls="primary-nav" aria-expanded={menuOpen} className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} type="button">{menuOpen ? "Close" : "Menu"}<span aria-hidden="true">{menuOpen ? "−" : "+"}</span></button>
        <nav aria-label="Primary" className={menuOpen ? "nav-open" : ""} id="primary-nav">
          <ul>{navigation.map(({ label, id }) => (
            <li key={id}><Link aria-current={(onProject ? id === "projects" : active === id) ? "location" : undefined} href={`/#${id}`} onClick={() => setMenuOpen(false)}>{label}</Link></li>
          ))}</ul>
        </nav>
      </div>
    </header>
  );
}
