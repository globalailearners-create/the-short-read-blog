import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "../../../components/ArticleCard";
import { categories, getCategory, postsByCategory } from "../../../lib/posts";
import { pageMetadata } from "../../../lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  const categoryPosts = postsByCategory(slug);
  const firstPost = categoryPosts[0];
  let description = category.intro.split(". ")[0] + ".";
  if (description.length < 90) description += " Browse checked guides, tables and checklists in this section.";
  if (description.length > 140) description = description.slice(0, 140).replace(/\s+\S*$/, "") + ".";
  return pageMetadata({
    title: category.name + " Guides and Practical Answers",
    description,
    path: "/category/" + category.slug,
    image: firstPost ? firstPost.images[0].src : "/images/pages/home.webp",
    imageAlt: firstPost ? firstPost.images[0].alt : category.name + " guides",
    robots: categoryPosts.length < 3 ? { index: false, follow: true } : { index: true, follow: true }
  });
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
      <h2>{category.name} guides</h2>
      <div className="articleGrid">
        {categoryPosts.map((post, index) => (
          <ArticleCard key={post.slug} post={post} priority={index === 0} />
        ))}
      </div>
    </div>
  );
}
