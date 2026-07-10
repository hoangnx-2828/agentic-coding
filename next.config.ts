import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Portable self-host build (`.next/standalone` + `node server.js`), works on
  // any Node host / Docker. Cloudflare Workers deploy is deferred until a
  // verified adapter exists (see docs/superpowers/specs) — swap this for the
  // platform adapter via `adapterPath` when ready.
  output: "standalone",
  // Kudo images upload straight from the browser to Supabase Storage
  // (lib/kudos/upload-kudo-images.ts) — Server Actions only carry text +
  // image URLs, so the default 1 MB body limit is plenty (and fits Vercel's
  // ~4.5 MB serverless request cap with room to spare).
};

export default nextConfig;
