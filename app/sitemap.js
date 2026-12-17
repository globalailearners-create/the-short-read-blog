import { categories, posts, site } from "../lib/posts";

export default function sitemap() {
  const base = site.url.replace(/\/$/, "");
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
    lastModified: new Date("2026-12-16"),
    changeFrequency: path === "" ? "daily" : "monthly",
    priority: path === "" ? 1 : 0.5
  }));
  const categoryPages = categories.map((category) => ({
    url: base + "/category/" + category.slug,
    lastModified: new Date("2026-12-16"),
    changeFrequency: "weekly",
    priority: 0.8
  }));
  const postPages = posts.map((post) => ({
    url: base + "/blog/" + post.slug,
    lastModified: new Date(post.updated),
    changeFrequency: "weekly",
    priority: 0.9
  }));
  return [...staticPages, ...categoryPages, ...postPages];
}
