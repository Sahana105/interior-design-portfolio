import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { PortfolioImage } from "@/content/projects";

export type PortfolioCardData = {
  slug: string;
  name: string;
  label: string;
  meta: string;
  count: string;
  coverImage: string;
  coverAlt: string;
  preview?: PortfolioImage;
  href: string;
  category: "Residential" | "Commercial" | "Other Works";
};

export function ProjectCard({ project, index }: { project: PortfolioCardData; index: number }) {
  return (
    <article className={`ex-project-row ex-row-${index + 1} ${index % 2 ? "ex-reverse" : ""}`}>
      <Link aria-label={`View ${project.name}`} className="ex-project-image" href={project.href}>
        <ViewTransition name={`cover-${project.slug}`}>
          <Image alt={project.coverAlt} fill sizes="(max-width: 760px) 100vw, 65vw" src={project.coverImage} />
        </ViewTransition>
        <span aria-hidden="true" className="ex-image-arrow">↗</span>
      </Link>
      <div className="ex-project-info">
        <span className="ex-label">{String(index + 1).padStart(2, "0")} / {project.category}</span>
        <h3><Link href={project.href}>{project.name}</Link></h3>
        <p>{project.count}</p>
        <Link className="ex-text-link" href={project.href}>View project <span aria-hidden="true">↗</span></Link>
        {project.preview && <Link aria-label={`Explore ${project.name} gallery`} className="ex-project-preview" href={project.href}><Image alt={project.preview.alt} fill sizes="(max-width: 760px) 35vw, 22vw" src={project.preview.src} /></Link>}
      </div>
    </article>
  );
}
