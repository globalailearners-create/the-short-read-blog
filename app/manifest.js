import { site } from "../lib/posts";

export default function manifest() {
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#173f35",
    lang: "en",
    categories: ["news", "education", "lifestyle"]
  };
}
