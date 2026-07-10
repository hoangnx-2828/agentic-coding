/**
 * Build a `FormData` for Server Action tests. Arrays append repeated keys
 * (matching how the composer submits `images`); everything else is stringified.
 */
export function buildFormData(fields: Record<string, unknown>): FormData {
  const fd = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    if (value === undefined || value === null) continue;
    if (Array.isArray(value)) {
      for (const v of value) fd.append(key, v instanceof Blob ? v : String(v));
    } else if (value instanceof Blob) {
      fd.append(key, value);
    } else {
      fd.set(key, String(value));
    }
  }
  return fd;
}

/** A minimal in-memory image `File` for upload-path tests. */
export function fakeImageFile(name = "pic.png", type = "image/png", bytes = 10): File {
  return new File([new Uint8Array(bytes)], name, { type });
}
