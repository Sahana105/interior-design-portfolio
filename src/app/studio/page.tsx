import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PortfolioEnhancements } from "@/components/portfolio-enhancements";
import { areasOfExpertise, education, languages, portrait, professionalSkills, studioProfile, workExperience } from "@/content/projects";

export const metadata = { title: "About & Experience — Ambika G" };

export default function StudioPage() {
  return (
    <>
      <SiteHeader />
      <main className="ex-studio ex-shell">
        <section className="ex-profile" id="about">
          <figure className="ex-portrait"><Image alt={portrait.alt} height={portrait.height} priority sizes="(max-width: 760px) 85vw, 35vw" src={portrait.src} width={portrait.width} /></figure>
          <div className="ex-profile-copy">
            <span className="ex-label">About / Ambika G</span>
            <h1>Designing with the client</h1>
            <p>{studioProfile.introduction}</p>
            <dl className="ex-facts">
              <div><dt>Based in</dt><dd>{studioProfile.location}</dd></div>
              <div><dt>Focus</dt><dd>{studioProfile.focus}</dd></div>
              <div><dt>Languages</dt><dd>{languages.join(" · ")}</dd></div>
            </dl>
          </div>
        </section>
        <section className="ex-studio-section" id="experience">
          <div className="ex-studio-title"><span className="ex-label">Experience &amp; Skills</span><h2>From brief to site</h2></div>
          <div className="ex-expertise">
            {areasOfExpertise.map((area, index) => <article key={area.title}><span className="ex-label">{String(index + 1).padStart(2, "0")}</span><h3>{area.title}</h3><p>{area.description}</p></article>)}
          </div>
          <div className="ex-software"><h3>Software</h3><p>{studioProfile.software.join(" · ")}</p></div>
        </section>
        <section className="ex-studio-section" id="background">
          <div className="ex-studio-title"><span className="ex-label">Career</span><h2>Work experience</h2></div>
          <div className="ex-timeline">
            {workExperience.map((job) => (
              <article key={job.company}>
                <span className="ex-label">{job.dates}</span><div><h3>{job.role}</h3><p>{job.company}</p><ul>{job.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div>
              </article>
            ))}
          </div>
        </section>
        <section className="ex-studio-section">
          <div className="ex-studio-title"><span className="ex-label">Background</span><h2>Education</h2></div>
          <div className="ex-timeline">
            {education.map((item) => <article key={item.degree}><span className="ex-label">{item.dates}</span><div><h3>{item.degree}</h3><p>{item.institution}</p></div></article>)}
          </div>
          <div className="ex-studio-title"><span className="ex-label">Skills</span><h2>Professional skills</h2></div>
          <div className="ex-expertise">
            {professionalSkills.map((skill) => <article key={skill.title}><h3>{skill.title}</h3><p>{skill.description}</p></article>)}
          </div>
        </section>
        <div className="ex-studio-end"><Link className="ex-text-link" href="/#projects">← Project index</Link><Link className="ex-text-link" href="/#contact">Contact ↗</Link></div>
      </main>
      <PortfolioEnhancements />
      <SiteFooter />
    </>
  );
}
