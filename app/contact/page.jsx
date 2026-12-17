import Link from "next/link";

export const metadata = {
  title: "Contact",
  description: "Contact The Short Read for corrections, source updates, image credit questions and business enquiries.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | The Short Read",
    description: "Contact The Short Read for corrections, source updates, image credit questions and business enquiries.",
    type: "website"
  }
};

export default function Page() {
  return (
    <div className="narrow infoPage">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / Contact
      </nav>
      <p className="kicker">The Short Read</p>
      <h1>Contact</h1>
      <p className="meta">Updated 16 December 2026</p>
      <h2>Contact The Short Read</h2>
      <p>Contact email placeholder: replace this line with the real contact email before publishing. Website: https://the-short-read-blog.vercel.app.</p>
      <p>For corrections, include the article title, the exact claim, and a reliable source showing the correct fact. Correction requests with evidence are reviewed first.</p>
      <h2>What to send</h2>
      <p>Send source updates for prices, product details, health guidance and game news. Send image credit questions with the page address and picture caption.</p>
      <p>Do not send passwords, payment details or private medical or financial records by email.</p>
      <p>
        Read next: <Link href="/">Latest short reads</Link> · <Link href="/about">About Us</Link> · 
        <Link href="/contact">Contact</Link>
      </p>
    </div>
  );
}
