"use client";

import { useState } from "react";
import { ProjectCard, type PortfolioCardData } from "./project-card";

const categories = ["All works", "Residential", "Commercial", "Other Works"] as const;

export function ProjectCollection({ projects }: { projects: PortfolioCardData[] }) {
  const [category, setCategory] = useState<(typeof categories)[number]>("All works");
  const visible = category === "All works" ? projects : projects.filter((project) => project.category === category);
  return (
    <>
      <div aria-label="Filter projects" className="project-filters">
        {categories.map((item) => <button aria-pressed={category === item} key={item} onClick={() => setCategory(item)} type="button">{item}</button>)}
      </div>
      <div className="pgrid">{visible.map((project) => <ProjectCard index={projects.indexOf(project)} key={project.slug} project={project} />)}</div>
    </>
  );
}
