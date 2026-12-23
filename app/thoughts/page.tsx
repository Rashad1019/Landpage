import type { Metadata } from "next";
import { ThoughtCard } from "../components/ThoughtCard";
import { listPosts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Thoughts",
};

export default async function ThoughtsPage() {
  const thoughts = await listPosts("thought");

  return (
    <div className="page-shell">
      <p className="kicker">Short notes</p>
      <h1 className="page-title">Thoughts</h1>
      <p className="page-lead">Brief observations, kept in the order they were written.</p>
      {thoughts.length === 0 ? (
        <div className="empty">No thoughts published yet.</div>
      ) : (
        <div className="thought-list">
          {thoughts.map((post) => (
            <ThoughtCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
