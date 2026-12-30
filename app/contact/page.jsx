import Link from "next/link";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata({
  title: "Contact The Short Read for Corrections",
  description: "Contact The Short Read for corrections, source updates, image credit questions and business enquiries with evidence attached.",
  path: "/contact",
  image: "/images/pages/contact.webp",
  imageAlt: "Contact The Short Read for Corrections"
});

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
      <p>Contact email: globalailearners@gmail.com. Use the email address above for corrections and source updates.</p>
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
