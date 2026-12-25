import Image from "next/image";
import Link from "next/link";
import type { PortfolioProject } from "@/content/projects";
import { SurfaceExplorer } from "./surface-explorer";

export function ProjectDetailTemplate({
  project,
  index,
  nextProject,
  previousProject,
}: {
  project: PortfolioProject;
  index: number;
  nextProject: PortfolioProject;
  previousProject: PortfolioProject;
}) {
  const [type, spaceCount, location] = project.descriptor.split(" · ");

  return (
    <article aria-label={project.name} className="project-detail">
      <div className="wrap">
        <Link className="back" href="/#projects"><b aria-hidden="true">←</b>All projects</Link>
        <div className="dhead">
          <div className="eyebrow">Project {String(index + 1).padStart(2, "0")}</div>
          <h1>{project.name}</h1>
          <div className="dmeta"><span>{type}</span><span>{spaceCount}</span><span>{location}</span></div>
          <div aria-label={`${project.name} spaces`} className="chips" role="navigation">
            {project.rooms.map((room) => <button data-scroll={room.id} key={room.id} type="button">{room.name}</button>)}
          </div>
        </div>
        <figure className="project-hero-image">
          <Image alt={project.coverAlt} height={project.coverHeight} priority sizes="90vw" src={project.coverImage} width={project.coverWidth} />
          <figcaption>{project.roomLabel}</figcaption>
        </figure>
        {project.rooms.map((room, roomIndex) => (
          <section aria-labelledby={`${room.id}-title`} className="room" id={room.id} key={room.id}>
            <div className="rh"><span>{String(roomIndex + 1).padStart(2, "0")}</span><h3 id={`${room.id}-title`}>{room.name}</h3></div>
            <div className={`grid g${Math.min(room.images.length, 4)}${roomIndex % 2 ? " alt" : ""}`}>
              {room.images.map((image) => (
                <figure className={`f${room.layout.includes("d") ? " d" : ""}${room.layout.includes("p") ? " p" : ""}`} key={image.src}>
                  <button aria-label={`View ${image.alt}`} className="im" data-lightbox-height={image.height} data-lightbox-src={image.src} data-lightbox-width={image.width} type="button">
                    <Image alt={image.alt} fill loading="lazy" sizes="(max-width: 759px) 100vw, 75vw" src={image.src} />
                  </button>
                </figure>
              ))}
            </div>
          </section>
        ))}
        <SurfaceExplorer images={project.gallery} projectName={project.name} />
      </div>
      <div className="project-pagination wrap">
        <Link className="back" href={`/projects/${previousProject.slug}`}>← {previousProject.name}</Link>
        <Link className="nextp" href={`/projects/${nextProject.slug}`}><small>Next project</small><span>{nextProject.name} →</span></Link>
      </div>
    </article>
  );
}
