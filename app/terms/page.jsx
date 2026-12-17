import Link from "next/link";

export const metadata = {
  title: "Terms and Conditions",
  description: "Terms and Conditions for using The Short Read, including content use, liability, comments and changes.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms and Conditions | The Short Read",
    description: "Terms and Conditions for using The Short Read, including content use, liability, comments and changes.",
    type: "website"
  }
};

export default function Page() {
  return (
    <div className="narrow infoPage">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / Terms and Conditions
      </nav>
      <p className="kicker">The Short Read</p>
      <h1>Terms and Conditions</h1>
      <p className="meta">Updated 16 December 2026</p>
      <h2>Using this website</h2>
      <p>By reading The Short Read, you agree to use the site lawfully and not to harm the site, its readers or its services. Do not attempt to break security, scrape at abusive volume, or submit harmful code.</p>
      <p>Content is provided for general information. Prices, product details, health guidance and game news can change after publication.</p>
      <h2>Content and ownership</h2>
      <p>Articles, design and original text belong to The Short Read unless a source or image credit says otherwise. Short quotations with clear credit and a link are welcome. Copying full articles is not allowed.</p>
      <p>Images are used from licensed sources with credits where required. Trademarks belong to their owners.</p>
      <h2>Liability</h2>
      <p>We work to keep information accurate and dated, but we cannot promise that every page is complete or current at the moment you read it. Decisions based on money, health or product information remain your responsibility.</p>
      <p>To the fullest extent allowed by law, The Short Read is not liable for losses arising from use of the site or reliance on its content. Country placeholder: replace with the governing country before publishing.</p>
      <h2>Changes</h2>
      <p>These terms may change as the site grows. Continued use after changes means you accept the updated terms.</p>
      <p>
        Read next: <Link href="/">Latest short reads</Link> · <Link href="/about">About Us</Link> · 
        <Link href="/contact">Contact</Link>
      </p>
    </div>
  );
}
