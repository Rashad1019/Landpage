"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function DeletePost({ id, kind }: { id: string; kind: "essay" | "thought" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onDelete() {
    const confirmed = window.confirm("Delete this piece? This cannot be undone.");
    if (!confirmed) return;
    setBusy(true);
    setError("");
    const response = await fetch(`/api/posts/${id}`, { method: "DELETE" });
    setBusy(false);
    if (!response.ok) {
      setError("The piece could not be deleted.");
      return;
    }
    router.push(kind === "essay" ? "/essays" : "/thoughts");
    router.refresh();
  }

  return (
    <div>
      <button className="button button-danger" type="button" onClick={onDelete} disabled={busy}>
        {busy ? "Deleting…" : "Delete"}
      </button>
      {error ? <p className="form-error">{error}</p> : null}
    </div>
  );
}
