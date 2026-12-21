// Checks content/rebuild/*.json before every build, so a bad edit made in Pages CMS fails the
// build and the last good version of the website stays online.
// Field rules come from .pages.yml, which is written in JSON syntax.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

// Keep image sizes in step with the files (adds sizes for images uploaded through the CMS).
execFileSync(process.execPath, ["scripts/sync-asset-sizes.mjs"], { stdio: "inherit" });

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_ASSET_BYTES = 25 * 1024 * 1024; // Cloudflare's per-file limit

const errors = [];
const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const isEmpty = (value) => value === undefined || value === null || value === "" || (Array.isArray(value) && value.length === 0);

const config = JSON.parse(fs.readFileSync(".pages.yml", "utf8").replace(/^#.*$/gm, ""));
const media = Object.fromEntries(config.media.map((m) => [m.name, m]));
const assets = readJson("content/rebuild/assets.json");

// Exact, case-sensitive file names: the build server is stricter than macOS.
const publicFiles = new Set(fs.readdirSync("public", { recursive: true }).map((f) => "/" + f.split(path.sep).join("/")));
for (const file of publicFiles) {
  const stat = fs.statSync("public" + file);
  if (stat.isFile() && stat.size > MAX_ASSET_BYTES) errors.push(`public${file} is larger than 25 MB.`);
}

function checkValue(value, field, where) {
  if (field.type === "object") {
    if (!value || typeof value !== "object" || Array.isArray(value)) return errors.push(`${where} is missing.`);
    return checkObject(value, field.fields, where);
  }
  if (typeof value !== "string") return errors.push(`${where} must be text.`);
  if (field.pattern) {
    const { regex, message } = field.pattern;
    if (!new RegExp(regex).test(value)) errors.push(`${where}: "${value}" is not valid. ${message}`);
  }
  if (field.type === "select" && !field.options.values.includes(value)) errors.push(`${where}: "${value}" is not one of the allowed choices.`);
  if (field.type === "image") {
    const source = media[field.options.media];
    if (!value.startsWith(source.output + "/")) errors.push(`${where}: choose an image from "${source.label}".`);
    else if (!publicFiles.has(value)) errors.push(`${where}: image "${value}" does not exist.`);
    else {
      if (!source.extensions.includes(path.extname(value).slice(1))) errors.push(`${where}: "${value}" is not a JPG, PNG or WEBP image.`);
      if (fs.statSync("public" + value).size > MAX_IMAGE_BYTES) errors.push(`${where}: "${value}" is larger than 5 MB.`);
      const info = assets[path.basename(value)];
      if (!info?.width || !info?.height) errors.push(`${where}: "${value}" could not be read as an image.`);
    }
  }
}

function checkField(value, field, where) {
  if (isEmpty(value)) {
    if (field.required || field.list?.min) errors.push(`${where} is required.`);
    return;
  }
  if (!field.list) return checkValue(value, field, where);
  if (!Array.isArray(value)) return errors.push(`${where} must be a list.`);
  if (field.list.min && value.length < field.list.min) errors.push(`${where} needs at least ${field.list.min} items.`);
  if (field.list.max && value.length > field.list.max) errors.push(`${where} can have at most ${field.list.max} items.`);
  value.forEach((item, i) => checkValue(item, field, `${where} #${i + 1}`));
}

function checkObject(value, fields, where) {
  // Pages CMS removes fields that the configuration does not declare.
  const known = new Set(fields.map((f) => f.name));
  for (const key of Object.keys(value)) {
    if (!known.has(key)) errors.push(`${where}: "${key}" is not declared in .pages.yml.`);
  }
  for (const field of fields) checkField(value[field.name], field, `${where} > ${field.label}`);
}

const entries = config.content.flatMap((entry) => (entry.type === "group" ? entry.items : [entry]));
const content = {};
for (const entry of entries) {
  let data;
  try {
    data = readJson(entry.path);
  } catch (error) {
    errors.push(`${entry.path} cannot be read: ${error.message}`);
    continue;
  }
  content[entry.name] = data;
  if (!entry.list) checkObject(data, entry.fields, entry.label);
  else if (!Array.isArray(data)) errors.push(`${entry.label} must be a list.`);
  else {
    if (data.length < entry.list.min || data.length > entry.list.max) errors.push(`${entry.label} must have exactly ${entry.list.min} pages.`);
    data.forEach((item, i) => checkObject(item, entry.fields, `${entry.label} #${i + 1}`));
  }
}
if (errors.length) fail();

// ---------------------------------------------------------------- site rules
const { home, solutions, locations, about, projects, contact, caseStudies, buyerGuides, privacy, terms, cookies } = content;

const SOLUTION_SLUGS = ["shelving-in-nigeria", "medium-duty-shelving", "slotted-angle-racks", "supermarket-shelving", "gondola-shelving", "mobile-archive-shelving", "warehouse-racking", "heavy-duty-pallet-racking", "cantilever-racking", "warehouse-mezzanine", "industrial-cabinets", "plastic-storage-bins", "warehouse-layout-design", "custom-steel-fabrication", "rack-installation"];
const LOCATION_SLUGS = ["lagos", "ogun", "abuja", "port-harcourt", "kano", "ibadan", "onitsha-nnewi", "aba", "benin-city", "warri", "uyo", "enugu", "kaduna", "sokoto", "ilorin"];

// The 33 URLs are fixed: slugs and paths must not change.
solutions.forEach((s, i) => {
  if (s.slug !== SOLUTION_SLUGS[i]) errors.push(`Product and service pages #${i + 1}: web address name must stay "${SOLUTION_SLUGS[i]}".`);
  if (s.path !== `/${SOLUTION_SLUGS[i]}/`) errors.push(`Product and service pages #${i + 1}: page address must stay "/${SOLUTION_SLUGS[i]}/".`);
});
locations.forEach((l, i) => {
  if (l.slug !== LOCATION_SLUGS[i]) errors.push(`Location pages #${i + 1}: web address name must stay "${LOCATION_SLUGS[i]}".`);
  if (l.path !== `/locations/${LOCATION_SLUGS[i]}/`) errors.push(`Location pages #${i + 1}: page address must stay "/locations/${LOCATION_SLUGS[i]}/".`);
});
if (about.path !== "/about/") errors.push("About page: page address must stay /about/.");
if (projects.path !== "/projects/") errors.push("Projects page: page address must stay /projects/.");
if (contact.path !== "/contact/") errors.push("Contact page: page address must stay /contact/.");
const CASE_SLUGS = ["high-bay-warehouse-racking", "stockroom-steel-shelving", "mobile-archive-shelving-installation"];
caseStudies.forEach((c, i) => {
  if (c.slug !== CASE_SLUGS[i]) errors.push(`Case studies #${i + 1}: web address name must stay "${CASE_SLUGS[i]}".`);
  if (c.path !== `/projects/${CASE_SLUGS[i]}/`) errors.push(`Case studies #${i + 1}: page address must stay "/projects/${CASE_SLUGS[i]}/".`);
});
buyerGuides.forEach((g, i) => {
  if (!SOLUTION_SLUGS.includes(g.slug)) errors.push(`Buyer guides #${i + 1}: "${g.slug}" is not a product page.`);
  for (const r of g.rows) if (r.cells.length !== g.columns.length) errors.push(`Buyer guides > ${g.title}: every table row needs ${g.columns.length} cells.`);
});
for (const [page, label, expected] of [[privacy, "Privacy Policy", "/privacy/"], [terms, "Terms of Service", "/terms/"], [cookies, "Cookie Policy", "/cookies/"]]) {
  if (page.path !== expected) errors.push(`${label}: page address must stay ${expected}.`);
}

// The homepage heading is split around its highlighted words.
if (!home.hero.h1.endsWith(home.hero.h1Accent)) errors.push("Homepage: the highlighted words must be the last words of the main heading, exactly as written.");

// The enquiry drop-down must offer every product and every page's pre-selected service.
const catalogueSource = fs.readFileSync("lib/rebuild/catalogue.ts", "utf8");
const needed = new Set([...catalogueSource.matchAll(/^\s+id: "[^"]+", name: "([^"]+)"/gm)].map((m) => m[1]));
for (const m of catalogueSource.matchAll(/interest: "([^"]+)"/g)) needed.add(m[1]);
needed.add("CAD Warehouse Layout Design");
for (const interest of needed) {
  if (!home.enquiry.options.includes(interest)) errors.push(`Homepage > Enquiry form: the service list must include "${interest}".`);
}
if (home.enquiry.options[0] !== "Choose an option") errors.push('Homepage > Enquiry form: the first service choice must stay "Choose an option".');

// Links: internal links must point to one of the 33 pages (and a real section on it).
const paths = new Set(["/", about.path, projects.path, contact.path, ...caseStudies.map((c) => c.path), privacy.path, terms.path, cookies.path, ...solutions.map((s) => s.path), ...locations.map((l) => l.path)]);
const homeIds = new Set(["top", "main", "catalogue", "solution-pages", "finder", "services", "coverage", "locations", "enquiry", "installations"]);
const pageIds = (p) => {
  if (p === "/") return homeIds;
  if (p === contact.path) return new Set(["enquiry"]);
  if (p === projects.path) return new Set(["case-studies", ...projects.galleries.map((g) => g.id)]);
  if (solutions.some((s) => s.path === p)) return new Set(["product-gallery", "buyer-guide", "case-study"]);
  return new Set();
};
const slugSet = (list) => new Set(list);
function checkLink(href, where, currentPath) {
  if (!href || /^(mailto:|tel:|https:)/.test(href)) return;
  const url = new URL(href, "https://site.invalid" + currentPath);
  const target = href.startsWith("#") ? currentPath : url.pathname;
  if (!paths.has(target)) return errors.push(`${where}: link "${href}" does not match one of the site's pages.`);
  const anchor = url.hash.slice(1);
  if (anchor && !pageIds(target).has(anchor)) errors.push(`${where}: link "${href}" points to a section that does not exist.`);
  const solution = url.searchParams.get("solution");
  const market = url.searchParams.get("market");
  if (solution && !slugSet(SOLUTION_SLUGS).has(solution)) errors.push(`${where}: link "${href}" has an unknown solution.`);
  if (market && !slugSet(LOCATION_SLUGS).has(market)) errors.push(`${where}: link "${href}" has an unknown location.`);
}
function walk(value, where, currentPath) {
  if (!value || typeof value !== "object") return;
  if (Array.isArray(value)) return value.forEach((v, i) => walk(v, `${where} #${i + 1}`, currentPath));
  for (const [key, child] of Object.entries(value)) {
    if (/href$/i.test(key) && typeof child === "string") checkLink(child, where, currentPath);
    else if (key === "src" && typeof child === "string") {
      if (!value.alt) errors.push(`${where}: image "${child}" needs a description (alt text).`);
    } else walk(child, where, currentPath);
  }
}
walk(home, "Homepage", "/");
solutions.forEach((s) => walk(s, `Product and service pages > ${s.h1}`, s.path));
locations.forEach((l) => walk(l, `Location pages > ${l.h1}`, l.path));
walk(about, "About page", about.path);
walk(projects, "Projects page", projects.path);
walk(contact, "Contact page", contact.path);
caseStudies.forEach((c) => walk(c, `Case studies > ${c.label}`, c.path));

if (errors.length) fail();
console.log(`Content check passed: ${entries.length} content files, ${paths.size} pages.`);

function fail() {
  console.error(`Content check failed (${errors.length}):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}
