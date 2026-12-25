import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { PortfolioProject } from "@/content/projects";
import { ImageExhibition } from "./image-exhibition";
import { SurfaceExplorer } from "./surface-explorer";

export function ProjectDetailTemplate({ project, index, nextProject, previousProject }: {
  project: PortfolioProject;
  index: number;
  nextProject: PortfolioProject;
  previousProject: PortfolioProject;
}) {
  return (
    <article className="ex-case ex-shell">
      <div className="ex-case-heading">
        <Link className="ex-text-link" href="/#projects">← Project index</Link>
        <span className="ex-label">Project {String(index + 1).padStart(2, "0")}</span>
        <h1>{project.name}</h1>
        <p>{project.descriptor}</p>
      </div>
      <figure className="ex-case-cover">
        <ViewTransition name={`cover-${project.slug}`}>
          <Image alt={project.coverAlt} height={project.coverHeight} priority sizes="100vw" src={project.coverImage} width={project.coverWidth} />
        </ViewTransition>
        <figcaption className="ex-label">{project.roomLabel}</figcaption>
      </figure>
      <nav aria-label="Project spaces" className="ex-room-nav">
        <span className="ex-label">Spaces</span>
        {project.rooms.map((room) => <a href={`#${room.id}`} key={room.id}>{room.name} ↓</a>)}
      </nav>
      {project.rooms.map((room, roomIndex) => (
        <section className="room ex-room" id={room.id} key={room.id}>
          <div className="ex-room-heading"><span className="ex-label">{String(roomIndex + 1).padStart(2, "0")}</span><h2>{room.name}</h2></div>
          <ImageExhibition images={room.images} drawings={room.layout.includes("d")} />
        </section>
      ))}
      <SurfaceExplorer images={project.gallery} projectName={project.name} />
      <nav aria-label="More projects" className="ex-case-pagination">
        <Link href={`/projects/${previousProject.slug}`}><span className="ex-label">← Previous project</span><strong>{previousProject.name}</strong></Link>
        <Link href={`/projects/${nextProject.slug}`}><span className="ex-label">Next project →</span><strong>{nextProject.name}</strong></Link>
      </nav>
    </article>
  );
}
