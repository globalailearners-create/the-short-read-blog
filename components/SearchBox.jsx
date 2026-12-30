"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { posts } from "../lib/posts";

export default function SearchBox() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return posts.filter((post) =>
      [post.title, post.category, post.primaryKeyword, post.summary]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [query]);
  return (
    <section className="searchBox" id="search" aria-labelledby="searchTitle">
      <p className="searchHeading" id="searchTitle">Search The Short Read</p>
      <label htmlFor="siteSearch">Search articles</label>
      <input
        id="siteSearch"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Try gold, GTA 6, sleep or AI writing"
      />
      {query && (
        <div className="searchResults" aria-live="polite">
          {results.length === 0 ? (
            <p>No article found yet. Try a shorter word.</p>
          ) : (
            results.map((post) => (
              <p key={post.slug}>
                <Link href={"/blog/" + post.slug}>{post.title}</Link>
                <span> {post.category}</span>
              </p>
            ))
          )}
        </div>
      )}
    </section>
  );
}
