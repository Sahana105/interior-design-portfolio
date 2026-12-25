"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { PortfolioImage } from "@/content/projects";

const areas = [
  { label: "Upper left", x: .25, y: .25 },
  { label: "Centre", x: .5, y: .5 },
  { label: "Lower right", x: .75, y: .75 },
];

export function SurfaceExplorer({ images, projectName }: { images: PortfolioImage[]; projectName: string }) {
  const [imageIndex, setImageIndex] = useState(0);
  const [areaIndex, setAreaIndex] = useState(0);
  const [colours, setColours] = useState<string[]>([]);
  const [crops, setCrops] = useState<string[]>([]);
  const image = images[imageIndex];

  useEffect(() => {
    if (!image) return;
    let cancelled = false;
    const source = new window.Image();
    source.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 1;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context || cancelled) return;
      const detail = document.createElement("canvas");
      detail.width = detail.height = 240;
      const detailContext = detail.getContext("2d");
      setCrops(areas.map(({ x, y }) => {
        const size = Math.round(Math.min(source.width, source.height) * .2);
        detailContext?.drawImage(source, Math.min(source.width - size, Math.max(0, source.width * x - size / 2)), Math.min(source.height - size, Math.max(0, source.height * y - size / 2)), size, size, 0, 0, 240, 240);
        return detail.toDataURL("image/png");
      }));
      setColours(areas.map(({ x, y }) => {
        const size = Math.max(1, Math.round(Math.min(source.width, source.height) * .04));
        context.drawImage(source, Math.max(0, source.width * x - size / 2), Math.max(0, source.height * y - size / 2), size, size, 0, 0, 1, 1);
        const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
        return `rgb(${r}, ${g}, ${b})`;
      }));
    };
    source.src = image.src;
    return () => { cancelled = true; };
  }, [image]);

  if (!image) return null;
  const area = areas[areaIndex];
  return (
    <section className="surface-explorer" aria-label={`${projectName} image studies`}>
      <div className="eyebrow">Visual studies</div>
      <h2>Image <em>moodboard</em></h2>
      <p>Explore colours sampled from the original renders. Select a view and an area to inspect its surface detail.</p>
      <div className="study-grid">
        <div className="study-image">
          <Image alt={image.alt} height={image.height} sizes="(max-width: 800px) 100vw, 45vw" src={image.src} width={image.width} />
          <span className="study-marker" style={{ left: `${area.x * 100}%`, top: `${area.y * 100}%` }} aria-hidden="true" />
        </div>
        <div className="study-controls">
          <label htmlFor="study-view">Render view</label>
          <select id="study-view" value={imageIndex} onChange={(event) => { setColours([]); setCrops([]); setImageIndex(Number(event.target.value)); }}>
            {images.map((item, index) => <option key={`${item.src}-${index}`} value={index}>{item.alt}</option>)}
          </select>
          <div className="study-swatches" aria-label="Sample areas">
            {areas.map((item, index) => <button type="button" key={item.label} aria-pressed={areaIndex === index} onClick={() => setAreaIndex(index)}><span style={{ backgroundColor: colours[index] ?? "var(--sand)" }} />{item.label}</button>)}
          </div>
          <div className="study-detail">
            <div className="study-crop" style={{ backgroundImage: crops[areaIndex] ? `url("${crops[areaIndex]}")` : undefined }} />
            <p>{area.label} · Surface detail</p>
          </div>
        </div>
      </div>
    </section>
  );
}
