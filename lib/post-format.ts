export type PostKind = "essay" | "thought";

export type Post = {
  id: string;
  kind: PostKind;
  title: string;
  body: string;
  is_sample: boolean;
  author_sub: string | null;
  created_at: string;
  updated_at: string;
};

export const LIMITS = {
  title: 160,
  essayBody: 40000,
  thoughtBody: 2800,
  maxPosts: 500,
} as const;

export function isPostKind(value: unknown): value is PostKind {
  return value === "essay" || value === "thought";
}

export function bodyLimit(kind: PostKind): number {
  return kind === "essay" ? LIMITS.essayBody : LIMITS.thoughtBody;
}

export function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export function excerpt(body: string, length = 180): string {
  const flat = body.replace(/\s+/g, " ").trim();
  if (flat.length <= length) return flat;
  return `${flat.slice(0, length).trimEnd()}…`;
}

export function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/New_York",
  }).format(date);
}

export function readingMinutes(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
