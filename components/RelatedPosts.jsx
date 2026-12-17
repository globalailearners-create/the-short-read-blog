import ArticleCard from "./ArticleCard";

export default function RelatedPosts({ posts }) {
  return (
    <section className="related" aria-labelledby="relatedTitle">
      <h2 id="relatedTitle">Keep reading</h2>
      <div className="relatedList">
        {posts.map((post) => (
          <ArticleCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
