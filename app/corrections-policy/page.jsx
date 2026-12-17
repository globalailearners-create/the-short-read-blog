import Link from "next/link";

export const metadata = {
  title: "Corrections Policy",
  description: "Corrections Policy for The Short Read, including how errors are reported, checked and updated on articles.",
  alternates: { canonical: "/corrections-policy" },
  openGraph: {
    title: "Corrections Policy | The Short Read",
    description: "Corrections Policy for The Short Read, including how errors are reported, checked and updated on articles.",
    type: "website"
  }
};

export default function Page() {
  return (
    <div className="narrow infoPage">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / Corrections Policy
      </nav>
      <p className="kicker">The Short Read</p>
      <h1>Corrections Policy</h1>
      <p className="meta">Updated 16 December 2026</p>
      <h2>How corrections work</h2>
      <p>When a factual error is confirmed, the article is corrected and the updated date changes. Important changes are noted on the page in plain words.</p>
      <p>Small spelling or formatting fixes may be made without a public note. Claims about price, health, safety or product availability receive a visible update note.</p>
      <h2>Report an error</h2>
      <p>Use the Contact page and include the article title, exact claim and a reliable source. Contact email placeholder: replace before publishing.</p>
      <p>We do not remove accurate information because it is unpopular. We correct information when evidence shows it is wrong or out of date.</p>
      <p>
        Read next: <Link href="/">Latest short reads</Link> · <Link href="/about">About Us</Link> · 
        <Link href="/contact">Contact</Link>
      </p>
    </div>
  );
}
