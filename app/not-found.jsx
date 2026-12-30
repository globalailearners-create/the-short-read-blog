import Link from "next/link";
import { pageMetadata } from "../lib/metadata";

export const metadata = {
  ...pageMetadata({
    title: "Page Not Found on The Short Read Website",
    description: "This page could not be found on The Short Read. Return home or start with a popular practical guide instead.",
    path: "/not-found",
    image: "/images/pages/not-found.webp",
    imageAlt: "Page not found on The Short Read"
  }),
  robots: { index: false, follow: true }
};

export default function NotFound() {
  return (
    <div className="narrow infoPage">
      <p className="kicker">Page not found</p>
      <h1>This page moved or never existed.</h1>
      <p>Try the homepage, search for a topic, or start with a popular short read.</p>
      <p>
        <Link href="/">Go to homepage</Link> · <Link href="/blog/gold-rate-today">Gold Rate Today</Link> ·{" "}
        <Link href="/blog/gta-6-price">GTA 6 Price</Link>
      </p>
    </div>
  );
}
