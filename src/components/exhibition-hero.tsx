"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { featuredProjects } from "@/content/projects";

const sequence = [featuredProjects[3], ...featuredProjects.slice(0, 3)];

export function ExhibitionHero() {
  const [current, setCurrent] = useState(0);
  const project = sequence[current];
  const next = sequence[(current + 1) % sequence.length];
  return (
    <section aria-label="Featured project exhibition" className="ex-hero" id="top">
      <div className="ex-shell">
        <div className="ex-hero-top">
          <span className="ex-label">Residential Interior Designer · Bengaluru</span>
          <span className="ex-label ex-hero-edition">Portfolio / Selected works</span>
        </div>
        <div className="ex-stage">
          <div className="ex-main-image" key={project.slug}>
            <Image alt={project.coverAlt} fill loading="eager" sizes="(max-width: 760px) 100vw, 74vw" src={project.coverImage} />
          </div>
          <div className="ex-stage-aside">
            <button aria-label={`Preview ${next.name}`} className="ex-next-preview" onClick={() => setCurrent((current + 1) % sequence.length)} type="button">
              <Image alt="" fill sizes="(max-width: 760px) 30vw, 20vw" src={next.coverImage} />
              <span aria-hidden="true">↗</span>
            </button>
            <div className="ex-aside-copy">
              <span className="ex-label">Next view</span>
              <p>{next.name}</p>
            </div>
          </div>
        </div>
        <div className="ex-stage-caption">
          <div aria-live="polite" className="ex-caption-name">
            <span className="ex-label">{String(current + 1).padStart(2, "0")} / {String(sequence.length).padStart(2, "0")} · {project.roomLabel}</span>
            <h1>{project.name}</h1>
          </div>
          <div className="ex-stage-actions">
            <div aria-label="Featured projects" className="ex-stepper">
              <button aria-label="Previous featured project" onClick={() => setCurrent((current + sequence.length - 1) % sequence.length)} type="button">←</button>
              <button aria-label="Next featured project" onClick={() => setCurrent((current + 1) % sequence.length)} type="button">→</button>
            </div>
            <Link className="ex-text-link" href={`/projects/${project.slug}`}>View project <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
