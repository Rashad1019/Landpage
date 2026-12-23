import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeletePost } from "../../components/DeletePost";
import { PostText } from "../../components/PostText";
import { formatDate, getPost, readingMinutes } from "@/lib/posts";
import { canEditPost, readViewer } from "@/lib/viewer";

export const dynamic = "force-dynamic";

type ReadPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: ReadPageProps): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);
  return { title: post?.title ?? "Piece" };
}

export default async function ReadPage({ params }: ReadPageProps) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();

  const viewer = await readViewer(await headers());
  const editable = canEditPost(viewer, post);

  return (
    <article className={`page-shell reading ${post.kind === "thought" ? "thought-reading" : ""}`}>
      <p className="meta">
        <span className="kind">{post.kind === "essay" ? "Essay" : "Thought"}</span>
        <span>{formatDate(post.created_at)}</span>
        {post.kind === "essay" ? <span>{readingMinutes(post.body)} min read</span> : null}
        {post.is_sample ? <span className="sample-tag">Sample</span> : null}
      </p>
      <h1>{post.title}</h1>
      {post.is_sample ? (
        <p className="banner">This is a sample piece. Delete it when your own writing is ready.</p>
      ) : null}
      <PostText body={post.body} />
      <div className="toolbar">
        <Link className="button button-secondary" href={post.kind === "essay" ? "/essays" : "/thoughts"}>
          Back to {post.kind === "essay" ? "essays" : "thoughts"}
        </Link>
        {editable ? (
          <>
            <Link className="button button-primary" href={`/write?edit=${post.id}`}>
              Edit
            </Link>
            <DeletePost id={post.id} kind={post.kind} />
          </>
        ) : null}
      </div>
    </article>
  );
}
