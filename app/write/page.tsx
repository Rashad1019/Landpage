import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { WriteForm } from "../components/WriteForm";
import { getPost, isPostKind, type PostKind } from "@/lib/posts";
import { canEditPost, readViewer } from "@/lib/viewer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Write",
};

type WritePageProps = {
  searchParams: Promise<{ kind?: string; edit?: string }>;
};

export default async function WritePage({ searchParams }: WritePageProps) {
  const params = await searchParams;
  const viewer = await readViewer(await headers());
  const initialKind: PostKind = isPostKind(params.kind) ? params.kind : "essay";
  const editing = params.edit ? await getPost(params.edit) : null;

  return (
    <div className="page-shell">
      <p className="kicker">The desk</p>
      <h1 className="page-title">{editing ? "Revise a piece" : "Write"}</h1>
      <p className="page-lead">
        Choose an essay or a thought, give it a title, and publish it to the desk.
      </p>

      {!viewer.signedIn ? (
        <div className="banner">Sign in to publish on this desk.</div>
      ) : viewer.simulated ? (
        <p className="banner">
          This local preview is signed in as a simulated viewer, not a real account. Publishing here
          stays on this machine until the desk is published.
        </p>
      ) : null}

      {editing && !canEditPost(viewer, editing) ? (
        <div className="empty">
          This piece cannot be edited from the current session.{" "}
          <Link href={`/read/${editing.id}`}>Return to the piece</Link>.
        </div>
      ) : !viewer.signedIn || !viewer.canWrite ? (
        <div className="empty">
          {viewer.signedIn && viewer.stage === "preview"
            ? "Preview sessions can read the desk. Publish from the live desk."
            : "Writing is available to the signed-in author."}
        </div>
      ) : params.edit && !editing ? (
        <div className="empty">That piece is no longer on the desk.</div>
      ) : (
        <>
          {viewer.name ? <p className="hint">Writing as {viewer.name}.</p> : null}
          <WriteForm initialKind={editing?.kind ?? initialKind} post={editing ?? undefined} />
        </>
      )}
    </div>
  );
}
