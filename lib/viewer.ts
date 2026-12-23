import { getIdentity } from "../cursor/identity.js";

export type Viewer =
  | { signedIn: false }
  | {
      signedIn: true;
      sub: string;
      name: string;
      kind: "person" | "key";
      simulated: boolean;
      stage: "preview" | "production";
      canWrite: boolean;
    };

export async function readViewer(request: Request | Headers): Promise<Viewer> {
  const identity = await getIdentity(request);
  if (!identity.verified) return { signedIn: false };

  const kind = identity.kind === "key" ? "key" : "person";
  const stage = identity.stage === "preview" ? "preview" : "production";
  return {
    signedIn: true,
    sub: identity.sub,
    name: identity.name?.trim() || "",
    kind,
    simulated: Boolean(identity.simulated),
    stage,
    canWrite: kind === "person" && stage !== "preview",
  };
}

export function canEditPost(
  viewer: Viewer,
  post: { author_sub: string | null; is_sample: boolean },
): boolean {
  if (!viewer.signedIn || !viewer.canWrite) return false;
  if (post.is_sample) return true;
  return post.author_sub === viewer.sub;
}
