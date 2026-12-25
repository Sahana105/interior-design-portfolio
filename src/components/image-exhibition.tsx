import Image from "next/image";
import type { PortfolioImage } from "@/content/projects";

export function ImageExhibition({ images, drawings = false }: { images: PortfolioImage[]; drawings?: boolean }) {
  return (
    <div className="sheets ex-gallery">
      {images.map((image, index) => (
        <figure className={`ex-gallery-item ${drawings ? "is-drawing" : ""}`} key={image.src}>
          <button aria-label={`View ${image.alt} full screen`} className="im" data-lightbox-height={image.height} data-lightbox-src={image.src} data-lightbox-width={image.width} type="button">
            <Image alt={image.alt} fill sizes="(max-width: 760px) 100vw, 65vw" src={image.src} />
            <span aria-hidden="true" className="ex-image-arrow">↗</span>
          </button>
          <figcaption><span>{String(index + 1).padStart(2, "0")}</span><span>{image.alt}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}
