/**
 * Pure input guards for the Write/Edit-Kudo server actions — kept out of the
 * "use server" file so it stays under the size cap and stays directly unit-testable.
 */

const MAX_HASHTAGS = 5;
const MAX_HASHTAG_LEN = 50;

/**
 * Server-side hashtags guard. The client caps at 5, but the server action is
 * directly POST-invokable, so re-validate: must be a non-empty array of ≤5
 * strings, each ≤50 chars.
 */
export function invalidHashtags(hashtags: unknown): boolean {
  return (
    !Array.isArray(hashtags) ||
    hashtags.length === 0 ||
    hashtags.length > MAX_HASHTAGS ||
    hashtags.some((h) => typeof h !== "string" || h.length > MAX_HASHTAG_LEN)
  );
}

/**
 * A trustworthy kudo-image URL resolves to exactly ONE file inside our public
 * bucket under the sender's own folder:
 *   {SUPABASE_URL}/storage/v1/object/public/kudo-images/{profileId}/{filename}
 * `new URL()` normalizes any `..`/`.` segments away, so a traversal payload
 * like `.../{me}/../someone-else/x.png` collapses to a foreign folder here and
 * is rejected — a plain `startsWith` prefix check would have let it through.
 */
export function isOwnKudoImageUrl(url: unknown, profileId: string): url is string {
  if (typeof url !== "string") return false;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return false;
  }
  const base = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "");
  if (parsed.origin !== base.origin) return false;
  const segs = parsed.pathname.split("/").filter(Boolean);
  // Exactly: storage / v1 / object / public / kudo-images / {profileId} / {file}
  if (segs.length !== 7) return false;
  const [a, b, c, d, bucket, folder, file] = segs;
  return (
    a === "storage" && b === "v1" && c === "object" && d === "public" &&
    bucket === "kudo-images" && folder === profileId && /^[\w.-]+$/.test(file)
  );
}
