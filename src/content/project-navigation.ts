import { collections } from "./collections";
import { featuredProjects } from "./projects";

export const projectNavigation = [
  ...featuredProjects.map(({ slug, name }) => ({ name, href: `/projects/${slug}` })),
  ...collections.map(({ slug, name }) => ({ name, href: `/collections/${slug}` })),
];

export function adjacentProjects(href: string) {
  const index = projectNavigation.findIndex((item) => item.href === href);
  const total = projectNavigation.length;
  return {
    previous: projectNavigation[(index + total - 1) % total],
    next: projectNavigation[(index + 1) % total],
  };
}
