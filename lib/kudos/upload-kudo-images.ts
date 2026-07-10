import { createClient } from "@/lib/supabase/client";
import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Client-side kudo image upload — files go straight from the browser to
 * Supabase Storage (bucket `kudo-images`), so the Server Action only ever
 * carries their public URLs. This keeps the action body tiny (Vercel caps
 * serverless request bodies at ~4.5 MB, well under 5 × 2 MB of images).
 *
 * The server re-validates ownership by pinning every URL to the uploader's
 * folder (`kudo-images/{uploaderId}/…`), and the bucket itself enforces the
 * size/mime limits server-side (see migration kudo_images_bucket_limits).
 */

export const MAX_KUDO_IMAGES = 5;
export const MAX_KUDO_IMAGE_BYTES = 2 * 1024 * 1024;

export type KudoImageUploadErrorCode = "image-type" | "image-too-large" | "upload-failed";

export class KudoImageUploadError extends Error {
  readonly code: KudoImageUploadErrorCode;
  constructor(code: KudoImageUploadErrorCode, message?: string) {
    super(message ?? code);
    this.name = "KudoImageUploadError";
    this.code = code;
  }
}

/**
 * Upload up to {@link MAX_KUDO_IMAGES} images into the uploader's own folder
 * and return their public URLs (in input order). Throws
 * {@link KudoImageUploadError} on invalid files or a failed upload.
 */
export async function uploadKudoImages(
  files: File[],
  uploaderId: string,
  client: SupabaseClient = createClient(),
): Promise<string[]> {
  const picked = files.slice(0, MAX_KUDO_IMAGES);
  if (picked.length === 0) return [];

  if (picked.some((f) => !f.type.startsWith("image/"))) {
    throw new KudoImageUploadError("image-type");
  }
  if (picked.some((f) => f.size > MAX_KUDO_IMAGE_BYTES)) {
    throw new KudoImageUploadError("image-too-large");
  }

  const bucket = client.storage.from("kudo-images");
  const urls: string[] = [];
  for (const file of picked) {
    const ext = (file.name.split(".").pop() || "png").toLowerCase().replace(/[^a-z0-9]/g, "");
    const path = `${uploaderId}/${crypto.randomUUID()}.${ext}`;
    const { error } = await bucket.upload(path, file, {
      contentType: file.type || "image/png",
    });
    if (error) throw new KudoImageUploadError("upload-failed", error.message);
    urls.push(bucket.getPublicUrl(path).data.publicUrl);
  }
  return urls;
}
