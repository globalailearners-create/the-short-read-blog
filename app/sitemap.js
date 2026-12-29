import { categories, posts, site } from "../lib/posts";

export default function sitemap() {
  const base = site.url.replace(/\/$/, "");
  const latestUpdate = posts.map((post) => post.updated).sort().at(-1);
  const staticPages = [
    "",
    "/about",
    "/privacy",
    "/terms",
    "/cookie-policy",
    "/contact",
    "/disclaimer",
    "/editorial-policy",
    "/corrections-policy"
  ].map((path) => ({
    url: base + path,
    lastModified: new Date(path === "" ? latestUpdate : (path === "/about" || path === "/privacy" ? "2026-12-26" : "2026-12-16")),
    changeFrequency: path === "" ? "daily" : "monthly",
    priority: path === "" ? 1 : 0.5
  }));
  const categoryPages = categories.map((category) => ({
    url: base + "/category/" + category.slug,
    lastModified: new Date(
      posts
        .filter((post) => post.categorySlug === category.slug)
        .map((post) => post.updated)
        .sort()
        .at(-1) || "2026-12-16"
    ),
    changeFrequency: "weekly",
    priority: 0.8
  }));
  const postPages = posts.map((post) => ({
    url: base + "/blog/" + post.slug,
    lastModified: new Date(post.updated),
    changeFrequency: "weekly",
    priority: 0.9,
    images: (post.images || []).map((image) => (image.src.startsWith("http") ? image.src : base + image.src).split("?")[0])
  }));
  return [...staticPages, ...categoryPages, ...postPages];
}
