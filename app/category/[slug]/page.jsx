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
  return {
    title: category.name + " Short Reads",
    description:
      category.intro,
    alternates: { canonical: "/category/" + category.slug },
    openGraph: {
      title: category.name + " | The Short Read",
      description: "Short valuable " + category.name + " articles with clear answers.",
      url: site.url + "/category/" + category.slug,
      siteName: site.name,
      type: "website"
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
