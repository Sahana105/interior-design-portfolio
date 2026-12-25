import Link from "next/link";
import { adjacentProjects } from "@/content/project-navigation";

export function ProjectPagination({ href }: { href: string }) {
  const { previous, next } = adjacentProjects(href);
  return (
    <nav aria-label="More projects" className="ex-case-pagination">
      <Link href={previous.href}><span className="ex-label">← Previous project</span><strong>{previous.name}</strong></Link>
      <Link href={next.href}><span className="ex-label">Next project →</span><strong>{next.name}</strong></Link>
    </nav>
  );
}
