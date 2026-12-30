import Link from "next/link";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata({
  title: "About The Short Read and Editorial Promise",
  description: "Learn who edits The Short Read, how articles are researched, how sources are checked and what readers can expect from every guide.",
  path: "/about",
  image: "/images/pages/about.webp",
  imageAlt: "About The Short Read and Editorial Promise"
});

export default function Page() {
  return (
    <div className="narrow infoPage">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / About Us
      </nav>
      <p className="kicker">The Short Read</p>
      <h1>About Us</h1>
      <p className="meta">Updated 26 December 2026</p>
      <h2>What The Short Read is</h2>
      <p>The Short Read publishes short valuable articles on money, AI tools, gaming, health, home life and food. Each page answers one clear question, gives a checklist worth saving, and links to the next useful read.</p>
      <p>The site has no signup and no newsletter. Readers return because prices, tools and game news are updated, not because an inbox is filled.</p>
      <h2>How articles are made</h2>
      <p>Topics come from real searches people type, including gold rate today, GTA 6 price, ChatGPT vs Gemini vs Claude, flu symptoms and how to sleep better. Claims are checked against named sources, dated, and corrected when facts change.</p>
      <p>Contact email: globalailearners@gmail.com. Each Short Read guide is written for this website and is not copied from another edition.</p><h2>Editor</h2><p>Syed Owais Ali is the editor of The Short Read. He researches official sources, checks dates and prices, and writes short practical guides. Health and money articles are general information, not personal advice.</p><h2>Our promise</h2><p>Answer first. Named sources. Dates checked. Tables where comparison helps. Corrections when facts change. No copied posts across our websites. Each story is assigned to one website with its own angle and pictures.</p>
      <h2>What readers can expect</h2>
      <p>Direct answers at the top. Plain words. Pictures with captions and credits. Sources named. No fake statistics, fake reviews or ranking promises.</p>
      <p>Money and health pages are general information. They are not personal financial or medical advice.</p>
      <p>
        Read next: <Link href="/">Latest short reads</Link> · <Link href="/about">About Us</Link> · 
        <Link href="/privacy">Privacy Policy</Link> · <Link href="/contact">Contact</Link>
      </p>
    </div>
  );
}
