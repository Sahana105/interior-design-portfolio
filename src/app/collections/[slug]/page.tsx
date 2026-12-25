import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ViewTransition } from "react";
import { collections } from "@/content/collections";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PortfolioEnhancements } from "@/components/portfolio-enhancements";
import { ImageExhibition } from "@/components/image-exhibition";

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
        <nav aria-label="More collections" className="ex-case-pagination">
          <Link href="/#projects"><span className="ex-label">← Return</span><strong>Project index</strong></Link>
          {collections.filter((item) => item.slug !== slug).map((item) => <Link href={`/collections/${item.slug}`} key={item.slug}><span className="ex-label">Next collection →</span><strong>{item.name}</strong></Link>)}
        </nav>
      </main>
      <PortfolioEnhancements />
      <SiteFooter />
    </>
  );
}
