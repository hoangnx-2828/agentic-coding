import { describe, it, expect, vi, beforeEach } from 'vitest';
import { setLocale } from '../set-locale';

// Mock next/headers
vi.mock('next/headers', () => ({
  cookies: vi.fn(),
}));

// Mock next/cache
vi.mock('next/cache', () => ({
  revalidatePath: vi.fn(),
}));

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';

describe('setLocale action', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('sets NEXT_LOCALE cookie to valid locale', async () => {
    const mockSet = vi.fn();
    const mockCookies = {
      set: mockSet,
    };
    (cookies as any).mockResolvedValue(mockCookies);

    await setLocale('en');

    expect(mockSet).toHaveBeenCalledWith(
      'NEXT_LOCALE',
      'en',
      expect.objectContaining({
        path: '/',
        maxAge: 60 * 60 * 24 * 365,
        sameSite: 'lax',
      })
    );
  });

  it('sets Vietnamese locale', async () => {
    const mockSet = vi.fn();
    const mockCookies = {
      set: mockSet,
    };
    (cookies as any).mockResolvedValue(mockCookies);

    await setLocale('vi');

    expect(mockSet).toHaveBeenCalledWith(
      'NEXT_LOCALE',
      'vi',
      expect.any(Object)
    );
  });

  it('falls back to default locale for invalid locale string', async () => {
    const mockSet = vi.fn();
    const mockCookies = {
      set: mockSet,
    };
    (cookies as any).mockResolvedValue(mockCookies);

    await setLocale('fr'); // unsupported locale

    // Should fall back to 'vi'
    expect(mockSet).toHaveBeenCalledWith(
      'NEXT_LOCALE',
      'vi',
      expect.any(Object)
    );
  });

  it('falls back to default locale for empty string', async () => {
    const mockSet = vi.fn();
    const mockCookies = {
      set: mockSet,
    };
    (cookies as any).mockResolvedValue(mockCookies);

    await setLocale('');

    expect(mockSet).toHaveBeenCalledWith(
      'NEXT_LOCALE',
      'vi',
      expect.any(Object)
    );
  });

  it('revalidates layout path after setting locale', async () => {
    const mockSet = vi.fn();
    const mockCookies = {
      set: mockSet,
    };
    (cookies as any).mockResolvedValue(mockCookies);

    await setLocale('en');

    expect(revalidatePath).toHaveBeenCalledWith('/', 'layout');
  });

  it('sets cookie with 1-year expiration', async () => {
    const mockSet = vi.fn();
    const mockCookies = {
      set: mockSet,
    };
    (cookies as any).mockResolvedValue(mockCookies);

    await setLocale('en');

    const call = mockSet.mock.calls[0];
    expect(call[2].maxAge).toBe(60 * 60 * 24 * 365); // 1 year in seconds
  });

  it('sets cookie path to root', async () => {
    const mockSet = vi.fn();
    const mockCookies = {
      set: mockSet,
    };
    (cookies as any).mockResolvedValue(mockCookies);

    await setLocale('en');

    const call = mockSet.mock.calls[0];
    expect(call[2].path).toBe('/');
  });

  it('sets cookie with sameSite=lax', async () => {
    const mockSet = vi.fn();
    const mockCookies = {
      set: mockSet,
    };
    (cookies as any).mockResolvedValue(mockCookies);

    await setLocale('en');

    const call = mockSet.mock.calls[0];
    expect(call[2].sameSite).toBe('lax');
  });

  it('handles undefined locale parameter', async () => {
    const mockSet = vi.fn();
    const mockCookies = {
      set: mockSet,
    };
    (cookies as any).mockResolvedValue(mockCookies);

    await setLocale(undefined as any);

    expect(mockSet).toHaveBeenCalledWith(
      'NEXT_LOCALE',
      'vi',
      expect.any(Object)
    );
  });

  it('handles null locale parameter', async () => {
    const mockSet = vi.fn();
    const mockCookies = {
      set: mockSet,
    };
    (cookies as any).mockResolvedValue(mockCookies);

    await setLocale(null as any);

    expect(mockSet).toHaveBeenCalledWith(
      'NEXT_LOCALE',
      'vi',
      expect.any(Object)
    );
  });
});
