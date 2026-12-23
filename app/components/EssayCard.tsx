import Link from "next/link";
import { excerpt, formatDate, readingMinutes, type Post } from "@/lib/post-format";

export function EssayCard({ post }: { post: Post }) {
  return (
    <Link href={`/read/${post.id}`} className="essay-card">
      <p className="meta">
        <span className="kind">Essay</span>
        <span>{formatDate(post.created_at)}</span>
        <span>{readingMinutes(post.body)} min read</span>
        {post.is_sample ? <span className="sample-tag">Sample</span> : null}
      </p>
      <h3>{post.title}</h3>
      <p>{excerpt(post.body, 220)}</p>
    </Link>
  );
}
