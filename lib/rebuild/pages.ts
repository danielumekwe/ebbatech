import solutionsJson from "@/content/rebuild/solutions.json";
import locationsJson from "@/content/rebuild/locations.json";
import aboutJson from "@/content/rebuild/about.json";
import projectsJson from "@/content/rebuild/projects.json";
import homeJson from "@/content/rebuild/home.json";

export type Img = { src: string; alt: string; caption?: string };
export type Link = { label: string; href: string };

export type Solution = {
  slug: string;
  path: string;
  title: string;
  description: string;
  kind: "product" | "service";
  h1: string;
  intro: string;
  cta: string;
  heroImage: Img;
  guidanceTitle: string;
  guidance: { title: string; text: string }[];
  quoteTitle: string;
  quoteChecklist: string[];
  galleryTitle?: string;
  gallery: Img[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  relatedTitle: string;
  related: Link[];
};

export type Location = {
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  cta: string;
  deliveryTitle: string;
  deliveryText: string;
  areas?: { title: string; text: string };
  storageTitle: string;
  storage: { title: string; text: string }[];
  quoteTitle: string;
  quoteChecklist: string[];
  prepareTitle: string;
  prepare: string[];
  installLink: Link;
  relatedTitle: string;
  related: Link[];
};

export type About = {
  path: string; title: string; description: string; h1: string; intro: string; cta: string;
  heroImage: Img; supportTitle: string; supportIntro: string;
  support: { title: string; text: string; link: Link }[];
  whoTitle: string; who: string; planTitle: string; plan: Link[];
};

export type Projects = {
  path: string; title: string; description: string; h1: string; intro: string; cta: string;
  heroImage: Img; jumpLinks: Link[];
  galleries: { id: string; title: string; images: Img[] }[];
  planTitle: string; planText: string; related: Link[];
};

export const solutions = solutionsJson as Solution[];
export const locations = locationsJson as Location[];
export const about = aboutJson as About;
export const projects = projectsJson as Projects;
export const home = homeJson;

export const solutionBySlug = (slug: string) => solutions.find((s) => s.slug === slug);
export const locationBySlug = (slug: string) => locations.find((l) => l.slug === slug);

export const HOME_META = {
  title: "Shelving & Warehouse Racking in Nigeria | Ebbatech",
  description:
    "Ebbatech supplies shelving and warehouse racking in Nigeria. Based in Lagos, we provide CAD layout design, steel fabrication, delivery and installation.",
};

/** All 33 URLs, in sitemap order. */
export const allPaths = (): string[] => [
  "/",
  about.path,
  projects.path,
  ...solutions.map((s) => s.path),
  ...locations.map((l) => l.path),
];
