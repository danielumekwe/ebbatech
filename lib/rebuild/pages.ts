import solutionsJson from "@/content/rebuild/solutions.json";
import locationsJson from "@/content/rebuild/locations.json";
import aboutJson from "@/content/rebuild/about.json";
import contactJson from "@/content/rebuild/contact.json";
import caseStudiesJson from "@/content/rebuild/case-studies.json";
import buyerGuidesJson from "@/content/rebuild/buyer-guides.json";
import projectsJson from "@/content/rebuild/projects.json";
import homeJson from "@/content/rebuild/home.json";
import privacyJson from "@/content/rebuild/privacy.json";
import termsJson from "@/content/rebuild/terms.json";
import cookiesJson from "@/content/rebuild/cookies.json";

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

export type Legal = {
  path: string; title: string; description: string; h1: string; lastUpdated: string; intro: string;
  sections: { heading: string; body: string }[];
};

export const legalPages = { privacy: privacyJson, terms: termsJson, cookies: cookiesJson } as Record<"privacy" | "terms" | "cookies", Legal>;

export type Contact = typeof contactJson;
export type CaseStudy = {
  slug: string; path: string; title: string; description: string; label: string; h1: string; summary: string; intro: string; cta: string;
  heroImage: Img; requirementTitle: string; requirement: string; showsTitle: string; shows: string[];
  galleryTitle: string; gallery: Img[]; outcomeTitle: string; outcome: string;
  solution: Link; alsoLinks: Link[]; guide?: Link;
};
export type BuyerGuide = {
  slug: string; title: string; intro: string; columns: string[]; rows: { cells: string[] }[];
  lists: { heading: string; items: string[] }[];
};

export const solutions = solutionsJson as Solution[];
export const locations = locationsJson as Location[];
export const about = aboutJson as About;
export const projects = projectsJson as Projects;
export const home = homeJson;
export const contact = contactJson;
export const caseStudies = caseStudiesJson as CaseStudy[];
export const buyerGuides = buyerGuidesJson as BuyerGuide[];
export const caseStudyBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug);
export const caseStudyForSolution = (slug: string) =>
  caseStudies.find((c) => c.solution.href === `/${slug}/`) ?? (slug === "heavy-duty-pallet-racking" ? caseStudyBySlug("high-bay-warehouse-racking") : undefined);
export const buyerGuideFor = (slug: string) => buyerGuides.find((g) => g.slug === slug);

export const solutionBySlug = (slug: string) => solutions.find((s) => s.slug === slug);
export const locationBySlug = (slug: string) => locations.find((l) => l.slug === slug);

export const HOME_META = homeJson.seo;

/** All URLs, in sitemap order: the 33 original pages, then the three legal pages. */
export const allPaths = (): string[] => [
  "/",
  about.path,
  projects.path,
  contact.path,
  ...caseStudies.map((c) => c.path),
  ...solutions.map((s) => s.path),
  ...locations.map((l) => l.path),
  ...Object.values(legalPages).map((l) => l.path),
];
