import { site } from "./posts";

export function pageMetadata({ title, description, path, image, imageAlt, type = "website", robots }) {
  const url = site.url.replace(/\/$/, "") + path;
  const imageUrl = image.startsWith("http") ? image : site.url.replace(/\/$/, "") + image;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    ...(robots ? { robots } : {}),
    openGraph: {
      type,
      siteName: site.name,
      title,
      description,
      url,
      locale: "en_US",
      images: [{ url: imageUrl, width: 1600, height: 900, alt: imageAlt }]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: imageUrl, alt: imageAlt }]
    }
  };
}
