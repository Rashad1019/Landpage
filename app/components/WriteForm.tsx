"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { LIMITS, type Post, type PostKind } from "@/lib/post-format";

type WriteFormProps = {
  initialKind: PostKind;
  post?: Post;
};

export function WriteForm({ initialKind, post }: WriteFormProps) {
  const router = useRouter();
  const [kind, setKind] = useState<PostKind>(post?.kind ?? initialKind);
  const [title, setTitle] = useState(post?.title ?? "");
  const [body, setBody] = useState(post?.body ?? "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const bodyMax = kind === "essay" ? LIMITS.essayBody : LIMITS.thoughtBody;
  const remaining = useMemo(() => bodyMax - body.length, [body.length, bodyMax]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSaving(true);

    const response = await fetch(post ? `/api/posts/${post.id}` : "/api/posts", {
      method: post ? "PATCH" : "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ kind, title, body }),
    });

    const payload = (await response.json().catch(() => null)) as { id?: string; error?: string } | null;
    setSaving(false);

    if (!response.ok || !payload?.id) {
      setError(payload?.error || "The piece could not be saved.");
      return;
    }

    router.push(`/read/${payload.id}`);
    router.refresh();
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <div className="field">
        <span id="kind-label">Kind</span>
        <div className="kind-toggle" role="group" aria-labelledby="kind-label">
          <button type="button" aria-pressed={kind === "essay"} onClick={() => setKind("essay")}>
            Essay
          </button>
          <button type="button" aria-pressed={kind === "thought"} onClick={() => setKind("thought")}>
            Thought
          </button>
        </div>
      </div>

      <div className="field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          value={title}
          maxLength={LIMITS.title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="body">{kind === "essay" ? "Essay" : "Thought"}</label>
        <textarea
          id="body"
          name="body"
          value={body}
          maxLength={bodyMax}
          onChange={(event) => setBody(event.target.value)}
          required
        />
        <p className="hint">
          Separate paragraphs with a blank line. {remaining} characters left.
        </p>
      </div>

      {error ? <p className="form-error">{error}</p> : null}

      <div className="form-actions">
        <button className="button button-primary" type="submit" disabled={saving}>
          {saving ? "Saving…" : post ? "Save changes" : "Publish"}
        </button>
      </div>
    </form>
  );
}
