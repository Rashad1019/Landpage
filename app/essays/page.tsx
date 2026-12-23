import type { Metadata } from "next";
import { EssayCard } from "../components/EssayCard";
import { listPosts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Essays",
};

export default async function EssaysPage() {
  const essays = await listPosts("essay");

  return (
    <div className="page-shell">
      <p className="kicker">Longer work</p>
      <h1 className="page-title">Essays</h1>
      <p className="page-lead">
        Pieces with a title, a shape, and enough room for the argument to finish.
      </p>
      {essays.length === 0 ? (
        <div className="empty">No essays published yet.</div>
      ) : (
        <div className="essay-list">
          {essays.map((post) => (
            <EssayCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
