import SearchBox from "../../components/SearchBox";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata({
  title: "Search The Short Read Guides",
  description: "Search practical Short Read guides on money, AI tools, business software, games, health and home life.",
  path: "/search",
  image: "/images/pages/home.webp",
  imageAlt: "Search The Short Read guides",
  robots: { index: false, follow: true }
});

export default function SearchPage() {
  return (
    <div className="wrap section">
      <h1>Search The Short Read</h1>
      <p>Find a checked guide by topic, question or keyword.</p>
      <SearchBox />
    </div>
  );
}
