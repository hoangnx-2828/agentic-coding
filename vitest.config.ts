import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [
    react({
      jsxImportSource: 'react',
    }),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['**/__tests__/**/*.test.ts', '**/__tests__/**/*.test.tsx'],
    coverage: {
      provider: 'v8',
      // Vitest v4 counts every included source file by default (untested files
      // show at 0% rather than being dropped from the denominator).
      reporter: ['text', 'text-summary', 'json', 'html'],
      include: [
        'app/**/*.{ts,tsx}',
        'lib/**/*.{ts,tsx}',
        'components/**/*.{ts,tsx}',
        'proxy.ts',
      ],
      exclude: [
        'node_modules/',
        'test/**',
        '**/*.d.ts',
        '**/__tests__/**',
        // Server-Component entry points (RSC) are exercised by the Playwright
        // e2e suite, not unit tests.
        '**/layout.tsx',
        '**/page.tsx',
        // Generated Supabase types — no runtime logic.
        'lib/database.types.ts',
      ],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
    },
  },
});
