import { posts, site } from "../lib/posts";

export default function sitemap() {
  const base = site.url.replace(/\/$/, "");
  const seen = new Set();
  const latestUpdate = posts.map((post) => post.updated).sort().at(-1);
  const homepage = {
    url: base,
    lastModified: new Date(latestUpdate),
    changeFrequency: "daily",
    priority: 1
  };
  seen.add(homepage.url);
  const postPages = [];
  for (const post of posts) {
    const url = base + "/blog/" + post.slug;
    if (!post.slug || seen.has(url)) continue;
    seen.add(url);
    postPages.push({
      url,
      lastModified: new Date(post.updated),
      changeFrequency: "weekly",
      priority: 0.9,
      images: [...new Set((post.images || []).map((image) => (image.src.startsWith("http") ? image.src : base + image.src).split("?")[0]))]
    });
  }
  return [homepage, ...postPages];
}
