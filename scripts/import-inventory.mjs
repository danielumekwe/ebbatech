// One-off importer: turns page-content-inventory.md and seo-audit.md (from the
// EBBATECH-WEBSITE-HANDOVER package) into content/rebuild/*.json so that copy is
// taken verbatim from the inventory and never retyped.
//
// Usage: node scripts/import-inventory.mjs <path-to-EBBATECH-WEBSITE-HANDOVER>
import fs from "node:fs";
import path from "node:path";

const root = process.argv[2];
if (!root) throw new Error("Pass the path to the EBBATECH-WEBSITE-HANDOVER folder");
const inv = fs.readFileSync(path.join(root, "page-content-inventory.md"), "utf8");
const seo = fs.readFileSync(path.join(root, "seo-audit.md"), "utf8");

const slash = (h) => h.replace(/^(\/[^?#]*[^/?#])(?=$|[?#])/, "$1/");

// ---- meta descriptions, keyed by path ----
const descriptions = {};
for (const line of seo.split("\n")) {
  const m = line.match(/^\| (\/[^ ]*) \| (.*?) \((\d+)\) \| (.*?) \((\d+)\) \| noindex/);
  if (m) descriptions[m[1]] = m[4];
}

// ---- split inventory into pages ----
const pages = [];
for (const block of inv.split(/\n---\n/)) {
  const h = block.match(/^\s*## (.+)\n\nURL: `https:\/\/[^/]+(\/[^`]*)`\s+\nPage title: (.+?)\s*\nCategory: (.+?)\n/);
  if (!h) continue;
  const code = block.match(/```text\n([\s\S]*?)```/);
  if (!code) continue;
  pages.push({ heading: h[1], path: h[2], title: h[3], category: h[4], lines: code[1].split("\n") });
}

const parseLink = (l) => {
  const m = l.match(/^\[link\] (.+?) → (.+)$/);
  return m ? { label: m[1], href: m[2] } : null;
};
const parseImg = (l) => {
  const m = l.match(/^\[img\] (\S+) alt="(.*)"$/);
  return m ? { src: m[1].startsWith("/") ? m[1] : "/" + m[1], alt: m[2] } : null;
};

// Group lines by the <!-- section --> comment that precedes them.
function sections(lines) {
  const out = [];
  let cur = { marker: "", lines: [] };
  for (const l of lines) {
    if (l.startsWith("<!--")) {
      out.push(cur);
      cur = { marker: l, lines: [] };
    } else if (l.trim()) cur.lines.push(l);
  }
  out.push(cur);
  return out;
}

function parseSolution(p) {
  const s = sections(p.lines);
  const find = (re) => s.find((x) => re.test(x.marker));
  const r = { slug: p.path.replace(/\//g, ""), path: p.path, title: p.title, description: descriptions[p.path] };
  r.kind = p.category.startsWith("Service") ? "service" : "product";
  r.navLabel = null;

  const hero = find(/solution-hero/).lines;
  r.h1 = hero.find((l) => l.startsWith("[H1]")).slice(5);
  r.intro = hero.find((l) => !l.startsWith("[") && !l.startsWith("<!--") && !l.startsWith("- "));
  const cta = parseLink(hero.find((l) => l.startsWith("[link]")));
  r.cta = cta.label;
  r.heroImage = parseImg(hero.find((l) => l.startsWith("[img]")));
  r.heroImage.caption = hero.find((l) => l.startsWith("[figcaption]")).slice(13);

  const body = find(/<!-- section \.section/).lines;
  r.guidanceTitle = body.find((l) => l.startsWith("[H2]")).slice(5);
  r.guidance = [];
  body.forEach((l, i) => {
    if (l.startsWith("[H3]")) r.guidance.push({ title: l.slice(5), text: body[i + 1] });
  });

  const aside = find(/solution-enquiry/).lines;
  r.quoteTitle = aside.find((l) => l.startsWith("[H2]")).slice(5);
  r.quoteChecklist = aside.filter((l) => l.startsWith("- ")).map((l) => l.slice(2));
  r.showCall = aside.some((l) => l.startsWith("[link] Call"));

  const gal = find(/product-gallery/);
  r.gallery = [];
  if (gal) {
    r.galleryTitle = gal.lines.find((l) => l.startsWith("[H2]")).slice(5);
    gal.lines.forEach((l, i) => {
      if (l.startsWith("[img]")) r.gallery.push({ ...parseImg(l), caption: gal.lines[i + 1].slice(13) });
    });
  }

  const faq = find(/solution-follow-up/).lines;
  r.faqTitle = faq.find((l) => l.startsWith("[H2]")).slice(5);
  r.faqs = [];
  faq.forEach((l, i) => {
    if (l.startsWith("[summary]")) r.faqs.push({ q: l.slice(10), a: faq[i + 1] });
  });

  const rel = find(/solution-related/).lines;
  r.relatedTitle = rel.find((l) => l.startsWith("[H2]")).slice(5);
  r.related = rel.filter((l) => l.startsWith("- ")).map((l) => {
    const m = l.match(/^- (.+) → (.+)$/);
    return { label: m[1], href: slash(m[2]) };
  });
  return r;
}

function parseLocation(p) {
  const s = sections(p.lines);
  const find = (re) => s.find((x) => re.test(x.marker));
  const slug = p.path.split("/").filter(Boolean).pop();
  const r = { slug, path: p.path, title: p.title, description: descriptions[p.path] };

  const hero = find(/solution-hero/).lines;
  r.h1 = hero.find((l) => l.startsWith("[H1]")).slice(5);
  r.intro = hero.find((l) => !l.startsWith("[") && !l.startsWith("- "));
  r.cta = parseLink(hero.find((l) => l.startsWith("[link]"))).label;

  const del = find(/local-delivery/).lines;
  r.deliveryTitle = del.find((l) => l.startsWith("[H2]")).slice(5);
  r.deliveryText = del.find((l) => !l.startsWith("["));
  const ac = del.findIndex((l) => l.startsWith("[H3]"));
  if (ac >= 0) r.areas = { title: del[ac].slice(5), text: del[ac + 1] };

  const body = find(/<!-- section \.section/).lines;
  r.storageTitle = body.find((l) => l.startsWith("[H2]")).slice(5);
  r.storage = [];
  body.forEach((l, i) => {
    if (l.startsWith("[H3]")) r.storage.push({ title: l.slice(5), text: body[i + 1] });
  });

  const aside = find(/solution-enquiry/).lines;
  r.quoteTitle = aside.find((l) => l.startsWith("[H2]")).slice(5);
  r.quoteChecklist = aside.filter((l) => l.startsWith("- ")).map((l) => l.slice(2));

  const fu = find(/solution-follow-up/).lines;
  r.prepareTitle = fu.find((l) => l.startsWith("[H2]")).slice(5);
  r.prepare = fu.filter((l) => !l.startsWith("[") && !l.startsWith("<!--"));
  const il = parseLink(fu.find((l) => l.startsWith("[link]")));
  r.installLink = { label: il.label, href: slash(il.href) };

  const rel = find(/solution-related/).lines;
  r.relatedTitle = rel.find((l) => l.startsWith("[H2]")).slice(5);
  r.related = rel.filter((l) => l.startsWith("- ")).map((l) => {
    const m = l.match(/^- (.+) → (.+)$/);
    return { label: m[1], href: slash(m[2]) };
  });
  return r;
}

function parseAbout(p) {
  const s = sections(p.lines);
  const find = (re) => s.find((x) => re.test(x.marker));
  const hero = find(/solution-hero/).lines;
  const r = { path: p.path, title: p.title, description: descriptions[p.path] };
  r.h1 = hero.find((l) => l.startsWith("[H1]")).slice(5);
  r.intro = hero.find((l) => !l.startsWith("[") && !l.startsWith("- "));
  r.cta = parseLink(hero.find((l) => l.startsWith("[link]"))).label;
  r.heroImage = parseImg(hero.find((l) => l.startsWith("[img]")));
  r.heroImage.caption = hero.find((l) => l.startsWith("[figcaption]")).slice(13);
  const body = find(/<!-- section \.section/).lines;
  r.supportTitle = body[0].slice(5);
  r.supportIntro = body[1];
  r.support = [];
  body.forEach((l, i) => {
    if (l.startsWith("[H3]")) r.support.push({ title: l.slice(5), text: body[i + 1], link: { ...parseLink(body[i + 2]), href: slash(parseLink(body[i + 2]).href.replace("/#", "/#")) } });
  });
  const fu = find(/solution-follow-up/).lines;
  r.whoTitle = fu[0].slice(5);
  r.who = fu[1];
  const rel = find(/solution-related/).lines;
  r.planTitle = rel[0].slice(5);
  r.plan = rel.filter((l) => l.startsWith("- ")).map((l) => {
    const m = l.match(/^- (.+) → (.+)$/);
    return { label: m[1], href: m[2].startsWith("mailto:") ? m[2] : m[2] };
  });
  return r;
}

function parseProjects(p) {
  const s = sections(p.lines);
  const find = (re) => s.find((x) => re.test(x.marker));
  const hero = find(/solution-hero/).lines;
  const r = { path: p.path, title: p.title, description: descriptions[p.path] };
  r.h1 = hero.find((l) => l.startsWith("[H1]")).slice(5);
  r.intro = hero.find((l) => !l.startsWith("[") && !l.startsWith("- "));
  r.cta = parseLink(hero.find((l) => l.startsWith("[link]"))).label;
  r.heroImage = parseImg(hero.find((l) => l.startsWith("[img]")));
  r.heroImage.caption = hero.find((l) => l.startsWith("[figcaption]")).slice(13);
  r.jumpLinks = hero.filter((l) => l.startsWith("[link]") && l.includes("→ #")).map(parseLink);
  // The jump links precede the first gallery in the inventory; collect them from the whole block.
  r.jumpLinks = p.lines.filter((l) => /^- .+ → #/.test(l)).map((l) => {
    const m = l.match(/^- (.+) → (#.+)$/);
    return { label: m[1], href: m[2] };
  });
  r.galleries = s.filter((x) => /section#/.test(x.marker) && /\.wrap/.test(x.marker)).map((x) => {
    const id = x.marker.match(/section#([^ ]+)/)[1];
    const g = { id, title: x.lines[0].slice(5), images: [] };
    x.lines.forEach((l, i) => {
      if (l.startsWith("[img]")) g.images.push({ ...parseImg(l), caption: x.lines[i + 1].slice(13) });
    });
    return g;
  });
  const fu = find(/solution-follow-up/).lines;
  r.planTitle = fu[0].slice(5);
  r.planText = fu[1];
  const rel = find(/solution-related/).lines;
  r.related = rel.filter((l) => l.startsWith("- ")).map((l) => {
    const m = l.match(/^- (.+) → (.+)$/);
    return { label: m[1], href: m[2].startsWith("http") ? m[2] : slash(m[2]) };
  });
  return r;
}

const out = { solutions: [], locations: [] };
for (const p of pages) {
  if (p.path === "/about/") out.about = parseAbout(p);
  else if (p.path === "/projects/") out.projects = parseProjects(p);
  else if (p.path.startsWith("/locations/")) out.locations.push(parseLocation(p));
  else if (p.path !== "/") out.solutions.push(parseSolution(p));
}

const dir = path.join(process.cwd(), "content/rebuild");
fs.mkdirSync(dir, { recursive: true });
for (const [k, v] of Object.entries(out)) {
  fs.writeFileSync(path.join(dir, `${k}.json`), JSON.stringify(v, null, 2) + "\n");
}
console.log(Object.fromEntries(Object.entries(out).map(([k, v]) => [k, Array.isArray(v) ? v.length : 1])));
console.log("descriptions:", Object.keys(descriptions).length);
