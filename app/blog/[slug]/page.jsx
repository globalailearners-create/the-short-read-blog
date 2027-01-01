import Link from "next/link";
import { notFound } from "next/navigation";
import Faq from "../../../components/Faq";
import RelatedPosts from "../../../components/RelatedPosts";
import SafeImage from "../../../components/SafeImage";
import { formatDate, getPost, posts, relatedPosts, site } from "../../../lib/posts";


const postTables = {
  "gold-rate-today": { title: "Gold units at a glance, checked 27 December 2026", headers: ["Unit", "What to check"], rows: [["Troy ounce", "World price near 3637 dollars"], ["Gram", "About 117 dollars, ounce price divided by 31.1"], ["Tola", "11.66 grams, used in Pakistan and India"], ["Making charges", "Always extra, ask before buying"]] },
  "silver-price-today": { title: "Silver units at a glance, checked 27 December 2026", headers: ["Unit", "What to check"], rows: [["Troy ounce", "World price near 42.6 dollars"], ["Gram", "About 1.37 dollars"], ["Kilogram", "About 1370 dollars"], ["Sterling 925", "92.5 percent pure silver"]] },
  "chatgpt-vs-gemini-vs-claude": { title: "Which AI for which job", headers: ["Job", "Start with"], rows: [["All round help and images", "ChatGPT"], ["Careful writing and long documents", "Claude"], ["Gmail, Docs and YouTube", "Gemini"], ["Lowest paid tier", "Check current plans before paying"]] },
  "best-ai-for-writing": { title: "Best AI writing pick by job", headers: ["Job", "Start with"], rows: [["Long drafting", "Claude"], ["Fast drafts and ideas", "ChatGPT"], ["Grammar and clarity", "Grammarly"], ["Marketing copy", "Jasper or ChatGPT"]] },
  "best-ai-for-coding": { title: "Best AI coding pick by workflow", headers: ["Workflow", "Start with"], rows: [["Autocomplete in your editor", "GitHub Copilot"], ["Whole tasks in terminal", "Claude Code"], ["AI first editor", "Cursor"], ["Free start", "Copilot free plan or Cline"]] },
  "gta-6-price": { title: "GTA 6 price by edition, checked 16 December 2026", headers: ["Edition", "US price"], rows: [["Standard", "79.99 dollars"], ["Ultimate", "99.99 dollars"], ["Ultimate upgrade", "20 dollars"], ["PC", "No price, not announced"]] },
  "gta-6-pc-release": { title: "GTA 6 PC status, checked 16 December 2026", headers: ["Question", "Status"], rows: [["On PC now", "No, confirmed"], ["PC date announced", "No, confirmed"], ["Early 2027 report", "Reported, not official"], ["PC download offers", "Fake, avoid"]] },
  "gemini-vs-chatgpt": { title: "Gemini vs ChatGPT by job, checked 18 December 2026", headers: ["Job", "Start with"], rows: [["Writing and everyday help", "ChatGPT first, Gemini close test"], ["Coding", "Test both on your own bug"], ["Research and study", "Gemini for Google files, ChatGPT for mixed tasks"], ["Images and voice", "ChatGPT first"], ["Video and Android", "Gemini first, check plan and region"], ["Price and free plan", "Check official pricing before paying"]] },
  "is-instagram-down-today": { title: "Instagram down check, checked 18 December 2026", headers: ["Sign", "Likely meaning"], rows: [["Downdetector reports spike fast", "Possible wider outage, wait"], ["Works on mobile data only", "WiFi or provider problem"], ["Works with VPN off", "VPN route problem"], ["Only one account fails", "Account warning or limit"], ["Feed works, actions blocked", "Temporary account restriction"]] },
  "best-free-ai-tools-for-students": { title: "Student AI deals, checked 18 December 2026", headers: ["Tool", "Student offer", "Watch out"], rows: [["Google AI Pro", "Free year for eligible United States students", "Redeem by 31 December 2026"], ["Google AI Plus", "Available in more than 140 markets", "Check local student terms"], ["GitHub Copilot Student", "Free for verified student developers", "School proof required"], ["Perplexity Education Pro", "Listed at 10 dollars for eligible students", "Confirm current price"], ["ChatGPT", "Student offer closed 31 October", "Free plan still useful"], ["Claude", "No individual student discount found", "Check official pricing"]] },
  "ai-answering-service-cost": { title: "AI answering cost models, checked 18 December 2026", headers: ["Model", "Best for", "Risk"], rows: [["Per minute", "Low or uneven call volume", "Long calls raise the bill"], ["Per call", "Similar short calls", "Spam calls may count"], ["Flat monthly", "Steady volume and after hours cover", "Caps and overage rates"], ["Setup fee", "Scripts, booking and integrations", "Paid change work later"], ["Human handoff", "Urgent or high value calls", "Transfer rules must be tested"]] },
  "best-crm-for-small-business": { title: "Best CRM pick by job, checked 18 December 2026", headers: ["Business type", "Start with", "Check first"], rows: [["Solo owner", "Simple free CRM plan", "Mobile app and reminders"], ["Sales team", "HubSpot, Pipedrive or Zoho CRM pilot", "Pipeline, reports, permissions"], ["Automation heavy firm", "CRM with workflow automation", "Run limits and seat pricing"], ["Marketing plus sales", "HubSpot style all in one stack", "Renewal pricing"], ["Broad business apps", "Zoho style app suite", "Import and export quality"]] },
  "return-christmas-gift-without-receipt-2026": { title: "Return without a receipt, checked 26 December 2026", headers: ["Store", "Bring", "You usually get"], rows: [["Walmart", "Government photo ID", "Exchange or Walmart gift card"], ["Target", "Government ID", "Merchandise return card, in store only"], ["Best Buy", "Photo ID and email may be asked", "Store credit, may be limited or denied"], ["Any store", "Card, app barcode or order number", "Normal refund route if purchase is found"]] },
  "tamiflu-after-48-hours-flu-2026": { title: "Flu medicine timing, CDC guidance checked 26 December 2026", headers: ["Situation", "Action"], rows: [["Within 2 days, not higher risk", "Clinician can consider antiviral treatment"], ["Higher risk, any day", "Call a clinician today"], ["Severe or getting worse", "Seek care today, do not wait for a test"], ["Breathing trouble or confusion", "Urgent care now"]] },
  "social-security-cola-2027-january-payment-calculator": { title: "January 2027 payment dates, checked 26 December 2026", headers: ["Group", "First payment with 3.6 percent COLA"], rows: [["SSI", "31 December 2026"], ["Birthday 1 to 10", "13 January 2027"], ["Birthday 11 to 20", "20 January 2027"], ["Birthday 21 to 31", "27 January 2027"], ["Gross benefit 2000 dollars", "Rise of 72 dollars before deductions"]] },
  "how-to-sleep-better": { title: "Sleep numbers that matter, checked 27 December 2026", headers: ["Habit", "Target"], rows: [["Sleep for adults", "7 or more hours"], ["Wake time", "Same time every day"], ["Caffeine cutoff", "About 8 hours before bed"], ["Screens", "Off 30 minutes before bed"], ["Bedroom", "Quiet, dark and cool"]] },
  "save-money-on-groceries": { title: "Grocery leaks and fixes, checked 27 December 2026", headers: ["Leak", "Fix"], rows: [["Food thrown away", "Use first list and first in first out"], ["Impulse snacks", "List plus eat before shopping"], ["Name brand staples", "Store brand, compare unit price"], ["Big pack waste", "Smaller pack if you cannot finish it"], ["Daily top up trips", "One weekly shop with five dinners planned"]] },
  "flu-symptoms-2026": { title: "Flu at a glance, checked 30 December 2026", headers: ["Question", "Answer", "Source named"], rows: [["How fast does flu start?", "Suddenly, fever and body aches within a day", "CDC flu guidance"], ["How long does flu last?", "About a week for many people, cough can linger", "CDC and NHS flu advice"], ["When are you contagious?", "From 1 day before symptoms to 5 to 7 days after", "CDC flu guidance"], ["Antiviral clock", "Best within 48 hours of first symptom", "CDC guidance checked 26 December 2026"], ["Warning signs", "Trouble breathing, chest pain, confusion, dehydration", "CDC flu guidance"]] }
};

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = site.url + "/blog/" + post.slug;
  return {
    title: { absolute: post.title },
    description: post.metaDescription,
    keywords: [post.primaryKeyword, ...post.secondaryKeywords],
    authors: [{ name: post.author || site.author }],
    alternates: { canonical: url },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.metaDescription,
      url,
      siteName: site.name,
      locale: "en_US",
      publishedTime: post.published,
      modifiedTime: post.updated,
      authors: [post.author || site.author],
      section: post.category,
      tags: [post.primaryKeyword, ...post.secondaryKeywords],
      images: [{ url: post.images[0].src.startsWith("http") ? post.images[0].src : site.url + post.images[0].src, width: post.images[0].width || 1200, height: post.images[0].height || 675, alt: post.images[0].alt }]
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.metaDescription,
      images: [{ url: post.images[0].src.startsWith("http") ? post.images[0].src : site.url + post.images[0].src, alt: post.images[0].alt }]
    }
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = relatedPosts(post);
  const next = getPost(post.nextRead);
  const url = site.url + "/blog/" + post.slug;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.metaDescription,
        image: post.images.map((image) => image.src),
        datePublished: post.published,
        dateModified: post.updated,
        author: { "@type": "Person", name: post.author || site.author, url: site.url + "/about" },
        publisher: { "@type": "Organization", name: site.name },
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        url,
        articleSection: post.category,
        inLanguage: "en",
        isAccessibleForFree: true,
        keywords: [post.primaryKeyword, ...post.secondaryKeywords].join(", ")
      },
      {
        "@type": "FAQPage",
        mainEntity: post.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a }
        }))
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          {
            "@type": "ListItem",
            position: 2,
            name: post.category,
            item: site.url + "/category/" + post.categorySlug
          },
          { "@type": "ListItem", position: 3, name: post.title, item: url }
        ]
      }
    ]
  };
  return (
    <div className="articleLayout">
    <article className="articlePage">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> /{" "}
        <Link href={"/category/" + post.categorySlug}>{post.category}</Link> / {post.title}
      </nav>
      <p className="kicker">
        <Link href={"/category/" + post.categorySlug}>{post.category}</Link>
        <span>{post.series}</span>
        <span>{post.readTime}</span>
      </p>
      <h1>{post.title}</h1>
      <p className="standfirst">{post.summary}</p>
      <div className="byline">
        <span>By <Link href="/about">{post.author || site.author}</Link>, student editor, researched from official sources</span>
        <span>Published {formatDate(post.published)}</span>
        {post.updated && post.updated !== post.published && <span>Updated {formatDate(post.updated)}</span>}
      </div>
      <SafeImage image={post.images[0]} priority className="heroImage" />
      <p className="directAnswer">{post.directAnswer}</p>
      {postTables[post.slug] && (
        <section className="tableBox" aria-label={postTables[post.slug].title}>
          <h2>{postTables[post.slug].title}</h2>
          <table>
            <thead><tr>{postTables[post.slug].headers.map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{postTables[post.slug].rows.map((row) => <tr key={row.join("-")}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
          </table>
        </section>
      )}
      <div className="articleBody">
        {post.sections.map((section, index) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {index === 0 && post.images[1] && <SafeImage image={post.images[1]} />}
            {index === 1 && post.images[2] && <SafeImage image={post.images[2]} />}
            {index === 2 && post.images[3] && <SafeImage image={post.images[3]} />}
          </section>
        ))}
        <section className="checklist" aria-labelledby="checklistTitle">
          <h2 id="checklistTitle">{post.checklistTitle}</h2>
          <ul>
            {post.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>Bookmark this page and return when prices, tools or game news change.</p>
        </section>
        <div className="adSlot" aria-label="Advertisement space reserved">
          Advertisement space reserved. Ads load here after approval without moving the page.
        </div>
        <Faq items={post.faq} />
        <section className="sources" aria-labelledby="sourcesTitle">
          <h2 id="sourcesTitle">Sources checked</h2>
          <ul>
            {post.sources.map((source) => (
              <li key={source}>{source}</li>
            ))}
          </ul>
          <p>
            What changed in this update: prices, dates and product details were checked on{" "}
            {formatDate(post.updated)}. Older claims were removed where they no longer held.
          </p>
        </section>
        <section className="seriesBox">
          <h2>One open question</h2>
          <p>{post.openQuestion}</p>
          {next && (
            <p>
              Next read: <Link href={"/blog/" + next.slug}>{next.title}</Link>
            </p>
          )}
        </section>
      </div>
      <RelatedPosts posts={related} />
    </article>
    <aside className="stickyRail" aria-label="Next read and related posts">
      {next && (
        <section className="railBox">
          <p className="kicker"><span>Next read</span></p>
          <p className="railHeading"><Link href={"/blog/" + next.slug}>{next.title}</Link></p>
          <p>{next.summary}</p>
          <Link className="readLink" href={"/blog/" + next.slug}>Read {next.title}</Link>
        </section>
      )}
      <section className="railBox">
        <p className="kicker"><span>Keep reading</span></p>
        <ul className="railList">
          {related.map((item) => (
            <li key={item.slug}>
              <Link href={"/blog/" + item.slug}>{item.title}</Link>
              <span>{item.category} · {item.readTime}</span>
            </li>
          ))}
        </ul>
      </section>
      <div className="adSlot railAd" aria-label="Advertisement space reserved">
        Advertisement space reserved.
      </div>
    </aside>
    </div>
  );
}
