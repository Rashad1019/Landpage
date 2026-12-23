import { LIMITS, bodyLimit, isPostKind, type PostKind } from "./post-format";

export type PostInput = {
  kind: PostKind;
  title: string;
  body: string;
};

export function parsePostInput(value: unknown): { ok: true; data: PostInput } | { ok: false; error: string } {
  if (typeof value !== "object" || value === null) {
    return { ok: false, error: "Send a title and a body." };
  }

  const record = value as Record<string, unknown>;
  if (!isPostKind(record.kind)) {
    return { ok: false, error: "Choose essay or thought." };
  }

  const title = typeof record.title === "string" ? record.title.trim() : "";
  const body = typeof record.body === "string" ? record.body.trim() : "";

  if (title.length === 0) return { ok: false, error: "Add a title." };
  if (title.length > LIMITS.title) return { ok: false, error: "The title is too long." };
  if (body.length === 0) return { ok: false, error: "Write something before publishing." };
  if (body.length > bodyLimit(record.kind)) {
    return { ok: false, error: "This piece is longer than the desk allows." };
  }

  return { ok: true, data: { kind: record.kind, title, body } };
}

export async function readJson(request: Request): Promise<unknown> {
  const text = await request.text();
  if (text.length > 50000) {
    throw new Error("too_large");
  }
  if (text.trim() === "") return null;
  return JSON.parse(text) as unknown;
}
