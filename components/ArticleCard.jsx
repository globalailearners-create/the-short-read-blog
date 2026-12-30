import Link from "next/link";
import SafeImage from "./SafeImage";
import { formatDate } from "../lib/posts";

export default function ArticleCard({ post, priority = false }) {
  return (
    <article className="articleRow">
      <Link href={"/blog/" + post.slug} className="rowImage" aria-label={post.title}>
        <span className="srOnly">{post.title}</span><SafeImage image={post.images[0]} priority={priority} sizes="(max-width: 760px) calc(100vw - 32px), (max-width: 1120px) 46vw, 520px" />
      </Link>
      <div className="rowText">
        <p className="kicker">
          <Link href={"/category/" + post.categorySlug}>{post.category}</Link>
          <span>{post.readTime}</span>
        </p>
        <h3>
          <Link href={"/blog/" + post.slug}>{post.title}</Link>
        </h3>
        <p>{post.summary}</p>
        <p className="meta">
          Updated {formatDate(post.updated)} · {post.series}
        </p>
        <Link className="readLink" href={"/blog/" + post.slug}>
          Read {post.title}
        </Link>
      </div>
    </article>
  );
}
