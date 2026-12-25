import { notFound } from "next/navigation";
import Link from "next/link";
import { ProjectDetailTemplate } from "@/components/project-detail-template";
import { SiteHeader } from "@/components/site-header";
import { PortfolioEnhancements } from "@/components/portfolio-enhancements";
import { featuredProjects } from "@/content/projects";

export const instant = false;

export function generateStaticParams() {
  return featuredProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);
  return { title: project ? `${project.name} — Ambika G` : "Project not found" };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const index = featuredProjects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  return (
    <>
      <SiteHeader />
      <main><ProjectDetailTemplate index={index} project={featuredProjects[index]} nextProject={featuredProjects[(index + 1) % featuredProjects.length]} previousProject={featuredProjects[(index + featuredProjects.length - 1) % featuredProjects.length]} /></main>
      <PortfolioEnhancements />
      <footer><div className="wrap"><span>© 2026 Ambika G</span><span>Residential Interior Designer · Bengaluru</span><Link href="/#contact">Contact</Link></div></footer>
    </>
  );
}
