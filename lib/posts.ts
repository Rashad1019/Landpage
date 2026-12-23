import { sql } from "./db";
import {
  isUuid,
  type Post,
  type PostKind,
} from "./post-format";

export type { Post, PostKind };
export {
  LIMITS,
  bodyLimit,
  excerpt,
  formatDate,
  isPostKind,
  isUuid,
  readingMinutes,
} from "./post-format";

const POST_COLUMNS =
  "id, kind, title, body, is_sample, author_sub, created_at::text as created_at, updated_at::text as updated_at";

export async function listPosts(kind?: PostKind): Promise<Post[]> {
  if (kind) {
    return sql<Post>(
      `select ${POST_COLUMNS} from posts where kind = $1 order by created_at desc`,
      [kind],
    );
  }
  return sql<Post>(`select ${POST_COLUMNS} from posts order by created_at desc`);
}

export async function getPost(id: string): Promise<Post | null> {
  if (!isUuid(id)) return null;
  const rows = await sql<Post>(`select ${POST_COLUMNS} from posts where id = $1`, [id]);
  return rows[0] ?? null;
}

export async function countPosts(): Promise<number> {
  const rows = await sql<{ count: string }>("select count(*)::text as count from posts");
  return Number(rows[0]?.count ?? 0);
}

export async function createPost(input: {
  kind: PostKind;
  title: string;
  body: string;
  authorSub: string;
}): Promise<Post> {
  const rows = await sql<Post>(
    `insert into posts (kind, title, body, author_sub)
     values ($1, $2, $3, $4)
     returning ${POST_COLUMNS}`,
    [input.kind, input.title, input.body, input.authorSub],
  );
  return rows[0];
}

export async function updatePost(input: {
  id: string;
  kind: PostKind;
  title: string;
  body: string;
}): Promise<Post | null> {
  const rows = await sql<Post>(
    `update posts
     set kind = $2, title = $3, body = $4, updated_at = now(), is_sample = false
     where id = $1
     returning ${POST_COLUMNS}`,
    [input.id, input.kind, input.title, input.body],
  );
  return rows[0] ?? null;
}

export async function deletePost(id: string): Promise<boolean> {
  const rows = await sql<{ id: string }>("delete from posts where id = $1 returning id", [id]);
  return rows.length > 0;
}
