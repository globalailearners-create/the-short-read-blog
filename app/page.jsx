import Link from "next/link";
import ArticleCard from "../components/ArticleCard";
import SafeImage from "../components/SafeImage";
import SearchBox from "../components/SearchBox";
import { formatDate, getPost, posts } from "../lib/posts";

export const metadata = {
  title: "The Short Read | Gold Rate, AI Tools, Business Software and GTA 6 Answers",
  description:
    "Short valuable articles on gold rate today, best free AI tools for students, AI answering service cost, best CRM for small business, GTA 6 price and health answers.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "The Short Read",
    title: "The Short Read | Gold Rate, AI Tools, Business Software and GTA 6 Answers",
    description:
      "Short valuable articles on gold rate today, best free AI tools for students, AI answering service cost, best CRM for small business, GTA 6 price and health answers.",
    url: "https://the-short-read-blog.vercel.app",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=1400",
        width: 1400,
        height: 900,
        alt: "Gold rate today with gold necklace jewellery"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "The Short Read | Gold Rate, AI Tools, Business Software and GTA 6 Answers",
    description:
      "Short valuable articles on gold rate today, best free AI tools for students, AI answering service cost, best CRM for small business, GTA 6 price and health answers.",
    images: [
      "https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=1400"
    ]
  }
};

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
          <SafeImage image={featured.images[0]} priority />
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
          <strong><Link href="/blog/best-free-ai-tools-for-students">Student deadline</Link></strong>
          Google AI Pro student offer redeem by 31 December 2026 if eligible.
        </div>
        <div>
          <strong><Link href="/blog/ssi-january-payment-december-31-2026-budget">SSI payment</Link></strong>
          January SSI money arrives 31 December 2026. Budget the 32 day gap.
        </div>
        <div>
          <strong><Link href="/blog/fsa-carryover-guide-2026-plan-types">FSA deadline</Link></strong>
          Only 680 dollars can roll over after 31 December 2026, and only if your plan allows it.
        </div>
        <div>
          <strong><Link href="/blog/energy-price-cap-january-2027-guide">UK energy cap</Link></strong>
          Typical dual fuel bill rises to 2,166 pounds a year from 1 January 2027.
        </div>
      </section>

      <article className="featured">
        <Link href={"/blog/" + featured.slug} aria-label={featured.title}>
          <SafeImage image={featured.images[1]} priority />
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
