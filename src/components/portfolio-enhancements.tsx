"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type LightboxImage = { src: string; alt: string; width: number; height: number };

export function PortfolioEnhancements() {
  const pathname = usePathname();
  const [images, setImages] = useState<LightboxImage[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const active = activeIndex === null ? null : images[activeIndex];

  useEffect(() => {
    const root = document.documentElement;
    const redirectLegacyProject = () => {
      const match = /^#p-(sumadhura|oceanus|dsjaks|dnr)$/.exec(window.location.hash);
      if (match && window.location.pathname === "/") window.location.replace(`/projects/${match[1]}`);
      const studioAnchors = ["#experience", "#background"];
      const collectionAnchors: Record<string, string> = { "#other-renders": "other-renders", "#nail-salon": "nail-salon" };
      if (window.location.pathname === "/" && studioAnchors.includes(window.location.hash)) {
        window.location.replace(`/studio${window.location.hash}`);
      }
      const collection = collectionAnchors[window.location.hash];
      if (window.location.pathname === "/" && collection) window.location.replace(`/collections/${collection}`);
    };
    redirectLegacyProject();
    window.addEventListener("hashchange", redirectLegacyProject);
    root.classList.add("js");
    const menu = document.querySelector<HTMLInputElement>("#mt");
    const closeMenuAfterNavigation = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("header nav a") && menu) menu.checked = false;
      const roomButton = target.closest<HTMLButtonElement>("[data-scroll]");
      if (roomButton?.dataset.scroll) {
        document.getElementById(roomButton.dataset.scroll)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    const openImage = (event: MouseEvent) => {
      const button = (event.target as HTMLElement).closest<HTMLButtonElement>(".im[data-lightbox-src]");
      if (!button) return;
      const gallery = button.closest(".room, .cols, .sheets") ?? document;
      const galleryButtons = Array.from(gallery.querySelectorAll<HTMLButtonElement>(".im[data-lightbox-src]"));
      const index = galleryButtons.indexOf(button);
      if (index < 0) return;
      triggerRef.current = button;
      setImages(galleryButtons.map((galleryButton) => ({
        src: galleryButton.dataset.lightboxSrc ?? "",
        alt: galleryButton.querySelector("img")?.alt ?? "Portfolio image",
        width: Number(galleryButton.dataset.lightboxWidth) || 1200,
        height: Number(galleryButton.dataset.lightboxHeight) || 900,
      })));
      setActiveIndex(index);
    };
    document.addEventListener("click", closeMenuAfterNavigation);
    document.addEventListener("click", openImage);

    if ("IntersectionObserver" in window) {
      root.classList.add("rvo");
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -4% 0px", threshold: 0.04 });
      document.querySelectorAll(".rv").forEach((element) => observer.observe(element));
      return () => {
        observer.disconnect();
        document.removeEventListener("click", closeMenuAfterNavigation);
        document.removeEventListener("click", openImage);
        window.removeEventListener("hashchange", redirectLegacyProject);
        root.classList.remove("js", "rvo");
      };
    }

    root.classList.add("rvo");
    return () => {
      document.removeEventListener("click", closeMenuAfterNavigation);
      document.removeEventListener("click", openImage);
      window.removeEventListener("hashchange", redirectLegacyProject);
      root.classList.remove("js", "rvo");
    };
  }, [pathname]);

  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("ex-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".ex-project-row, .ex-room-heading, .ex-studio-title").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") { event.preventDefault(); setActiveIndex((current) => current === null ? null : (current + 1) % images.length); }
      if (event.key === "ArrowLeft") { event.preventDefault(); setActiveIndex((current) => current === null ? null : (current + images.length - 1) % images.length); }
      if (event.key === "Tab") {
        const buttons = Array.from(dialogRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? []);
        const first = buttons[0];
        const last = buttons.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", handleKeydown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", handleKeydown); document.body.style.overflow = previousOverflow; };
  }, [activeIndex, images.length]);

  const isOpen = activeIndex !== null;
  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    return () => { triggerRef.current?.focus(); };
  }, [isOpen]);

  return (
    <>
      {active && (
        <div aria-label="Image viewer" aria-modal="true" className="lb" onClick={(event) => event.target === event.currentTarget && setActiveIndex(null)} ref={dialogRef} role="dialog">
          <button aria-label="Close image viewer" className="x" onClick={() => setActiveIndex(null)} ref={closeRef} type="button">×</button>
          <button aria-label="Previous image" className="pv" onClick={() => setActiveIndex((activeIndex! + images.length - 1) % images.length)} type="button">‹</button>
          <Image alt={active.alt} height={active.height} priority sizes="100vw" src={active.src} width={active.width} />
          <p className="lightbox-caption" aria-live="polite">{active.alt} · {activeIndex! + 1} / {images.length}</p>
          <button aria-label="Next image" className="nx" onClick={() => setActiveIndex((activeIndex! + 1) % images.length)} type="button">›</button>
        </div>
      )}
    </>
  );
}
