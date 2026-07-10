import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_" },
      ],
    },
  },
  // Test files mock third-party props loosely — `any` is a pragmatic
  // trade-off there, not something we allow in product code.
  {
    files: [
      "**/__tests__/**",
      "e2e/**",
      "**/*.test.ts",
      "**/*.test.tsx",
      "vitest.setup.ts",
    ],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "coverage/**",
    // Takumi kit tooling (git-ignored) — not application code.
    ".claude/**",
    "supabase/**",
  ]),
]);

export default eslintConfig;
