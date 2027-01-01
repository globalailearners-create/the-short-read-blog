import Link from "next/link";
import ArticleCard from "../components/ArticleCard";
import SafeImage from "../components/SafeImage";
import SearchBox from "../components/SearchBox";
import { formatDate, getPost, posts } from "../lib/posts";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata({
  title: "The Short Read Guides and Clear Answers",
  description: "Practical guides on money, AI tools, business software, games, health and home life with named sources and clear checklists.",
  path: "",
  image: "/images/pages/home.webp",
  imageAlt: "The Short Read guides and clear answers"
});

export default function HomePage() {
  const featured = getPost("best-free-ai-tools-for-students") || posts[0];
  const trending = [
    "best-free-ai-tools-for-students",
    "ai-answering-service-cost",
    "best-crm-for-small-business",
    "gemini-vs-chatgpt",
    "gold-rate-today",
    "is-instagram-down-today"
  ].map(getPost).filter(Boolean);
  const latest = [...posts].reverse();
  const startHere = [
    "best-free-ai-tools-for-students",
    "gemini-vs-chatgpt",
    "gold-rate-today",
    "gta-6-price",
    "how-to-sleep-better"
  ].map(getPost).filter(Boolean);
  const weeklyPicks = [
    "ai-answering-service-cost",
    "best-crm-for-small-business",
    "silver-price-today",
    "best-ai-for-coding",
    "save-money-on-groceries"
  ].map(getPost).filter(Boolean);
  return (
    <div className="wrap">
      <section className="hero">
        <div className="heroText">
          <p className="kicker"><span>Updated daily</span><span>Checked {formatDate(latest[0].updated)}</span></p>
          <h1>The Short Read</h1>
          <p className="heroLead">
            Real answers in about three minutes. Money prices, AI tools, business software,
            games, health and home life, checked against sources and updated when facts change.
          </p>
          <div className="heroActions">
            <Link className="heroButton" href={"/blog/" + featured.slug}>Read the student AI guide</Link>
            <Link className="heroGhost" href="/category/money">Money answers</Link>
            <Link className="heroGhost" href="/category/ai-and-tech">AI tools</Link>
          </div>
          <p className="meta">No signup. No newsletter. Clear verdicts, tables, checklists and sources.</p>
        </div>
        <Link className="heroMedia" href={"/blog/" + featured.slug} aria-label={featured.title}>
          <span className="srOnly">{featured.title}</span><SafeImage image={featured.images[0]} priority sizes="(max-width: 860px) calc(100vw - 32px), 520px" />
        </Link>
      </section>

      <section className="trendingStrip" aria-label="Trending now">
        <strong>Trending now</strong>
        <nav aria-label="Trending posts">
          {trending.map((post) => (
            <Link key={post.slug} href={"/blog/" + post.slug}>{post.primaryKeyword}</Link>
          ))}
        </nav>
      </section>

      <section className="todayStrip" aria-label="Deadline updates">
        <div>
          <strong><Link href="/blog/holiday-return-deadlines-by-store-2027">Return deadlines</Link></strong>
          Apple and Target windows close 8 January 2027. Best Buy and Amazon close 15 January 2027.
        </div>
        <div>
          <strong><Link href="/blog/social-security-cola-2027-january-payment-calculator">Social Security</Link></strong>
          January payments land 13, 20 or 27 January 2027 depending on your birth date.
        </div>
        <div>
          <strong><Link href="/blog/401k-hsa-limits-2027-calculator">401k and HSA limits</Link></strong>
          Set your January 2027 paycheck amount from the new yearly limits, not last year.
        </div>
        <div>
          <strong><Link href="/blog/energy-price-cap-january-2027-guide">UK energy cap</Link></strong>
          Typical dual fuel bill rises to 2,166 pounds a year from 1 January 2027.
        </div>
      </section>

      <article className="featured">
        <Link href={"/blog/" + featured.slug} aria-label={featured.title}>
          <span className="srOnly">{featured.title}</span><SafeImage image={featured.images[1]} priority sizes="(max-width: 860px) calc(100vw - 32px), 520px" />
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
            Read {featured.title}
          </Link>
        </div>
      </article>

      <section className="section" aria-labelledby="rpmTitle">
        <div className="sectionHead">
          <h2 id="rpmTitle">Money, AI tools and business</h2>
          <p className="meta">High value topics, plain answers</p>
        </div>
        <div className="topicGrid">
          <div>
            <h3><Link href="/category/money">Money</Link></h3>
            <p>Gold rate, silver price, grocery savings and CRM buying guides with checked dates.</p>
            <Link className="readLink" href="/blog/best-crm-for-small-business">Best CRM guide</Link>
          </div>
          <div>
            <h3><Link href="/category/ai-and-tech">AI tools</Link></h3>
            <p>Student deals, Gemini vs ChatGPT, writing and coding picks tested by real weekly jobs.</p>
            <Link className="readLink" href="/blog/best-free-ai-tools-for-students">Student AI deals</Link>
          </div>
          <div>
            <h3>Business</h3>
            <p>Answering services, missed call return and software costs for small firms that need every lead.</p>
            <Link className="readLink" href="/blog/ai-answering-service-cost">AI answering cost</Link>
          </div>
        </div>
      </section>

      <SearchBox />

      <section className="section" aria-labelledby="latestTitle">
        <div className="sectionHead">
          <h2 id="latestTitle">Latest short reads</h2>
          <p className="meta">Updated {formatDate(latest[0].updated)}</p>
        </div>
        <div className="articleGrid">
          {latest.map((post) => (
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
          <p>Bookmark this page. Prices, student deals, software costs and AI picks are refreshed here first.</p>
        </div>
      </section>

      <div className="adSlot" aria-label="Advertisement space reserved">
        Advertisement space reserved. Ads load here after approval without moving the page.
      </div>
    </div>
  );
}
