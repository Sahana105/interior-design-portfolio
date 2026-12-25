import Image from "next/image";
import Link from "next/link";
import { ProjectCollection } from "@/components/project-collection";
import type { PortfolioCardData } from "@/components/project-card";
import { PortfolioEnhancements } from "@/components/portfolio-enhancements";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { featuredProjects, portrait, workExperience } from "@/content/projects";
import { collections } from "@/content/collections";

const works: PortfolioCardData[] = [
  ...featuredProjects.map((project, index) => {
    const [meta, count] = project.descriptor.split(" · ");
    return {
      slug: project.slug, name: project.name, label: `Project ${index + 1}`,
      meta, count, coverImage: project.coverImage, coverAlt: project.coverAlt,
      preview: project.gallery.find((image) => image.src !== project.coverImage),
      href: `/projects/${project.slug}`, category: "Residential" as const,
    };
  }),
  ...collections.map((collection) => ({
    ...collection, coverImage: collection.cover.src, coverAlt: collection.cover.alt,
    preview: collection.images.find((image) => image.src !== collection.cover.src),
    href: `/collections/${collection.slug}`,
  })),
];

export default function Home() {
  const opening = featuredProjects.find((project) => project.slug === "dnr")!;
  return (
    <>
      <SiteHeader />
      <main className="pf-home">
        <section className="pf-intro ex-shell" id="intro" aria-labelledby="intro-title">
          <div className="pf-intro-copy">
            <span className="ex-label">Introduction</span>
            <h1 id="intro-title">Ambika G</h1>
            <p>Residential Interior Designer · Bengaluru</p>
            <p className="pf-intro-description">Thoughtful spaces, personal living. Residential interiors shaped around the people who live in them.</p>
            <a className="ex-text-link" href="#projects">Explore projects <span aria-hidden="true">↓</span></a>
          </div>
          <figure className="pf-intro-image">
            <Link aria-label="View DNR Arista project" href="/projects/dnr">
              <Image alt={opening.coverAlt} fill loading="eager" sizes="(max-width: 760px) 100vw, 58vw" src={opening.coverImage} />
            </Link>
            <figcaption className="ex-label">DNR Arista · Living &amp; Pooja</figcaption>
          </figure>
        </section>
        <section className="pf-about ex-shell" id="about" aria-labelledby="about-title">
          <h2 className="pf-section-title" id="about-title">About</h2>
          <div className="pf-about-content">
            <Image alt={portrait.alt} height={portrait.height} sizes="90px" src={portrait.src} width={portrait.width} />
            <p>Results-driven Interior Design professional with 2 years of end-to-end client experience.</p>
          </div>
        </section>
        <section className="pf-experience ex-shell" id="experience" aria-labelledby="experience-title">
          <h2 className="pf-section-title" id="experience-title">Work Experience</h2>
          <div className="pf-jobs">
            {[{ company: "Truww Interiors", dates: "August 2026 – Present" }, ...workExperience].map((job) => (
              <div className="pf-job" key={job.company}><h3>{job.company}</h3><p>{job.dates}</p></div>
            ))}
          </div>
        </section>
        <section className="pf-projects ex-index ex-shell" id="projects" aria-labelledby="projects-title">
          <div className="pf-project-heading">
            <span className="ex-label">Portfolio</span>
            <h2 id="projects-title">Projects</h2>
            <p>Room-by-room renders and working drawings from residential projects in Bengaluru. Additional residential renders, and a nail salon project developed through plans, elevations and 3D views.</p>
          </div>
          <ProjectCollection projects={works} />
        </section>
        <section className="ex-contact" id="contact" aria-labelledby="contact-title">
          <div className="ex-shell">
            <span className="ex-label">Contact</span>
            <h2 id="contact-title">Let’s talk homes</h2>
            <div className="ex-contact-links">
              <div><span className="ex-label">Email</span><a href="mailto:ambikarg27@gmail.com">ambikarg27@gmail.com</a></div>
              <div><span className="ex-label">Phone</span><a href="tel:7204091285">7204091285</a></div>
              <div><span className="ex-label">Location</span><p>Bengaluru, India</p></div>
            </div>
          </div>
        </section>
      </main>
      <PortfolioEnhancements />
      <SiteFooter />
    </>
  );
}
