import { describe, it, expect, vi } from "vitest";
import {
  uploadKudoImages,
  KudoImageUploadError,
  MAX_KUDO_IMAGES,
  MAX_KUDO_IMAGE_BYTES,
} from "@/lib/kudos/upload-kudo-images";

/** Minimal browser-client double for the storage surface the helper touches. */
function storageClient(uploadImpl?: (path: string) => { error: { message: string } | null }) {
  const uploads: Array<{ path: string; contentType?: string }> = [];
  const client = {
    storage: {
      from: (bucket: string) => ({
        upload: vi.fn(async (path: string, _body: unknown, opts?: { contentType?: string }) => {
          uploads.push({ path, contentType: opts?.contentType });
          return { data: { path }, error: uploadImpl ? uploadImpl(path).error : null };
        }),
        getPublicUrl: (path: string) => ({
          data: { publicUrl: `https://sb.test/storage/v1/object/public/${bucket}/${path}` },
        }),
      }),
    },
  };
  return { client: client as never, uploads };
}

const img = (name = "a.png", type = "image/png", bytes = 100) =>
  new File([new Uint8Array(bytes)], name, { type });

describe("uploadKudoImages", () => {
  it("uploads each file under the uploader's folder and returns public URLs", async () => {
    const { client, uploads } = storageClient();
    const urls = await uploadKudoImages([img("one.png"), img("two.jpg", "image/jpeg")], "me-1", client);

    expect(urls).toHaveLength(2);
    expect(uploads).toHaveLength(2);
    for (const u of uploads) expect(u.path).toMatch(/^me-1\/[0-9a-f-]+\.(png|jpg)$/);
    expect(urls[0]).toContain("/kudo-images/me-1/");
    expect(uploads[0].contentType).toBe("image/png");
  });

  it("returns [] for an empty selection without touching storage", async () => {
    const { client, uploads } = storageClient();
    expect(await uploadKudoImages([], "me-1", client)).toEqual([]);
    expect(uploads).toHaveLength(0);
  });

  it("rejects non-image files", async () => {
    const { client } = storageClient();
    await expect(
      uploadKudoImages([img("evil.txt", "text/plain")], "me-1", client),
    ).rejects.toMatchObject({ code: "image-type" });
  });

  it("rejects files over the per-file byte ceiling", async () => {
    const { client } = storageClient();
    const big = img("big.png", "image/png", MAX_KUDO_IMAGE_BYTES + 1);
    await expect(uploadKudoImages([big], "me-1", client)).rejects.toMatchObject({
      code: "image-too-large",
    });
  });

  it("caps the batch at MAX_KUDO_IMAGES files", async () => {
    const { client, uploads } = storageClient();
    const many = Array.from({ length: MAX_KUDO_IMAGES + 3 }, (_, i) => img(`p${i}.png`));
    const urls = await uploadKudoImages(many, "me-1", client);
    expect(urls).toHaveLength(MAX_KUDO_IMAGES);
    expect(uploads).toHaveLength(MAX_KUDO_IMAGES);
  });

  it("wraps storage failures in an upload-failed error", async () => {
    const { client } = storageClient(() => ({ error: { message: "boom" } }));
    await expect(uploadKudoImages([img()], "me-1", client)).rejects.toBeInstanceOf(
      KudoImageUploadError,
    );
    await expect(uploadKudoImages([img()], "me-1", client)).rejects.toMatchObject({
      code: "upload-failed",
    });
  });
});
