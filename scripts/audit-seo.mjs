import fs from "node:fs";
import path from "node:path";
import { posts, categories } from "../lib/posts.js";

const root = process.cwd();
const errors = [];
const dash = /[-–—]/;
const skip = new Set(["slug", "categorySlug", "nextRead", "related", "src", "creditUrl", "published", "updated", "url"]);
const otherSiteImageIds = new Set(["264507", "265087", "3184339", "3760067", "3957987", "5632402", "590041"]);
const words = (post) => [post.directAnswer, ...post.sections.flatMap((section) => [section.heading, ...section.paragraphs]), ...post.faq.flatMap((item) => [item.q, item.a]), ...post.checklist].join(" ").split(/\s+/).filter(Boolean).length;

function visibleDash(value, label, key = "") {
  if (typeof value === "string") {
    if (!skip.has(key) && dash.test(value)) errors.push(`Visible dash in ${label}: ${value}`);
  } else if (Array.isArray(value)) value.forEach((item) => visibleDash(item, label, key));
  else if (value && typeof value === "object") Object.entries(value).forEach(([k, item]) => visibleDash(item, label, k));
}

const titles = new Set();
const metas = new Set();
const imageKeys = new Set();
for (const post of posts) {
  if (post.title.length < 30 || post.title.length > 60) errors.push(`Title length ${post.title.length}: ${post.slug}`);
  if (post.metaDescription.length < 70 || post.metaDescription.length > 155) errors.push(`Meta length ${post.metaDescription.length}: ${post.slug}`);
  if (titles.has(post.title)) errors.push(`Duplicate title: ${post.title}`);
  if (metas.has(post.metaDescription)) errors.push(`Duplicate meta: ${post.slug}`);
  titles.add(post.title);
  metas.add(post.metaDescription);
  visibleDash(post, post.slug);
  const headings = post.sections.map((section) => section.heading);
  if (new Set(headings).size !== headings.length) errors.push(`Duplicate H2 in ${post.slug}`);
  const wordCount = words(post);
  if (wordCount < 900) errors.push(`Thin content ${wordCount} words in ${post.slug}`);
  if (post.sections.length < 6) errors.push(`Too few detailed sections in ${post.slug}`);
  if (post.faq.length < 5) errors.push(`Too few real FAQ answers in ${post.slug}`);
  if ([post.primaryKeyword, ...post.secondaryKeywords].length < 7) errors.push(`Too few keyword queries in ${post.slug}`);
  if (!post.sources?.length) errors.push(`Missing sources in ${post.slug}`);
  if (post.author !== "Syed Owais Ali") errors.push(`Missing author byline data in ${post.slug}`);
  if (!post.related || post.related.length < 3) errors.push(`Fewer than 3 internal links in ${post.slug}`);
  const directWords = post.directAnswer.split(/\s+/).filter(Boolean).length;
  if (directWords < 35 || directWords > 80) errors.push(`Answer first block ${directWords} words outside 35 to 80 in ${post.slug}`);
  if (!post.question || !post.searchIntent) errors.push(`Missing query intent brief in ${post.slug}`);
  for (const image of post.images) {
    const key = image.src.split("?")[0];
    if (imageKeys.has(key)) errors.push(`Duplicate image: ${key}`);
    imageKeys.add(key);
    const id = image.src.match(/photos\/(\d+)\//)?.[1];
    if (id && otherSiteImageIds.has(id)) errors.push(`Image used on another website: ${id}`);
    if (!image.alt || !image.title || !image.caption || !image.width || !image.height) errors.push(`Incomplete image data in ${post.slug}: ${key}`);
    if (image.src.includes("images.pexels.com") && !image.src.includes("w=1600&h=900&fit=crop&q=82")) errors.push(`Remote image below clarity standard in ${post.slug}: ${key}`);
    if (image.width < 1200 || image.height < 675) errors.push(`Image dimensions below clarity standard in ${post.slug}: ${key}`);
    if (image.src.startsWith("/")) {
      const file = path.join(root, "public", image.src);
      if (!fs.existsSync(file)) errors.push(`Missing local image: ${image.src}`);
      if (image.src.endsWith(".webp")) {
        for (const width of [640, 960, 1200]) {
          const variant = path.join(root, "public", image.src.replace(/\.webp$/i, `-${width}.webp`));
          if (!fs.existsSync(variant)) errors.push(`Missing responsive image variant: ${variant}`);
        }
      }
    }
  }
}
const headingCounts = new Map();
for (const post of posts) for (const section of post.sections) headingCounts.set(section.heading, (headingCounts.get(section.heading) || 0) + 1);
for (const [heading, count] of headingCounts) if (count > 2) errors.push(`Repeated template heading ${count} times: ${heading}`);
for (const category of categories) visibleDash(category, category.slug);

const requiredFiles = [
  "lib/metadata.js",
  "components/SafeImage.jsx",
  "next.config.mjs"
];
for (const file of requiredFiles) if (!fs.existsSync(path.join(root, file))) errors.push(`Missing ${file}`);
const safeImage = fs.readFileSync(path.join(root, "components/SafeImage.jsx"), "utf8");
if (!safeImage.includes("title={image.title || image.alt}")) errors.push("SafeImage missing title attribute");
if (!safeImage.includes("srcSet") || !safeImage.includes("1920") || !safeImage.includes("sizes")) errors.push("SafeImage missing responsive high resolution delivery");
if (safeImage.includes("href={image.creditUrl}")) errors.push("External image credit link can return 403 to crawlers");
const config = fs.readFileSync(path.join(root, "next.config.mjs"), "utf8");
for (const header of ["Content-Security-Policy", "Strict-Transport-Security", "X-Frame-Options", "Referrer-Policy", "Permissions-Policy", "Cross-Origin-Resource-Policy"]) {
  if (!config.includes(header)) errors.push(`Missing security header ${header}`);
}
const metadataHelper = fs.readFileSync(path.join(root, "lib/metadata.js"), "utf8");
for (const field of ["canonical", "openGraph", "twitter", "summary_large_image", "imageAlt"]) {
  if (!metadataHelper.includes(field)) errors.push(`Metadata helper missing ${field}`);
}

const layout = fs.readFileSync(path.join(root, "app/layout.jsx"), "utf8");
if (/alternates\s*:\s*\{[^}]*canonical/.test(layout)) errors.push("Hardcoded canonical in root layout");
const blogPage = fs.readFileSync(path.join(root, "app/blog/[slug]/page.jsx"), "utf8");
if (blogPage.includes("use client") || blogPage.includes("useEffect")) errors.push("Blog page must stay server rendered");
for (const phrase of ["generateStaticParams", "dynamicParams = false", "generateMetadata", "alternates: { canonical: url }", "robots: { index: true, follow: true"]) if (!blogPage.includes(phrase)) errors.push(`Blog page missing ${phrase}`);
const sitemapCode = fs.readFileSync(path.join(root, "app/sitemap.js"), "utf8");
for (const banned of ["/search", "/tag/", "/page/", "categoryPages", "staticPages", "?query="]) if (sitemapCode.includes(banned)) errors.push(`Sitemap contains banned URL pattern ${banned}`);
if (!sitemapCode.includes("homepage") || !sitemapCode.includes("/blog/")) errors.push("Sitemap must contain homepage and blog posts only");
const robotsCode = fs.readFileSync(path.join(root, "app/robots.js"), "utf8");
for (const phrase of ["/search", "/tag/", "/page/", "sitemap:"]) if (!robotsCode.includes(phrase)) errors.push(`Robots missing ${phrase}`);
const categoryPage = fs.readFileSync(path.join(root, "app/category/[slug]/page.jsx"), "utf8");
if (!categoryPage.includes("categoryPosts.length < 3") || !categoryPage.includes("index: false, follow: true")) errors.push("Thin category pages must be noindex follow");
const searchPage = fs.readFileSync(path.join(root, "app/search/page.jsx"), "utf8");
if (!searchPage.includes("index: false, follow: true")) errors.push("Search page must be noindex follow");
const slugs = posts.map((post) => post.slug);
const slugSet = new Set(slugs);
const inbound = new Map(slugs.map((slug) => [slug, 0]));
for (const post of posts) for (const target of post.related || []) {
  if (!slugSet.has(target)) errors.push(`Dead related internal link ${target} in ${post.slug}`);
  else inbound.set(target, inbound.get(target) + 1);
}
for (const [slug, count] of inbound) if (count === 0) errors.push(`Orphan post with no related inbound link: ${slug}`);
for (const phrase of ['"@type": "BlogPosting"', '"@type": "FAQPage"', '"@type": "BreadcrumbList"', '"@type": "Person"', '"@type": "Organization"']) {
  const allTemplates = blogPage + layout;
  if (!allTemplates.includes(phrase)) errors.push(`Missing schema type ${phrase}`);
}
if (new Set(slugs).size !== slugs.length) errors.push("Duplicate blog slugs in sitemap source");

console.log(JSON.stringify({
  posts: posts.length,
  categories: categories.length,
  images: posts.flatMap((post) => post.images).length,
  uniqueImages: imageKeys.size,
  errors: errors.length
}, null, 2));
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}


const articleTemplate = fs.readFileSync(path.join(root, "app/blog/[slug]/page.jsx"), "utf8");
for (const phrase of ["student editor, researched from official sources", 'href="/about"', '"@type": "Person"']) {
  if (!articleTemplate.includes(phrase)) errors.push(`Article template missing byline element ${phrase}`);
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("SEO audit passed");
