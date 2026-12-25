import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ViewTransition } from "react";
import { collections } from "@/content/collections";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PortfolioEnhancements } from "@/components/portfolio-enhancements";
import { ImageExhibition } from "@/components/image-exhibition";
import { ProjectPagination } from "@/components/project-pagination";

export const instant = false;

export function generateStaticParams() {
  return collections.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  return { title: `${collections.find((item) => item.slug === slug)?.name ?? "Collection"} — Ambika G` };
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const collection = collections.find((item) => item.slug === slug);
  if (!collection) notFound();
  return (
    <>
      <SiteHeader />
      <main className="ex-case ex-shell">
        <div className="ex-case-heading">
          <Link className="ex-text-link" href="/#projects">← Project index</Link>
          <span className="ex-label">{collection.meta}</span>
          <h1>{collection.name}</h1><p>{collection.count}</p>
        </div>
        <figure className="ex-case-cover">
          <ViewTransition name={`cover-${collection.slug}`}>
            <Image alt={collection.cover.alt} height={collection.cover.height} priority sizes="100vw" src={collection.cover.src} width={collection.cover.width} />
          </ViewTransition>
          <figcaption className="ex-label">{collection.name}</figcaption>
        </figure>
        <section className="ex-room">
          <div className="ex-room-heading"><span className="ex-label">Gallery</span><h2>{collection.name}</h2></div>
          <ImageExhibition drawings={slug === "nail-salon"} images={collection.images} />
        </section>
        <ProjectPagination href={`/collections/${slug}`} />
      </main>
      <PortfolioEnhancements />
      <SiteFooter />
    </>
  );
}
