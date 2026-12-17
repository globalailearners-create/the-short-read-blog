import Link from "next/link";

export const metadata = {
  title: "Editorial Policy",
  description: "Editorial Policy for The Short Read, including topic choice, sourcing, updates, advertising separation and human review.",
  alternates: { canonical: "/editorial-policy" },
  openGraph: {
    title: "Editorial Policy | The Short Read",
    description: "Editorial Policy for The Short Read, including topic choice, sourcing, updates, advertising separation and human review.",
    type: "website"
  }
};

export default function Page() {
  return (
    <div className="narrow infoPage">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / Editorial Policy
      </nav>
      <p className="kicker">The Short Read</p>
      <h1>Editorial Policy</h1>
      <p className="meta">Updated 16 December 2026</p>
      <h2>How topics are chosen</h2>
      <p>Topics start from real searches and reader problems. A topic must have a clear question, a useful answer and a reason to return for updates.</p>
      <p>Trending words are not enough. If a claim cannot be checked, it is labelled as unconfirmed or left out.</p>
      <h2>Sourcing and review</h2>
      <p>Prices, dates and product details are checked against named sources and dated on the page. Health and money claims need stronger sources and plain limits.</p>
      <p>AI tools may help with outlines, summaries and checks. A human editor is responsible for facts, voice, structure and final publication.</p>
      <h2>Advertising separation</h2>
      <p>Advertising does not decide article conclusions. Sponsored material, if ever published, must be labelled clearly at the top of the page.</p>
      <p>Affiliate links, if ever used, must be disclosed before the reader clicks.</p>
      <p>
        Read next: <Link href="/">Latest short reads</Link> · <Link href="/about">About Us</Link> · 
        <Link href="/contact">Contact</Link>
      </p>
    </div>
  );
}
