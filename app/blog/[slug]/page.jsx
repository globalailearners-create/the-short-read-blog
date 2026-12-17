import Link from "next/link";
import { notFound } from "next/navigation";
import Faq from "../../../components/Faq";
import RelatedPosts from "../../../components/RelatedPosts";
import SafeImage from "../../../components/SafeImage";
import { formatDate, getPost, posts, relatedPosts, site } from "../../../lib/posts";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = site.url + "/blog/" + post.slug;
  return {
    title: post.title,
    description: post.metaDescription,
    keywords: [post.primaryKeyword, ...post.secondaryKeywords],
    authors: [{ name: post.author }],
    alternates: { canonical: "/blog/" + post.slug },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.metaDescription,
      url,
      siteName: site.name,
      locale: "en_US",
      publishedTime: post.published,
      modifiedTime: post.updated,
      authors: [post.author],
      section: post.category,
      tags: [post.primaryKeyword, ...post.secondaryKeywords],
      images: [{ url: post.images[0].src, width: 1400, height: 900, alt: post.images[0].alt }]
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.metaDescription,
      images: [post.images[0].src]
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
        author: { "@type": "Organization", name: post.author },
        publisher: { "@type": "Organization", name: site.name },
        mainEntityOfPage: url,
        articleSection: post.category,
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
    <article className="narrow articlePage">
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
        <span>By {post.author}</span>
        <span>Published {formatDate(post.published)}</span>
        <span>Updated {formatDate(post.updated)}</span>
      </div>
      <SafeImage image={post.images[0]} priority className="heroImage" />
      <p className="directAnswer">{post.directAnswer}</p>
      <div className="articleBody">
        {post.sections.map((section, index) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {index === 0 && <SafeImage image={post.images[1]} />}
            {index === 1 && (
              <div className="picturePair">
                <SafeImage image={post.images[2]} />
                <SafeImage image={post.images[3]} />
              </div>
            )}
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
  );
}
