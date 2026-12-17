import Link from "next/link";
import ArticleCard from "../components/ArticleCard";
import SafeImage from "../components/SafeImage";
import SearchBox from "../components/SearchBox";
import { formatDate, posts } from "../lib/posts";

export const metadata = {
  title: "The Short Read | Gold Rate, GTA 6 Price, AI Tools and Health Answers",
  description:
    "Short valuable articles on gold rate today, GTA 6 price, ChatGPT vs Gemini vs Claude, flu symptoms, sleep, groceries and home storage. Clear answers, updated often.",
  alternates: { canonical: "/" }
};

export default function HomePage() {
  const featured = posts[0];
  const startHere = [posts[0], posts[3], posts[6], posts[9], posts[2]];
  const weeklyPicks = [posts[1], posts[4], posts[7], posts[10], posts[11]];
  return (
    <div className="wrap">
      <section className="masthead">
        <h1>The Short Read</h1>
        <p>
          Short reads. Real answers. Prices, AI tools, games, health and home life explained
          in about three minutes, with updates worth bookmarking.
        </p>
      </section>

      <section className="todayStrip" aria-label="Today updates">
        <div>
          <strong>Gold today</strong>
          Near 3700 dollars an ounce. Last checked 16 December 2026.
        </div>
        <div>
          <strong>Silver today</strong>
          Near 43 dollars an ounce. Last checked 16 December 2026.
        </div>
        <div>
          <strong>Instagram check</strong>
          Is Instagram down today? Check fast before you reinstall.
        </div>
        <div>
          <strong>AI tool of the week</strong>
          Gemini vs ChatGPT, picked by job. Checked 18 December 2026.
        </div>
      </section>

      <article className="featured">
        <Link href={"/blog/" + featured.slug} aria-label={featured.title}>
          <SafeImage image={featured.images[0]} priority />
        </Link>
        <div>
          <p className="kicker">
            <Link href={"/category/" + featured.categorySlug}>{featured.category}</Link>
            <span>Featured story</span>
          </p>
          <h2>
            <Link href={"/blog/" + featured.slug}>{featured.title}</Link>
          </h2>
          <p>{featured.directAnswer}</p>
          <p className="meta">
            Updated {formatDate(featured.updated)} · {featured.readTime}
          </p>
          <Link className="readLink" href={"/blog/" + featured.slug}>
            Read article
          </Link>
        </div>
      </article>

      <SearchBox />

      <section className="section" aria-labelledby="latestTitle">
        <div className="sectionHead">
          <h2 id="latestTitle">Latest short reads</h2>
          <p className="meta">Updated {formatDate("2026-12-18")}</p>
        </div>
        <div className="articleGrid">
          {posts.slice(1).map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <section className="section twoCol" aria-label="Return visit picks">
        <div>
          <div className="sectionHead">
            <h2>Start here</h2>
          </div>
          <ol className="numberList">
            {startHere.map((post) => (
              <li key={post.slug}>
                <Link href={"/blog/" + post.slug}>{post.title}</Link>{" "}
                <span>{post.category}</span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <div className="sectionHead">
            <h2>Weekly picks</h2>
          </div>
          <ol className="numberList">
            {weeklyPicks.map((post) => (
              <li key={post.slug}>
                <Link href={"/blog/" + post.slug}>{post.title}</Link>{" "}
                <span>{post.series}</span>
              </li>
            ))}
          </ol>
          <p>Bookmark this page. Prices, game news and AI picks are refreshed here first.</p>
        </div>
      </section>

      <div className="adSlot" aria-label="Advertisement space reserved">
        Advertisement space reserved. Ads load here after approval without moving the page.
      </div>
    </div>
  );
}
