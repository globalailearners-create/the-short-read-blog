import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "../../../components/ArticleCard";
import { categories, getCategory, postsByCategory, site } from "../../../lib/posts";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  const description = category.intro.split(". ")[0] + ".";
  const firstPost = postsByCategory(slug)[0];
  return {
    title: category.name + " Short Reads",
    description,
    alternates: { canonical: "/category/" + category.slug },
    openGraph: {
      title: category.name + " | The Short Read",
      description,
      url: site.url + "/category/" + category.slug,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images: firstPost
        ? [{ url: firstPost.images[0].src, width: 1400, height: 900, alt: firstPost.images[0].alt }]
        : []
    },
    twitter: {
      card: "summary_large_image",
      title: category.name + " | The Short Read",
      description,
      images: firstPost ? [firstPost.images[0].src] : []
    }
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const categoryPosts = postsByCategory(slug);
  return (
    <div className="wrap section">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / {category.name}
      </nav>
      <div className="sectionHead">
        <h1>{category.name}</h1>
        <p className="meta">{categoryPosts.length} short reads</p>
      </div>
      <p>{category.intro}</p>
      <div className="articleGrid">
        {categoryPosts.map((post, index) => (
          <ArticleCard key={post.slug} post={post} priority={index === 0} />
        ))}
      </div>
    </div>
  );
}
