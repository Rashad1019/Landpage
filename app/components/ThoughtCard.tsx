import Link from "next/link";
import { formatDate, type Post } from "@/lib/post-format";

export function ThoughtCard({ post }: { post: Post }) {
  return (
    <Link href={`/read/${post.id}`} className="thought-card">
      <p className="meta">
        <span className="kind">Thought</span>
        <span>{formatDate(post.created_at)}</span>
        {post.is_sample ? <span className="sample-tag">Sample</span> : null}
      </p>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
    </Link>
  );
}
