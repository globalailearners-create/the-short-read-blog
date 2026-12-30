import Link from "next/link";
import { categories, getPost, site } from "../lib/posts";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerGrid">
        <div>
          <p className="footerBrand">{site.name}</p>
          <p>Short reads. Real answers. Updated often.</p>
          <p>No signup. No newsletter. Just useful pages worth bookmarking.</p>
        </div>
        <nav aria-label="Categories">
          <p className="footerHeading">Sections</p>
          {categories.map((category) => (
            <Link key={category.slug} href={"/category/" + category.slug}>
              {category.name}
            </Link>
          ))}
        </nav>
        <nav aria-label="Trending now">
          <p className="footerHeading">Trending now</p>
          {["flu-contagious-period-2026-timeline", "return-christmas-gift-without-receipt-2026", "social-security-cola-2027-january-payment-calculator", "gold-rate-today"].map((slug) => {
            const post = getPost(slug);
            return post ? (
              <Link key={slug} href={"/blog/" + slug}>{post.title}</Link>
            ) : null;
          })}
        </nav>
        <nav aria-label="Essential pages">
          <p className="footerHeading">Essential</p>
          <Link href="/about">About Us</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms and Conditions</Link>
          <Link href="/cookie-policy">Cookie Policy</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/editorial-policy">Editorial Policy</Link>
          <Link href="/corrections-policy">Corrections Policy</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
      <p className="copyright">Copyright 2026 The Short Read. Prices and product details can change. Check the source before you act.</p>
    </footer>
  );
}
