import Link from "next/link";
import { EssayCard } from "./components/EssayCard";
import { ThoughtCard } from "./components/ThoughtCard";
import { listPosts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const posts = await listPosts();
  const essays = posts.filter((post) => post.kind === "essay").slice(0, 4);
  const thoughts = posts.filter((post) => post.kind === "thought").slice(0, 5);

  return (
    <div className="page-shell">
      <section className="hero">
        <div>
          <p className="kicker">Essays and notes</p>
          <h1>A quiet desk for finished essays and passing thoughts.</h1>
          <p className="hero-copy">
            Publish longer arguments when they are ready, and keep the shorter observations that do
            not need a thesis.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/write?kind=essay">
              Write an essay
            </Link>
            <Link className="button button-secondary" href="/write?kind=thought">
              Leave a thought
            </Link>
          </div>
        </div>
        <aside className="hero-aside">
          <h2>Two kinds of writing</h2>
          <p>
            Essays carry a title, a full argument, and room to breathe. Thoughts stay short, dated,
            and easy to scan from the rail.
          </p>
        </aside>
      </section>

      <div className="home-grid section">
        <section>
          <div className="section-head">
            <h2>Essays</h2>
            <Link href="/essays">All essays</Link>
          </div>
          {essays.length === 0 ? (
            <div className="empty">No essays yet. The first one can start on the Write page.</div>
          ) : (
            <div className="essay-list">
              {essays.map((post) => (
                <EssayCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </section>

        <section>
          <div className="section-head">
            <h2>Thoughts</h2>
            <Link href="/thoughts">All thoughts</Link>
          </div>
          {thoughts.length === 0 ? (
            <div className="empty">No thoughts yet. A sentence is enough to begin.</div>
          ) : (
            <div className="thought-list">
              {thoughts.map((post) => (
                <ThoughtCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
