import imageManifest from "@/content/portfolio-images.json";

export type PortfolioImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type PortfolioRoom = {
  id: string;
  name: string;
  layout: string;
  images: PortfolioImage[];
};

export type PortfolioProject = {
  slug: string;
  name: string;
  category: "Residential" | "Commercial" | "Collection";
  descriptor: string;
  roomLabel: string;
  coverImage: string;
  coverAlt: string;
  coverWidth: number;
  coverHeight: number;
  gallery: PortfolioImage[];
  rooms: PortfolioRoom[];
};

const manifest = imageManifest as {
  portrait: PortfolioImage;
  projectCovers: Record<string, PortfolioImage>;
  projects: Record<string, PortfolioRoom[]>;
  otherRenders: PortfolioImage[];
  nailSalon: PortfolioImage[];
};

function makeProject(
  slug: string,
  name: string,
  descriptor: string,
  roomLabel: string,
  coverName: string,
  roomsKey: string,
): PortfolioProject {
  const cover = manifest.projectCovers[coverName];
  const rooms = manifest.projects[roomsKey];
  return {
    slug,
    name,
    descriptor,
    category: "Residential",
    roomLabel,
    coverImage: cover.src,
    coverAlt: `${name} — ${roomLabel}`,
    coverWidth: cover.width,
    coverHeight: cover.height,
    gallery: rooms.flatMap((room) => room.images),
    rooms,
  };
}

export const projects: PortfolioProject[] = [
  makeProject("sumadhura", "Sumadhura by Folium", "3BHK · 7 spaces · Bengaluru", "Living, Foyer & Dining", "Sumadhura by Folium", "sumadhura"),
  makeProject("oceanus", "Oceanus Freesia Enclave", "2BHK · 5 spaces · Bengaluru", "Living room", "Oceanus Freesia Enclave", "oceanus"),
  makeProject("dsjaks", "DS & Jaks Needs", "Residential project · 6 spaces · Bengaluru", "Foyer & Living", "DS & Jaks Needs", "dsjaks"),
  makeProject("dnr", "DNR Arista", "3BHK · 6 spaces · Bengaluru", "Living & Pooja", "DNR Arista", "dnr"),
];

export const featuredProjects = projects;
export const portrait = manifest.portrait;
export const otherRenders = manifest.otherRenders;
export const nailSalonGallery = manifest.nailSalon;
export const otherRendersCover = manifest.projectCovers["Other Renders"];
export const nailSalonCover = manifest.projectCovers["Nail Salon"];

export const areasOfExpertise = [
  {
    title: "Client Experience",
    description: "Converting briefs into signed projects, and handling escalations under pressure.",
  },
  {
    title: "Design Development",
    description: "Managing the full design lifecycle — plans, elevations, false-ceiling layouts and 3D renders.",
  },
  {
    title: "Execution Coordination",
    description: "Joinery and finish specifications with dimensions, materials and laminate details.",
  },
] as const;

export const studioProfile = {
  name: "Ambika G",
  role: "Residential Interior Designer",
  location: "Bengaluru",
  introduction:
    "Results-driven Interior Design professional with 2 years of end-to-end client experience — converting briefs into signed projects, managing full design lifecycles, and handling escalations under pressure. Proficient in AutoCAD, Cohoom, SketchUp, and Enscape.",
  software: ["AutoCAD", "SketchUp", "Enscape", "Cohoom"],
  focus: "Client experience · Design development · Execution coordination",
};

export const workExperience = [
  { role: "", company: "Truww Interiors", dates: "August 2026 – Present", details: [] },
  { role: "Interior Designer", company: "Livspace", dates: "November 2024 – May 2026", details: ["Managed end-to-end residential interior projects from concept to handover.", "Led client interactions, design development, vendor coordination, and issue resolution."] },
  { role: "Design & Documentation", company: "Raa Design Studio", dates: "April 2024 – August 2024", details: ["Prepared working drawings and project documentation for residential and commercial spaces.", "Assisted with site coordination and quality checks."] },
  { role: "Interior Design Intern", company: "Nuemorph Architects & Interior Designers", dates: "October 2023 – February 2024", details: ["Created working drawings, mood boards, and preliminary design concepts.", "Assisted in material sourcing and space planning."] },
  { role: "Civil Intern", company: "SB Associates", dates: "September 2021 – October 2021", details: ["Assisted in residential planning and building layout development."] },
];

export const education = [
  { degree: "BE Civil Engineering", institution: "BLDEA’s V P Dr P G Halakatti College of Engineering & Technology, Vijayapura", dates: "Aug 2018 – July 2022" },
  { degree: "Diploma in Interior Designing", institution: "Sri Bhagawan Mahavir Jain University Centre for Design, Bangalore", dates: "Sep 2022 – Oct 2023" },
];

export const professionalSkills = [
  { title: "Sales & Client Management", description: "Client consultation, requirement gathering, proposal presentation, objection handling, escalation management" },
  { title: "Design Skills", description: "Space planning, colour coordination, material selection, furniture layout, aesthetic curation, mood boarding" },
  { title: "Software & Tools", description: "AutoCAD 2D, Cohoom, SketchUp, Enscape, MS Office" },
];

export const languages = ["English", "Kannada", "Hindi"];

export const heroDisclaimer =
  "This illustrative image is for reference purposes only and may not be an accurate representation of products used. Please refer to drawings for specific sizes and dimensions, and samples for colours and finishes.";
