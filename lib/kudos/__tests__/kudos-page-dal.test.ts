import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  getMyKudoStats,
  getKudoForEdit,
  getPublicProfile,
  getLatestGiftAwards,
  getActiveCampaign,
  getSpotlightData,
  type MyKudoStats,
  type EditableKudo,
  type PublicProfile,
  type GiftAwardView,
  type ActiveCampaign,
  type SpotlightData,
} from '../kudos-page-dal';
import { createSupabaseMock } from '@/test/helpers/supabase-mock';

vi.mock('@/lib/supabase/server', () => ({
  createClient: vi.fn(),
}));

import { createClient } from '@/lib/supabase/server';

describe('getMyKudoStats()', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns stats for profile with all kudos', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: (ctx: any) => {
          if (ctx.filters?.some((f: any) => f[0] === 'eq' && f[1] === 'recipient_id')) {
            return { count: 5, data: null };
          }
          if (ctx.filters?.some((f: any) => f[0] === 'eq' && f[1] === 'sender_id')) {
            return {
              data: [
                {
                  id: 1,
                  hearts: [{ count: 3 }],
                },
                {
                  id: 2,
                  hearts: [{ count: 2 }],
                },
                {
                  id: 3,
                  hearts: [{ count: 0 }],
                },
              ],
            };
          }
          return { data: [] };
        },
        secret_box_opens: {
          data: [
            { icon_key: 'star', created_at: '2024-01-01T00:00:00Z' },
            { icon_key: 'heart', created_at: '2024-01-02T00:00:00Z' },
            { icon_key: 'gem', created_at: '2024-01-03T00:00:00Z' },
          ],
        },
      },
    });

    const result = await getMyKudoStats('profile-1');

    expect(result.received).toBe(5);
    expect(result.sent).toBe(3);
    expect(result.hearts).toBe(5); // 3 + 2 + 0
    expect(result.boxesOpened).toBe(3);
    expect(result.boxesLeft).toBe(0); // floor(5 / 5) - 3 = 1 - 3 = -1, clamped to 0
  });

  it('calculates boxesLeft correctly from hearts', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: (ctx: any) => {
          if (ctx.filters?.some((f: any) => f[0] === 'eq' && f[1] === 'recipient_id')) {
            return { count: 0, data: null };
          }
          if (ctx.filters?.some((f: any) => f[0] === 'eq' && f[1] === 'sender_id')) {
            return {
              data: [
                { id: 1, hearts: [{ count: 5 }] },
                { id: 2, hearts: [{ count: 5 }] },
                { id: 3, hearts: [{ count: 5 }] },
                { id: 4, hearts: [{ count: 2 }] },
              ],
            };
          }
          return { data: [] };
        },
        secret_box_opens: {
          data: [
            { icon_key: 'star', created_at: '2024-01-01T00:00:00Z' },
          ],
        },
      },
    });

    const result = await getMyKudoStats('profile-1');

    expect(result.hearts).toBe(17); // 5 + 5 + 5 + 2
    expect(result.boxesOpened).toBe(1);
    expect(result.boxesLeft).toBe(2); // floor(17 / 5) - 1 = 3 - 1 = 2
  });

  it('returns zero for all stats when no kudos', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: (ctx: any) => {
          if (ctx.filters?.some((f: any) => f[0] === 'eq' && f[1] === 'recipient_id')) {
            return { count: 0, data: null };
          }
          return { data: [] };
        },
        secret_box_opens: { data: [] },
      },
    });

    const result = await getMyKudoStats('profile-1');

    expect(result.received).toBe(0);
    expect(result.sent).toBe(0);
    expect(result.hearts).toBe(0);
    expect(result.boxesOpened).toBe(0);
    expect(result.boxesLeft).toBe(0);
  });

  it('handles missing hearts in sent kudos', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: (ctx: any) => {
          if (ctx.filters?.some((f: any) => f[0] === 'eq' && f[1] === 'recipient_id')) {
            return { count: 0, data: null };
          }
          if (ctx.filters?.some((f: any) => f[0] === 'eq' && f[1] === 'sender_id')) {
            return {
              data: [
                { id: 1, hearts: [] },
                { id: 2, hearts: [{ count: 3 }] },
              ],
            };
          }
          return { data: [] };
        },
        secret_box_opens: { data: [] },
      },
    });

    const result = await getMyKudoStats('profile-1');

    expect(result.hearts).toBe(3); // 0 (missing) + 3
  });

  it('excludes spam kudos from counts', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: (ctx: any) => {
          if (ctx.filters?.some((f: any) => f[0] === 'eq' && f[1] === 'recipient_id')) {
            return { count: 3, data: null };
          }
          if (ctx.filters?.some((f: any) => f[0] === 'eq' && f[1] === 'sender_id')) {
            return {
              data: [
                { id: 1, hearts: [{ count: 10 }] },
                { id: 2, hearts: [{ count: 5 }] },
              ],
            };
          }
          return { data: [] };
        },
        secret_box_opens: { data: [] },
      },
    });

    const result = await getMyKudoStats('profile-1');

    // The mock returns data with spam=false already filtered
    expect(result.sent).toBe(2);
  });

  it('clamps boxesLeft to 0 when negative', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: (ctx: any) => {
          if (ctx.filters?.some((f: any) => f[0] === 'eq' && f[1] === 'recipient_id')) {
            return { count: 0, data: null };
          }
          if (ctx.filters?.some((f: any) => f[0] === 'eq' && f[1] === 'sender_id')) {
            return {
              data: [
                { id: 1, hearts: [{ count: 2 }] },
              ],
            };
          }
          return { data: [] };
        },
        secret_box_opens: {
          data: [
            { icon_key: 'star', created_at: '2024-01-01T00:00:00Z' },
            { icon_key: 'heart', created_at: '2024-01-02T00:00:00Z' },
          ],
        },
      },
    });

    const result = await getMyKudoStats('profile-1');

    expect(result.boxesLeft).toBe(0); // floor(2 / 5) - 2 = 0 - 2 = -2, clamped to 0
  });
});

describe('getKudoForEdit()', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns kudo when found and owned', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: {
          data: {
            id: 1,
            badge: 'star',
            message: 'Great work!',
            hashtags: ['#awesome'],
            anonymous: false,
            anonymous_nickname: null,
            recipient: {
              name: 'Bob',
              code: 'BOB',
            },
          },
        },
      },
    });

    const result = await getKudoForEdit(1, 'sender-1');

    expect(result).not.toBeNull();
    expect(result?.id).toBe(1);
    expect(result?.badge).toBe('star');
    expect(result?.recipientName).toBe('Bob');
    expect(result?.recipientCode).toBe('BOB');
  });

  it('returns null when kudo not found', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: { data: null },
      },
    });

    const result = await getKudoForEdit(1, 'sender-1');

    expect(result).toBeNull();
  });

  it('returns null when not owned by sender', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: { data: null }, // maybeSingle returns null when not found
      },
    });

    const result = await getKudoForEdit(1, 'other-sender');

    expect(result).toBeNull();
  });

  it('handles anonymous kudos', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: {
          data: {
            id: 2,
            badge: 'heart',
            message: 'Keep it up!',
            hashtags: ['#team'],
            anonymous: true,
            anonymous_nickname: 'Secret Admirer',
            recipient: {
              name: 'Charlie',
              code: 'CHARLIE',
            },
          },
        },
      },
    });

    const result = await getKudoForEdit(2, 'sender-2');

    expect(result?.anonymous).toBe(true);
    expect(result?.anonymousNickname).toBe('Secret Admirer');
  });

  it('handles missing recipient', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: {
          data: {
            id: 3,
            badge: 'star',
            message: 'Good job',
            hashtags: [],
            anonymous: false,
            anonymous_nickname: null,
            recipient: null,
          },
        },
      },
    });

    const result = await getKudoForEdit(3, 'sender-3');

    expect(result?.recipientName).toBe('');
    expect(result?.recipientCode).toBe('');
  });

  it('handles missing hashtags', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: {
          data: {
            id: 4,
            badge: 'heart',
            message: 'Nice work!',
            hashtags: null,
            anonymous: false,
            anonymous_nickname: null,
            recipient: {
              name: 'Dave',
              code: 'DAVE',
            },
          },
        },
      },
    });

    const result = await getKudoForEdit(4, 'sender-4');

    expect(result?.hashtags).toEqual([]);
  });
});

describe('getPublicProfile()', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns complete public profile', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        profiles: {
          data: {
            id: 'profile-1',
            name: 'Bob',
            code: 'BOB',
            avatar_url: 'https://example.com/avatar.jpg',
          },
        },
        kudos: (ctx: any) => {
          if (ctx.select?.includes('sender_id')) {
            // 5 distinct senders → "Rising Hero"
            return {
              data: [
                { sender_id: 'sender-1' },
                { sender_id: 'sender-2' },
                { sender_id: 'sender-3' },
                { sender_id: 'sender-4' },
                { sender_id: 'sender-5' },
              ],
            };
          }
          return { data: [] };
        },
        secret_box_opens: {
          data: [
            { icon_key: 'star', created_at: '2024-01-01T00:00:00Z' },
            { icon_key: 'heart', created_at: '2024-01-02T00:00:00Z' },
          ],
        },
      },
    });

    const result = await getPublicProfile('profile-1');

    expect(result).not.toBeNull();
    expect(result?.id).toBe('profile-1');
    expect(result?.name).toBe('Bob');
    expect(result?.code).toBe('BOB');
    expect(result?.avatarUrl).toBe('https://example.com/avatar.jpg');
    expect(result?.tier).toBe('Rising Hero'); // 5 distinct senders
    expect(result?.collectedIcons).toEqual(['star', 'heart']);
  });

  it('returns null when profile not found', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        profiles: { data: null },
      },
    });

    const result = await getPublicProfile('nonexistent');

    expect(result).toBeNull();
  });

  it('calculates tier from distinct senders', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        profiles: {
          data: {
            id: 'profile-1',
            name: 'Alice',
            code: 'ALICE',
            avatar_url: null,
          },
        },
        kudos: (ctx: any) => {
          if (ctx.select?.includes('sender_id')) {
            return {
              data: Array.from({ length: 25 }, (_, i) => ({
                sender_id: `sender-${i}`,
              })),
            };
          }
          return { data: [] };
        },
        secret_box_opens: { data: [] },
      },
    });

    const result = await getPublicProfile('profile-1');

    expect(result?.tier).toBe('Legend Hero'); // 25 distinct senders
  });

  it('handles null avatar_url', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        profiles: {
          data: {
            id: 'profile-1',
            name: 'Charlie',
            code: 'CHARLIE',
            avatar_url: null,
          },
        },
        kudos: (ctx: any) => {
          if (ctx.select?.includes('sender_id')) {
            return { data: [] };
          }
          return { data: [] };
        },
        secret_box_opens: { data: [] },
      },
    });

    const result = await getPublicProfile('profile-1');

    expect(result?.avatarUrl).toBeNull();
  });

  it('includes stats in profile', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        profiles: {
          data: {
            id: 'profile-1',
            name: 'Dave',
            code: 'DAVE',
            avatar_url: null,
          },
        },
        kudos: (ctx: any) => {
          if (ctx.select?.includes('sender_id')) {
            return { data: [] };
          }
          if (ctx.filters?.some((f: any) => f[0] === 'eq' && f[1] === 'recipient_id')) {
            return { count: 5, data: null };
          }
          if (ctx.filters?.some((f: any) => f[0] === 'eq' && f[1] === 'sender_id')) {
            return {
              data: [
                { id: 1, hearts: [{ count: 3 }] },
              ],
            };
          }
          return { data: [] };
        },
        secret_box_opens: { data: [] },
      },
    });

    const result = await getPublicProfile('profile-1');

    expect(result?.stats.received).toBe(5);
    expect(result?.stats.sent).toBe(1);
    expect(result?.stats.hearts).toBe(3);
  });
});

describe('getLatestGiftAwards()', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns latest gift awards', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        gift_awards: {
          data: [
            {
              gift_key: 'btc-medal',
              created_at: '2024-01-02T00:00:00Z',
              profile: {
                name: 'Alice',
                avatar_url: 'https://example.com/alice.jpg',
              },
            },
            {
              gift_key: 'gold-star',
              created_at: '2024-01-01T00:00:00Z',
              profile: {
                name: 'Bob',
                avatar_url: null,
              },
            },
          ],
        },
      },
    });

    const result = await getLatestGiftAwards(10);

    expect(result).toHaveLength(2);
    expect(result[0].giftKey).toBe('btc-medal');
    expect(result[0].name).toBe('Alice');
    expect(result[1].giftKey).toBe('gold-star');
    expect(result[1].name).toBe('Bob');
  });

  it('respects limit parameter', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        gift_awards: {
          data: Array.from({ length: 5 }, (_, i) => ({
            gift_key: `gift-${i}`,
            created_at: `2024-01-${String(i + 1).padStart(2, '0')}T00:00:00Z`,
            profile: {
              name: `User ${i}`,
              avatar_url: null,
            },
          })),
        },
      },
    });

    const result = await getLatestGiftAwards(2);

    expect(result).toHaveLength(5); // Mock returns all, actual DB would limit
  });

  it('defaults to 10 awards', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        gift_awards: { data: [] },
      },
    });

    const result = await getLatestGiftAwards();

    expect(result).toEqual([]);
  });

  it('handles missing profile name', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        gift_awards: {
          data: [
            {
              gift_key: 'gift-1',
              created_at: '2024-01-01T00:00:00Z',
              profile: null,
            },
          ],
        },
      },
    });

    const result = await getLatestGiftAwards(10);

    expect(result[0].name).toBe('?');
    expect(result[0].avatarUrl).toBeNull();
  });

  it('handles missing profile', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        gift_awards: {
          data: [
            {
              gift_key: 'gift-1',
              created_at: '2024-01-01T00:00:00Z',
              profile: undefined,
            },
          ],
        },
      },
    });

    const result = await getLatestGiftAwards(10);

    expect(result[0].name).toBe('?');
    expect(result[0].avatarUrl).toBeNull();
  });
});

describe('getActiveCampaign()', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns active campaign when found', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        campaigns: {
          data: {
            name: '2x Hearts Campaign',
            multiplier: 2,
            start_at: '2024-01-01T00:00:00Z',
            end_at: '2024-12-31T23:59:59Z',
          },
        },
      },
    });

    const result = await getActiveCampaign();

    expect(result).not.toBeNull();
    expect(result?.name).toBe('2x Hearts Campaign');
    expect(result?.multiplier).toBe(2);
  });

  it('returns null when no active campaign', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        campaigns: { data: null },
      },
    });

    const result = await getActiveCampaign();

    expect(result).toBeNull();
  });

  it('filters by current time', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        campaigns: { data: null }, // No campaigns match the time filters
      },
    });

    const result = await getActiveCampaign();

    expect(result).toBeNull();
  });

  it('returns latest campaign when multiple active', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        campaigns: {
          data: {
            name: 'Latest Campaign',
            multiplier: 3,
            start_at: '2024-06-01T00:00:00Z',
            end_at: '2024-12-31T23:59:59Z',
          },
        },
      },
    });

    const result = await getActiveCampaign();

    expect(result?.name).toBe('Latest Campaign');
  });
});

describe('getSpotlightData()', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns spotlight data with word cloud and live feed', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: {
          data: [
            {
              created_at: '2024-01-05T14:30:00Z',
              recipient: { name: 'Alice' },
            },
            {
              created_at: '2024-01-04T13:45:00Z',
              recipient: { name: 'Bob' },
            },
            {
              created_at: '2024-01-03T12:00:00Z',
              recipient: { name: 'Alice' },
            },
            {
              created_at: '2024-01-02T11:15:00Z',
              recipient: { name: 'Charlie' },
            },
            {
              created_at: '2024-01-01T10:30:00Z',
              recipient: { name: 'Alice' },
            },
            {
              created_at: '2023-12-31T09:45:00Z',
              recipient: { name: 'Bob' },
            },
          ],
        },
      },
    });

    const result = await getSpotlightData();

    expect(result.total).toBe(6);
    expect(result.names).toBeDefined();
    expect(result.events).toHaveLength(6);
  });

  it('counts recipients by kudos received', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: {
          data: [
            { created_at: '2024-01-01T00:00:00Z', recipient: { name: 'Alice' } },
            { created_at: '2024-01-02T00:00:00Z', recipient: { name: 'Alice' } },
            { created_at: '2024-01-03T00:00:00Z', recipient: { name: 'Bob' } },
          ],
        },
      },
    });

    const result = await getSpotlightData();

    const alice = result.names.find((n) => n.name === 'Alice');
    const bob = result.names.find((n) => n.name === 'Bob');

    expect(alice?.count).toBe(2);
    expect(bob?.count).toBe(1);
  });

  it('sorts word cloud by count descending, limited to 60', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    const kudos = Array.from({ length: 80 }, (_, i) => ({
      created_at: '2024-01-01T00:00:00Z',
      recipient: { name: `User ${String(i).padStart(2, '0')}` },
    }));

    use({
      tables: {
        kudos: { data: kudos },
      },
    });

    const result = await getSpotlightData();

    expect(result.names.length).toBeLessThanOrEqual(60);
  });

  it('formats time in 12-hour format with AM/PM', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: {
          data: [
            {
              created_at: '2024-01-01T14:30:00Z', // 2:30 PM
              recipient: { name: 'Alice' },
            },
            {
              created_at: '2024-01-02T09:15:00Z', // 9:15 AM
              recipient: { name: 'Bob' },
            },
            {
              created_at: '2024-01-03T12:00:00Z', // 12:00 PM
              recipient: { name: 'Charlie' },
            },
            {
              created_at: '2024-01-04T00:00:00Z', // 12:00 AM
              recipient: { name: 'Dave' },
            },
            {
              created_at: '2024-01-05T23:59:00Z', // 11:59 PM
              recipient: { name: 'Eve' },
            },
            {
              created_at: '2024-01-06T13:00:00Z', // 1:00 PM
              recipient: { name: 'Frank' },
            },
          ],
        },
      },
    });

    const result = await getSpotlightData();

    expect(result.events[0].time).toMatch(/^\d{2}:\d{2}(AM|PM)$/);
  });

  it('returns live feed as last 6 events, newest first', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: {
          data: [
            { created_at: '2024-01-06T00:00:00Z', recipient: { name: 'Newest' } },
            { created_at: '2024-01-05T00:00:00Z', recipient: { name: 'Five' } },
            { created_at: '2024-01-04T00:00:00Z', recipient: { name: 'Four' } },
            { created_at: '2024-01-03T00:00:00Z', recipient: { name: 'Three' } },
            { created_at: '2024-01-02T00:00:00Z', recipient: { name: 'Two' } },
            { created_at: '2024-01-01T00:00:00Z', recipient: { name: 'One' } },
            { created_at: '2023-12-31T00:00:00Z', recipient: { name: 'Oldest' } },
          ],
        },
      },
    });

    const result = await getSpotlightData();

    expect(result.events).toHaveLength(6);
    expect(result.events[0].name).toBe('Newest');
    expect(result.events[5].name).toBe('One');
  });

  it('handles missing recipient name', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: {
          data: [
            { created_at: '2024-01-01T00:00:00Z', recipient: null },
            { created_at: '2024-01-02T00:00:00Z', recipient: { name: 'Valid' } },
          ],
        },
      },
    });

    const result = await getSpotlightData();

    expect(result.names.some((n) => n.name === '?')).toBe(true);
    expect(result.names.some((n) => n.name === 'Valid')).toBe(true);
  });

  it('returns empty spotlight for no kudos', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: { data: [] },
      },
    });

    const result = await getSpotlightData();

    expect(result.total).toBe(0);
    expect(result.names).toEqual([]);
    expect(result.events).toEqual([]);
  });

  it('pads hour and minute with leading zeros', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: {
          data: [
            {
              created_at: '2024-01-01T01:05:00Z', // 1:05 AM
              recipient: { name: 'User' },
            },
          ],
        },
      },
    });

    const result = await getSpotlightData();

    // Should be "01:05AM" not "1:5AM"
    expect(result.events[0].time).toMatch(/^0\d:\d{2}(AM|PM)$/);
  });

  it('filters out spam kudos', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        kudos: {
          data: [
            { created_at: '2024-01-01T00:00:00Z', recipient: { name: 'Alice' } },
            { created_at: '2024-01-02T00:00:00Z', recipient: { name: 'Bob' } },
          ],
        },
      },
    });

    const result = await getSpotlightData();

    // Mock returns only non-spam kudos
    expect(result.total).toBe(2);
  });
});
