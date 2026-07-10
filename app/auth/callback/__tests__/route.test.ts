import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GET } from '../route';

// Mock next/server
vi.mock('next/server', () => ({
  NextResponse: {
    redirect: (url: string) => ({ type: 'redirect', url }),
  },
}));

// Mock supabase/server
vi.mock('@/lib/supabase/server', () => ({
  createClient: vi.fn(),
}));

// The error path resolves the locale from the NEXT_LOCALE cookie. Provide a
// request scope so `getLocale()` falls back to the default ('vi') and the real
// dictionary supplies the localized spec error message.
vi.mock('next/headers', () => ({
  cookies: vi.fn(async () => ({ get: () => undefined })),
}));

import { createClient } from '@/lib/supabase/server';

describe('auth/callback/route', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('GET /auth/callback', () => {
    it('exchanges code for session and redirects to next param', async () => {
      const mockExchange = vi.fn().mockResolvedValue({ error: null });
      (createClient as any).mockResolvedValue({
        auth: {
          exchangeCodeForSession: mockExchange,
        },
      });

      const req = new Request(
        'http://localhost:3000/auth/callback?code=auth-code&next=/notes'
      );

      const response = await GET(req);

      expect(mockExchange).toHaveBeenCalledWith('auth-code');
      expect(response.url).toBe('http://localhost:3000/notes');
    });

    it('defaults next to "/" when not provided', async () => {
      const mockExchange = vi.fn().mockResolvedValue({ error: null });
      (createClient as any).mockResolvedValue({
        auth: {
          exchangeCodeForSession: mockExchange,
        },
      });

      const req = new Request('http://localhost:3000/auth/callback?code=auth-code');

      const response = await GET(req);

      expect(response.url).toBe('http://localhost:3000/');
    });

    it('only allows same-origin relative paths for next param', async () => {
      const mockExchange = vi.fn().mockResolvedValue({ error: null });
      (createClient as any).mockResolvedValue({
        auth: {
          exchangeCodeForSession: mockExchange,
        },
      });

      // Try open redirect to different domain
      const req = new Request(
        'http://localhost:3000/auth/callback?code=auth-code&next=https://evil.com'
      );

      const response = await GET(req);

      // Should redirect to home, not the evil domain
      expect(response.url).toBe('http://localhost:3000/');
    });

    it('rejects protocol-relative next paths (open-redirect via //host)', async () => {
      const mockExchange = vi.fn().mockResolvedValue({ error: null });
      (createClient as any).mockResolvedValue({
        auth: {
          exchangeCodeForSession: mockExchange,
        },
      });

      // "//evil.com" passes a naive startsWith("/") check but browsers treat
      // it as an absolute URL (protocol-relative) — must be rejected too.
      const req = new Request(
        'http://localhost:3000/auth/callback?code=auth-code&next=//evil.com'
      );

      const response = await GET(req);

      expect(response.url).toBe('http://localhost:3000/');
    });

    it('allows relative paths starting with /', async () => {
      const mockExchange = vi.fn().mockResolvedValue({ error: null });
      (createClient as any).mockResolvedValue({
        auth: {
          exchangeCodeForSession: mockExchange,
        },
      });

      const req = new Request(
        'http://localhost:3000/auth/callback?code=auth-code&next=/profile/settings'
      );

      const response = await GET(req);

      expect(response.url).toBe('http://localhost:3000/profile/settings');
    });

    it('redirects to login with error when code exchange fails', async () => {
      const mockExchange = vi.fn().mockResolvedValue({
        error: { message: 'Invalid code' },
      });
      (createClient as any).mockResolvedValue({
        auth: {
          exchangeCodeForSession: mockExchange,
        },
      });

      const req = new Request('http://localhost:3000/auth/callback?code=bad-code');

      const response = await GET(req);

      // Exact match distinguishes the error redirect from the success path.
      const specErrorMessage = 'Đăng nhập không thành công. Vui lòng thử lại.';
      const encodedError = encodeURIComponent(specErrorMessage);
      expect(response.url).toBe(`http://localhost:3000/login?error=${encodedError}`);
    });

    it('redirects to login with error when code is missing', async () => {
      const mockExchange = vi.fn();
      (createClient as any).mockResolvedValue({
        auth: {
          exchangeCodeForSession: mockExchange,
        },
      });

      const req = new Request('http://localhost:3000/auth/callback');

      const response = await GET(req);

      // Should not call exchange when code is missing
      expect(mockExchange).not.toHaveBeenCalled();
      const specErrorMessage = 'Đăng nhập không thành công. Vui lòng thử lại.';
      const encodedError = encodeURIComponent(specErrorMessage);
      expect(response.url).toBe(`http://localhost:3000/login?error=${encodedError}`);
    });

    it('handles next param with special characters', async () => {
      const mockExchange = vi.fn().mockResolvedValue({ error: null });
      (createClient as any).mockResolvedValue({
        auth: {
          exchangeCodeForSession: mockExchange,
        },
      });

      const req = new Request(
        'http://localhost:3000/auth/callback?code=auth-code&next=/awards/search%3Fq%3Dtest'
      );

      const response = await GET(req);

      expect(response.url).toBe('http://localhost:3000/awards/search?q=test');
    });
  });
});
