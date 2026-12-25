import { nailSalonCover, nailSalonGallery, otherRenders, otherRendersCover } from "./projects";

export const collections = [
  { slug: "other-renders", name: "Other Renders", label: "Other renders", meta: "Other works", count: "8 renders", cover: otherRendersCover, images: otherRenders, category: "Other Works" as const },
  { slug: "nail-salon", name: "Nail Salon", label: "Nail salon", meta: "Other works", count: "12 sheets", cover: nailSalonCover, images: nailSalonGallery, category: "Commercial" as const },
];
