import { deletePost, getPost, updatePost } from "@/lib/posts";
import { parsePostInput, readJson } from "@/lib/validate";
import { canEditPost, readViewer } from "@/lib/viewer";

export const dynamic = "force-dynamic";

const noStore = { "cache-control": "private, no-store" };

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const post = await getPost(id);
  if (!post) {
    return Response.json({ error: "Not found." }, { status: 404, headers: noStore });
  }
  const { author_sub: _author, ...publicPost } = post;
  return Response.json(publicPost, { headers: noStore });
}

export async function PATCH(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const viewer = await readViewer(request);
  const post = await getPost(id);
  if (!post) {
    return Response.json({ error: "Not found." }, { status: 404, headers: noStore });
  }
  if (!viewer.signedIn) {
    return Response.json({ error: "Sign in to edit." }, { status: 401, headers: noStore });
  }
  if (!canEditPost(viewer, post)) {
    return Response.json({ error: "This piece cannot be edited from the current session." }, { status: 403, headers: noStore });
  }

  let payload: unknown;
  try {
    payload = await readJson(request);
  } catch {
    return Response.json({ error: "The piece is too large to save." }, { status: 413, headers: noStore });
  }

  const parsed = parsePostInput(payload);
  if (!parsed.ok) {
    return Response.json({ error: parsed.error }, { status: 400, headers: noStore });
  }

  const updated = await updatePost({ id, ...parsed.data });
  if (!updated) {
    return Response.json({ error: "Not found." }, { status: 404, headers: noStore });
  }
  const { author_sub: _author, ...publicPost } = updated;
  return Response.json(publicPost, { headers: noStore });
}

export async function DELETE(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const viewer = await readViewer(request);
  const post = await getPost(id);
  if (!post) {
    return Response.json({ error: "Not found." }, { status: 404, headers: noStore });
  }
  if (!viewer.signedIn) {
    return Response.json({ error: "Sign in to delete." }, { status: 401, headers: noStore });
  }
  if (!canEditPost(viewer, post)) {
    return Response.json({ error: "This piece cannot be deleted from the current session." }, { status: 403, headers: noStore });
  }
  await deletePost(id);
  return new Response(null, { status: 204, headers: noStore });
}
