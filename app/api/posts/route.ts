import { countPosts, createPost, listPosts, isPostKind } from "@/lib/posts";
import { parsePostInput, readJson } from "@/lib/validate";
import { readViewer } from "@/lib/viewer";

export const dynamic = "force-dynamic";

const noStore = { "cache-control": "private, no-store" };

export async function GET(request: Request) {
  const kind = new URL(request.url).searchParams.get("kind") ?? undefined;
  if (kind && !isPostKind(kind)) {
    return Response.json({ error: "Choose essay or thought." }, { status: 400, headers: noStore });
  }
  const posts = await listPosts(kind && isPostKind(kind) ? kind : undefined);
  return Response.json(
    posts.map(({ author_sub: _author, ...post }) => post),
    { headers: noStore },
  );
}

export async function POST(request: Request) {
  const viewer = await readViewer(request);
  if (!viewer.signedIn) {
    return Response.json({ error: "Sign in to publish." }, { status: 401, headers: noStore });
  }
  if (!viewer.canWrite) {
    return Response.json({ error: "This session cannot publish." }, { status: 403, headers: noStore });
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

  if ((await countPosts()) >= 500) {
    return Response.json({ error: "The desk is full." }, { status: 409, headers: noStore });
  }

  const post = await createPost({ ...parsed.data, authorSub: viewer.sub });
  const { author_sub: _author, ...publicPost } = post;
  return Response.json(publicPost, { status: 201, headers: noStore });
}
