// Writes .pages.yml (JSON syntax, which is valid YAML) from the shape of content/rebuild/*.json.
// Pages CMS drops any field it does not declare when someone saves, so every field must be listed.
// Run `node scripts/generate-pages-config.mjs` after adding a new field to a content file.
import fs from "node:fs";

const dir = "content/rebuild";
const read = (n) => JSON.parse(fs.readFileSync(`${dir}/${n}.json`, "utf8"));

const LABELS = {
  h1: "Main heading (H1)", h2: "Section heading (H2)", h3: "Heading (H3)", h4: "Heading (H4)", h1Accent: "Highlighted words at the end of the heading",
  h2Lines: "Heading lines", seo: "Search results (SEO)", cta: "Button text", src: "Image file", alt: "Image description (alt text)",
  href: "Link", q: "Question", a: "Answer", faqs: "Frequently asked questions", faqTitle: "FAQ heading", relatedTitle: "Related links heading",
  quoteTitle: "Quote panel heading", quoteChecklist: "Quote checklist", guidanceTitle: "Guidance heading", guidance: "Guidance items",
  galleryTitle: "Gallery heading", requirementTitle: "Storage requirement heading", requirement: "Storage requirement text", showsTitle: "What the photographs show: heading", shows: "What the photographs show", outcomeTitle: "Outcome heading", outcome: "Outcome text", alsoLinks: "Also see links", guide: "Blog guide link", summary: "Short summary (cards)", hoursText: "Opening hours (leave empty until confirmed)", boqLabel: "Email BOQ link text", columns: "Table column headings", rows: "Table rows", cells: "Cells (first is the row heading)", lists: "Lists", items: "Items", prepareTitle: "Preparation heading", storageTitle: "Storage heading", deliveryTitle: "Delivery card heading",
  deliveryText: "Delivery card text", installLink: "Installation link", heroImage: "Hero image", intro: "Introduction", lead: "Lead paragraph",
  eyebrow: "Small label above heading", slug: "Web address name", path: "Page address", kind: "Page type", title: "Page title (browser tab and Google)",
  description: "Page description (Google)", icon: "Icon name", galleryNote: "Gallery note", galleryLink: "Gallery link",
};
const NO_TOUCH = {
  slug: "Do not change. It is part of the page address.",
  path: "Do not change. It is the page address.",
  kind: "Do not change.",
  icon: "Do not change. Chooses the small icon.",
  name: "Do not change. Used by the form.",
  h1Accent: "Must be the last words of the main heading, exactly as written there.",
};
const SUMMARY_KEYS = ["heading", "h1", "title", "label", "h3", "h4", "name", "q", "caption", "src", "id", "text"];
const HREF = { regex: "^(/|#|mailto:|tel:|https://)", message: "Use a page on this site (starting with / or #), a mailto: or tel: link, or a full https:// address." };

const human = (key) =>
  LABELS[key] ?? key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase());

function field(name, samples) {
  const present = samples.filter((v) => v !== undefined);
  const sample = present.find((v) => v !== "" && v !== null) ?? present[0];
  const f = { name, label: human(name), type: "string" };
  const optional = present.length < samples.length || present.every((v) => v === "" || (Array.isArray(v) && v.length === 0)) || present.some((v) => Array.isArray(v) && v.length === 0);
  if (!optional) f.required = true;
  if (NO_TOUCH[name]) f.description = NO_TOUCH[name];

  if (Array.isArray(sample)) {
    const items = present.flat();
    if (items.length && typeof items[0] === "object") {
      const inner = objectFields(items);
      f.type = "object";
      f.fields = inner;
      f.list = { collapsible: { collapsed: true, summary: `{${SUMMARY_KEYS.find((k) => inner.some((x) => x.name === k)) ?? inner[0].name}}` } };
    } else {
      Object.assign(f, scalar(name, items));
      f.list = true;
    }
    return f;
  }
  if (sample && typeof sample === "object") {
    f.type = "object";
    f.fields = objectFields(present);
    return f;
  }
  Object.assign(f, scalar(name, present));
  return f;
}

function scalar(name, values) {
  const text = values.filter((v) => typeof v === "string");
  if (name === "src") return { type: "image", options: { media: "images" }, description: "Original image. Pick one from the Site images folder." };
  if (name === "kind") return { type: "select", options: { values: ["product", "service"] } };
  if (/href$/i.test(name) || name === "href") return { type: "string", pattern: HREF };
  const long = text.some((t) => t.length > 90 || t.includes("\n"));
  return { type: long ? "text" : "string" };
}

function objectFields(objs) {
  const keys = [];
  for (const o of objs) for (const k of Object.keys(o)) if (!keys.includes(k)) keys.push(k);
  return keys.map((k) => field(k, objs.map((o) => o[k])));
}

const IMG_EXT = ["webp", "png", "jpg", "jpeg", "WEBP", "PNG", "JPG", "JPEG"];
const entry = (name, label, file, data) => {
  const isList = Array.isArray(data);
  const e = {
    name, label, type: "file", format: "json", path: `${dir}/${file}.json`,
    operations: { create: false, delete: false },
    fields: isList ? objectFields(data) : objectFields([data]),
  };
  if (isList) {
    const key = SUMMARY_KEYS.find((k) => k in data[0]);
    e.list = { min: data.length, max: data.length, collapsible: { collapsed: true, summary: `{${key}}` } };
  }
  return e;
};

const config = {
  media: [
    { name: "images", label: "Site images", input: "public/assets", output: "/assets", rename: "safe", extensions: IMG_EXT },
  ],
  content: [
    {
      name: "website", label: "Website pages", type: "group",
      items: [
        entry("home", "Homepage", "home", read("home")),
        entry("solutions", "Product and service pages (15)", "solutions", read("solutions")),
        entry("locations", "Location pages (15)", "locations", read("locations")),
        entry("about", "About page", "about", read("about")),
        entry("projects", "Projects page", "projects", read("projects")),
        entry("contact", "Contact page", "contact", read("contact")),
        entry("caseStudies", "Case studies (3)", "case-studies", read("case-studies")),
        entry("buyerGuides", "Buyer guides on product pages (6)", "buyer-guides", read("buyer-guides")),
      ],
    },
    {
      name: "legal", label: "Legal pages", type: "group",
      items: [
        entry("privacy", "Privacy Policy", "privacy", read("privacy")),
        entry("terms", "Terms of Service", "terms", read("terms")),
        entry("cookies", "Cookie Policy", "cookies", read("cookies")),
      ],
    },
  ],
  settings: { content: { merge: true }, commit: { identity: "app" } },
};

const header =
  "# Pages CMS configuration for the Ebbatech site. Written in JSON syntax (valid YAML) because\n" +
  "# scripts/validate-content.mjs reads the same field rules. Generated by\n" +
  "# scripts/generate-pages-config.mjs from content/rebuild/*.json. Keep it that way.\n";
fs.writeFileSync(".pages.yml", header + JSON.stringify(config, null, 2) + "\n");
console.log("Wrote .pages.yml");
