import Link from "next/link";
import { ExhibitionHero } from "@/components/exhibition-hero";
import { ProjectCollection } from "@/components/project-collection";
import type { PortfolioCardData } from "@/components/project-card";
import { PortfolioEnhancements } from "@/components/portfolio-enhancements";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { featuredProjects } from "@/content/projects";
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
  return (
    <>
      <SiteHeader />
      <main>
        <ExhibitionHero />
        <div className="ex-shell ex-introduction">
          <span className="ex-label">Ambika G / Portfolio<br />2 years of experience</span>
          <p>Thoughtful spaces, personal living. Residential interiors shaped around the people who live in them.</p>
          <a className="ex-text-link" href="#projects">Explore projects <span aria-hidden="true">↓</span></a>
        </div>
        <section className="ex-index ex-shell" id="projects">
          <div className="ex-section-heading">
            <span className="ex-label">Portfolio</span>
            <h2>Project index</h2>
            <p>Room-by-room renders and working drawings from residential projects in Bengaluru.</p>
          </div>
          <ProjectCollection projects={works} />
          <div className="ex-other-note" id="other">
            <span className="ex-label">Other Works</span>
            <h2>Renders &amp; a salon</h2>
            <p>Additional residential renders, and a nail salon project developed through plans, elevations and 3D views.</p>
          </div>
        </section>
        <section className="ex-studio-invite" id="about">
          <div className="ex-shell">
            <span className="ex-label">About</span>
            <h2>Designing with the client</h2>
            <Link className="ex-text-link" href="/studio">About Ambika G <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
        <section className="ex-contact" id="contact">
          <div className="ex-shell">
            <span className="ex-label">Contact</span>
            <h2>Let’s talk homes</h2>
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
