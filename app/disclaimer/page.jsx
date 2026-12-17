import Link from "next/link";

export const metadata = {
  title: "Disclaimer",
  description: "Disclaimer for The Short Read covering money, health, product prices, external links and general information.",
  alternates: { canonical: "/disclaimer" },
  openGraph: {
    title: "Disclaimer | The Short Read",
    description: "Disclaimer for The Short Read covering money, health, product prices, external links and general information.",
    type: "website"
  }
};

export default function Page() {
  return (
    <div className="narrow infoPage">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / Disclaimer
      </nav>
      <p className="kicker">The Short Read</p>
      <h1>Disclaimer</h1>
      <p className="meta">Updated 16 December 2026</p>
      <h2>General information only</h2>
      <p>The Short Read publishes general information for education and everyday decisions. It is not personal financial advice, medical advice, legal advice or a promise of results.</p>
      <p>Gold, silver, product and game prices are labelled with a checked date and can change quickly. Confirm live prices with the seller or source before acting.</p>
      <h2>Health information</h2>
      <p>Health articles explain common symptoms and general care. They do not diagnose or treat any person. Seek qualified medical care for warning signs, severe symptoms or personal risk factors.</p>
      <h2>External links and ads</h2>
      <p>Outside links and advertisements are not endorsements unless clearly stated. Check seller terms, refund rules and product details before paying.</p>
      <p>No article guarantees search ranking, income, health outcomes or investment returns.</p>
      <p>
        Read next: <Link href="/">Latest short reads</Link> · <Link href="/about">About Us</Link> · 
        <Link href="/contact">Contact</Link>
      </p>
    </div>
  );
}
