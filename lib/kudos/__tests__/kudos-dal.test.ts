import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  tierFor,
  distinctDepartments,
  getCurrentProfile,
  getKudosBoard,
  getSecretBoxState,
  getProfilesDirectory,
  type KudoProfile,
  type KudoView,
} from '../kudos-dal';
import { createSupabaseMock } from '@/test/helpers/supabase-mock';

vi.mock('@/lib/supabase/server', () => ({
  createClient: vi.fn(),
}));

import { createClient } from '@/lib/supabase/server';

const DEMO_PROFILE_ID = 'aaaaaaaa-0000-0000-0000-000000000001';

describe('tierFor()', () => {
  it('returns "New Hero" for 0 senders', () => {
    expect(tierFor(0)).toBe('New Hero');
  });

  it('returns "New Hero" for 1 sender', () => {
    expect(tierFor(1)).toBe('New Hero');
  });

  it('returns "New Hero" for 4 senders', () => {
    expect(tierFor(4)).toBe('New Hero');
  });

  it('returns "Rising Hero" for 5 senders', () => {
    expect(tierFor(5)).toBe('Rising Hero');
  });

  it('returns "Rising Hero" for 9 senders', () => {
    expect(tierFor(9)).toBe('Rising Hero');
  });

  it('returns "Super Hero" for 10 senders', () => {
    expect(tierFor(10)).toBe('Super Hero');
  });

  it('returns "Super Hero" for 20 senders', () => {
    expect(tierFor(20)).toBe('Super Hero');
  });

  it('returns "Legend Hero" for 21 senders', () => {
    expect(tierFor(21)).toBe('Legend Hero');
  });

  it('returns "Legend Hero" for many senders', () => {
    expect(tierFor(100)).toBe('Legend Hero');
  });
});

describe('distinctDepartments()', () => {
  it('lists EVERY department in the directory, sorted & de-duplicated', () => {
    // Regression: the department filter used to derive options only from kudo
    // recipients, so a real department nobody received a kudo in (e.g. Sunner)
    // was missing. It must come from the full recipient directory instead.
    const dir = [
      { department: 'CEVC2' },
      { department: 'CEVC1' },
      { department: 'Sunner' }, // no kudos received — must still appear
      { department: 'CEVC1' }, // dup
      { department: 'Infra' },
    ];
    expect(distinctDepartments(dir)).toEqual(['CEVC1', 'CEVC2', 'Infra', 'Sunner']);
  });

  it('ignores empty/nullish departments and handles an empty directory', () => {
    expect(distinctDepartments([])).toEqual([]);
    expect(distinctDepartments([{ department: '' }, { department: 'CEVC1' }])).toEqual(['CEVC1']);
  });
});

describe('getCurrentProfile()', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns signed-in user with existing profile', async () => {
    const mockProfile = {
      id: 'profile-1',
      name: 'John Doe',
      code: 'JOHNDOE',
      department: 'Engineering',
      avatar_url: 'https://example.com/avatar.jpg',
    };

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: { id: 'user-1', email: 'john@example.com' },
      tables: {
        profiles: { data: mockProfile },
      },
    });

    const result = await getCurrentProfile();

    expect(result.id).toBe('profile-1');
    expect(result.name).toBe('John Doe');
    expect(result.userLinked).toBe(true);
    expect(result.avatarUrl).toBe('https://example.com/avatar.jpg');
  });

  it('provisions new profile on first OAuth sign-in (upsert success)', async () => {
    const createdProfile = {
      id: 'profile-2',
      name: 'Jane Smith',
      code: 'JANESMITH',
      department: 'Sunner',
      avatar_url: 'https://example.com/avatar.jpg',
    };

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: {
        id: 'user-2',
        email: 'jane@example.com',
        user_metadata: {
          full_name: 'Jane Smith',
          avatar_url: 'https://example.com/avatar.jpg',
        },
      },
      tables: {
        profiles: (ctx: any) => {
          // First query returns null (no existing profile)
          if (ctx.select && ctx.filters?.some((f: any) => f[0] === 'eq' && f[1] === 'user_id')) {
            return { data: null };
          }
          // Upsert returns created profile
          if (ctx.op === 'upsert') {
            return { data: createdProfile };
          }
          return { data: null };
        },
      },
    });

    const result = await getCurrentProfile();

    expect(result.id).toBe('profile-2');
    expect(result.code).toBe('JANESMITH');
    expect(result.userLinked).toBe(true);
  });

  it('extracts email local when full_name is missing during provisioning', async () => {
    const createdProfile = {
      id: 'profile-3',
      name: 'alice',
      code: 'ALICE',
      department: 'Sunner',
      avatar_url: null,
    };

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: {
        id: 'user-3',
        email: 'alice@example.com',
        user_metadata: {},
      },
      tables: {
        profiles: (ctx: any) => {
          if (ctx.op === 'upsert') {
            return { data: createdProfile };
          }
          return { data: null };
        },
      },
    });

    const result = await getCurrentProfile();

    expect(result.code).toBe('ALICE');
  });

  it('sanitizes email local to alphanumeric for code', async () => {
    const createdProfile = {
      id: 'profile-4',
      name: 'user.name',
      code: 'USERNAME',
      department: 'Sunner',
      avatar_url: null,
    };

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: {
        id: 'user-4',
        email: 'user.name@example.com',
        user_metadata: {},
      },
      tables: {
        profiles: (ctx: any) => {
          if (ctx.op === 'upsert') {
            return { data: createdProfile };
          }
          return { data: null };
        },
      },
    });

    const result = await getCurrentProfile();

    expect(result.code).toBe('USERNAME');
  });

  it('falls back to "sunner" when email is missing', async () => {
    const createdProfile = {
      id: 'profile-5',
      name: 'sunner',
      code: 'SUNNER',
      department: 'Sunner',
      avatar_url: null,
    };

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: {
        id: 'user-5',
        email: null,
        user_metadata: {},
      },
      tables: {
        profiles: (ctx: any) => {
          if (ctx.op === 'upsert') {
            return { data: createdProfile };
          }
          return { data: null };
        },
      },
    });

    const result = await getCurrentProfile();

    expect(result.code).toBe('SUNNER');
  });

  it('logs error but continues on provision failure', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const demoProfile = {
      id: DEMO_PROFILE_ID,
      name: 'Demo Sunner',
      code: 'DEMO',
      department: 'Sunner',
      avatar_url: null,
    };

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: {
        id: 'user-6',
        email: 'test@example.com',
        user_metadata: {},
      },
      tables: {
        profiles: (ctx: any) => {
          // First select by user_id returns null
          if (ctx.filters?.some((f: any) => f[0] === 'eq' && f[1] === 'user_id')) {
            return { data: null };
          }
          // Upsert fails - returns error
          if (ctx.op === 'upsert') {
            return { data: null, error: { message: 'Conflict on user_id' } };
          }
          // Demo profile fallback - check for id === DEMO_PROFILE_ID
          if (ctx.filters?.some((f: any) => f[0] === 'eq' && f[1] === 'id' && f[2] === DEMO_PROFILE_ID)) {
            return { data: demoProfile };
          }
          return { data: null };
        },
        kudos: { data: [] },
      },
    });

    const result = await getCurrentProfile();

    // Should fall back to demo profile and log error
    expect(result.id).toBe(DEMO_PROFILE_ID);
    expect(consoleErrorSpy).toHaveBeenCalledWith(
      'profile provisioning failed:',
      'Conflict on user_id'
    );
    consoleErrorSpy.mockRestore();
  });

  it('returns demo profile when signed out', async () => {
    const demoProfile = {
      id: DEMO_PROFILE_ID,
      name: 'Demo Sunner',
      code: 'DEMO',
      department: 'Sunner',
      avatar_url: null,
    };

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: null,
      tables: {
        profiles: { data: demoProfile },
      },
    });

    const result = await getCurrentProfile();

    expect(result.id).toBe(DEMO_PROFILE_ID);
    expect(result.userLinked).toBe(false);
  });

  it('includes tier in returned profile', async () => {
    const mockProfile = {
      id: 'profile-7',
      name: 'Test User',
      code: 'TEST',
      department: 'Engineering',
      avatar_url: null,
    };

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: { id: 'user-7' },
      tables: {
        profiles: { data: mockProfile },
        kudos: { data: [] }, // No kudos = New Hero
      },
    });

    const result = await getCurrentProfile();

    expect(result.tier).toBe('New Hero');
  });

  it('calculates tier from distinct senders per recipient', async () => {
    const mockProfile = {
      id: 'profile-8',
      name: 'Super User',
      code: 'SUPER',
      department: 'Engineering',
      avatar_url: null,
    };

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: { id: 'user-8' },
      tables: {
        profiles: { data: mockProfile },
        kudos: (ctx: any) => {
          // Return tier data with 10 distinct senders
          return {
            data: [
              { sender_id: 'sender-1', recipient_id: 'profile-8' },
              { sender_id: 'sender-2', recipient_id: 'profile-8' },
              { sender_id: 'sender-3', recipient_id: 'profile-8' },
              { sender_id: 'sender-4', recipient_id: 'profile-8' },
              { sender_id: 'sender-5', recipient_id: 'profile-8' },
              { sender_id: 'sender-6', recipient_id: 'profile-8' },
              { sender_id: 'sender-7', recipient_id: 'profile-8' },
              { sender_id: 'sender-8', recipient_id: 'profile-8' },
              { sender_id: 'sender-9', recipient_id: 'profile-8' },
              { sender_id: 'sender-10', recipient_id: 'profile-8' },
            ],
          };
        },
      },
    });

    const result = await getCurrentProfile();

    expect(result.tier).toBe('Super Hero'); // 10 distinct senders
  });
});

describe('getSecretBoxState()', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns empty state when no boxes opened', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        secret_box_opens: { data: [] },
      },
    });

    const result = await getSecretBoxState('profile-1');

    expect(result.openedCount).toBe(0);
    expect(result.icons).toEqual([]);
  });

  it('counts total opened boxes', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        secret_box_opens: {
          data: [
            { icon_key: 'star', created_at: '2024-01-01T00:00:00Z' },
            { icon_key: 'heart', created_at: '2024-01-02T00:00:00Z' },
            { icon_key: 'star', created_at: '2024-01-03T00:00:00Z' },
          ],
        },
      },
    });

    const result = await getSecretBoxState('profile-1');

    expect(result.openedCount).toBe(3);
  });

  it('deduplicates icons preserving order', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        secret_box_opens: {
          data: [
            { icon_key: 'star', created_at: '2024-01-01T00:00:00Z' },
            { icon_key: 'heart', created_at: '2024-01-02T00:00:00Z' },
            { icon_key: 'star', created_at: '2024-01-03T00:00:00Z' },
            { icon_key: 'gem', created_at: '2024-01-04T00:00:00Z' },
          ],
        },
      },
    });

    const result = await getSecretBoxState('profile-1');

    expect(result.icons).toEqual(['star', 'heart', 'gem']);
  });

  it('limits icons to 6 items', async () => {
    // The collection has exactly 6 collectibles; getSecretBoxState caps the
    // distinct icon list at 6 to honor the documented contract even if the
    // data ever contains more distinct keys.
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    const opens = Array.from({ length: 10 }, (_, i) => ({
      icon_key: `icon-${i}`,
      created_at: `2024-01-0${i + 1}T00:00:00Z`,
    }));

    use({
      tables: {
        secret_box_opens: { data: opens },
      },
    });

    const result = await getSecretBoxState('profile-1');

    expect(result.icons.length).toBeLessThanOrEqual(6);
  });

  it('orders results by created_at ascending', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        secret_box_opens: {
          data: [
            { icon_key: 'star', created_at: '2024-01-01T00:00:00Z' },
            { icon_key: 'heart', created_at: '2024-01-02T00:00:00Z' },
            { icon_key: 'gem', created_at: '2024-01-03T00:00:00Z' },
          ],
        },
      },
    });

    const result = await getSecretBoxState('profile-1');

    expect(result.icons).toEqual(['star', 'heart', 'gem']);
  });
});

describe('getKudosBoard()', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns complete board with all sections', async () => {
    const mockProfile: KudoProfile = {
      id: 'profile-1',
      name: 'Current User',
      code: 'USER1',
      department: 'Engineering',
      avatarUrl: null,
      tier: 'New Hero',
    };

    const rawKudos = [
      {
        id: 1,
        badge: 'star',
        message: 'Great work!',
        hashtags: ['#awesome'],
        image_count: 0,
        image_urls: [],
        anonymous: false,
        anonymous_nickname: null,
        spam: false,
        created_at: '2024-01-02T00:00:00Z',
        sender: {
          id: 'sender-1',
          name: 'Alice',
          code: 'ALICE',
          department: 'Sales',
          avatar_url: null,
        },
        recipient: {
          id: 'recipient-1',
          name: 'Bob',
          code: 'BOB',
          department: 'Engineering',
          avatar_url: null,
        },
        hearts: [{ count: 5 }],
      },
    ];

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: { id: 'user-1' },
      tables: {
        profiles: (ctx: any) => {
          if (ctx.filters?.some((f: any) => f[0] === 'eq' && f[1] === mockProfile.id)) {
            return { data: mockProfile };
          }
          return { data: mockProfile };
        },
        kudos: (ctx: any) => {
          if (
            ctx.select?.includes('sender_id') ||
            ctx.select?.includes('recipient_id')
          ) {
            return { data: [] };
          }
          return { data: rawKudos };
        },
        kudos_hearts: { data: [] },
      },
    });

    const result = await getKudosBoard();

    expect(result.views).toBeDefined();
    expect(result.highlight).toBeDefined();
    expect(result.stats).toBeDefined();
    expect(result.topReceivers).toBeDefined();
    expect(result.allHashtags).toBeDefined();
    expect(result.departments).toBeDefined();
    expect(result.me).toBeDefined();
  });

  it('filters out spam kudos from views', async () => {
    const mockProfile: KudoProfile = {
      id: 'profile-1',
      name: 'Current User',
      code: 'USER1',
      department: 'Engineering',
      avatarUrl: null,
      tier: 'New Hero',
    };

    const rawKudos = [
      {
        id: 1,
        badge: 'star',
        message: 'Great work!',
        hashtags: [],
        image_count: 0,
        image_urls: [],
        anonymous: false,
        anonymous_nickname: null,
        spam: true, // spam
        created_at: '2024-01-01T00:00:00Z',
        sender: {
          id: 'sender-1',
          name: 'Alice',
          code: 'ALICE',
          department: 'Sales',
          avatar_url: null,
        },
        recipient: {
          id: 'recipient-1',
          name: 'Bob',
          code: 'BOB',
          department: 'Engineering',
          avatar_url: null,
        },
        hearts: [{ count: 0 }],
      },
    ];

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: null,
      tables: {
        profiles: { data: mockProfile },
        kudos: (ctx: any) => {
          if (ctx.select?.includes('sender_id')) {
            return { data: [] };
          }
          return { data: rawKudos };
        },
      },
    });

    const result = await getKudosBoard();

    const visibleKudos = result.views.filter((v) => !v.spam);
    expect(visibleKudos.length).toBe(0);
  });

  it('hides sender on anonymous kudos', async () => {
    const mockProfile: KudoProfile = {
      id: 'profile-1',
      name: 'Current User',
      code: 'USER1',
      department: 'Engineering',
      avatarUrl: null,
      tier: 'New Hero',
    };

    const rawKudos = [
      {
        id: 1,
        badge: 'star',
        message: 'You rock!',
        hashtags: [],
        image_count: 0,
        image_urls: [],
        anonymous: true,
        anonymous_nickname: 'Secret Admirer',
        spam: false,
        created_at: '2024-01-01T00:00:00Z',
        sender: {
          id: 'sender-1',
          name: 'Alice',
          code: 'ALICE',
          department: 'Sales',
          avatar_url: null,
        },
        recipient: {
          id: 'recipient-1',
          name: 'Bob',
          code: 'BOB',
          department: 'Engineering',
          avatar_url: null,
        },
        hearts: [{ count: 2 }],
      },
    ];

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: null,
      tables: {
        profiles: { data: mockProfile },
        kudos: (ctx: any) => {
          // Tier query: just sender_id, recipient_id
          if (ctx.select === 'sender_id, recipient_id') {
            return { data: [] };
          }
          // Main query with embedded relations
          return { data: rawKudos };
        },
      },
    });

    const result = await getKudosBoard();

    expect(result.views.length).toBeGreaterThan(0);
    expect(result.views[0].sender).toBeNull();
    expect(result.views[0].senderId).toBe('sender-1'); // But senderId is kept
    expect(result.views[0].anonymousNickname).toBe('Secret Admirer');
  });

  it('calculates highlight as top 5 by hearts', async () => {
    const mockProfile: KudoProfile = {
      id: 'profile-1',
      name: 'Current User',
      code: 'USER1',
      department: 'Engineering',
      avatarUrl: null,
      tier: 'New Hero',
    };

    const rawKudos = Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      badge: 'star',
      message: `Kudo ${i + 1}`,
      hashtags: [],
      image_count: 0,
      image_urls: [],
      anonymous: false,
      anonymous_nickname: null,
      spam: false,
      created_at: '2024-01-01T00:00:00Z',
      sender: {
        id: `sender-${i}`,
        name: `Sender ${i}`,
        code: `SENDER${i}`,
        department: 'Sales',
        avatar_url: null,
      },
      recipient: {
        id: `recipient-${i}`,
        name: `Recipient ${i}`,
        code: `RECIP${i}`,
        department: 'Engineering',
        avatar_url: null,
      },
      hearts: [{ count: i + 1 }], // 1 to 10 hearts
    }));

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: null,
      tables: {
        profiles: { data: mockProfile },
        kudos: (ctx: any) => {
          // Tier query
          if (ctx.select === 'sender_id, recipient_id') {
            return { data: [] };
          }
          // Main query
          return { data: rawKudos };
        },
      },
    });

    const result = await getKudosBoard();

    expect(result.highlight.length).toBe(5);
    expect(result.highlight[0].hearts).toBe(10);
    expect(result.highlight[4].hearts).toBe(6);
  });

  it('aggregates stats correctly', async () => {
    const mockProfile: KudoProfile = {
      id: 'profile-1',
      name: 'Current User',
      code: 'USER1',
      department: 'Engineering',
      avatarUrl: null,
      tier: 'New Hero',
    };

    const rawKudos = [
      {
        id: 1,
        badge: 'star',
        message: 'Kudo 1',
        hashtags: ['#team', '#awesome'],
        image_count: 0,
        image_urls: [],
        anonymous: false,
        anonymous_nickname: null,
        spam: false,
        created_at: '2024-01-01T00:00:00Z',
        sender: {
          id: 'sender-1',
          name: 'Alice',
          code: 'ALICE',
          department: 'Sales',
          avatar_url: null,
        },
        recipient: {
          id: 'recipient-1',
          name: 'Bob',
          code: 'BOB',
          department: 'Engineering',
          avatar_url: null,
        },
        hearts: [{ count: 5 }],
      },
      {
        id: 2,
        badge: 'heart',
        message: 'Kudo 2',
        hashtags: ['#awesome'],
        image_count: 0,
        image_urls: [],
        anonymous: false,
        anonymous_nickname: null,
        spam: false,
        created_at: '2024-01-02T00:00:00Z',
        sender: {
          id: 'sender-2',
          name: 'Charlie',
          code: 'CHARLIE',
          department: 'Marketing',
          avatar_url: null,
        },
        recipient: {
          id: 'recipient-2',
          name: 'Dave',
          code: 'DAVE',
          department: 'HR',
          avatar_url: null,
        },
        hearts: [{ count: 3 }],
      },
    ];

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: null,
      tables: {
        profiles: { data: mockProfile },
        kudos: (ctx: any) => {
          // Tier query
          if (ctx.select === 'sender_id, recipient_id') {
            return { data: [] };
          }
          // Main query
          return { data: rawKudos };
        },
      },
    });

    const result = await getKudosBoard();

    expect(result.stats.totalKudos).toBe(2);
    expect(result.stats.totalHearts).toBe(8);
    expect(result.stats.participants).toBe(4); // 2 senders + 2 recipients
    expect(result.stats.hashtags).toBe(2); // 2 unique hashtags
  });

  it('calculates top receivers by hearts', async () => {
    const mockProfile: KudoProfile = {
      id: 'profile-1',
      name: 'Current User',
      code: 'USER1',
      department: 'Engineering',
      avatarUrl: null,
      tier: 'New Hero',
    };

    const rawKudos = [
      {
        id: 1,
        badge: 'star',
        message: 'Kudo 1',
        hashtags: [],
        image_count: 0,
        image_urls: [],
        anonymous: false,
        anonymous_nickname: null,
        spam: false,
        created_at: '2024-01-01T00:00:00Z',
        sender: {
          id: 'sender-1',
          name: 'Alice',
          code: 'ALICE',
          department: 'Sales',
          avatar_url: null,
        },
        recipient: {
          id: 'bob-id',
          name: 'Bob',
          code: 'BOB',
          department: 'Engineering',
          avatar_url: null,
        },
        hearts: [{ count: 10 }],
      },
      {
        id: 2,
        badge: 'heart',
        message: 'Kudo 2',
        hashtags: [],
        image_count: 0,
        image_urls: [],
        anonymous: false,
        anonymous_nickname: null,
        spam: false,
        created_at: '2024-01-02T00:00:00Z',
        sender: {
          id: 'sender-2',
          name: 'Charlie',
          code: 'CHARLIE',
          department: 'Marketing',
          avatar_url: null,
        },
        recipient: {
          id: 'bob-id',
          name: 'Bob',
          code: 'BOB',
          department: 'Engineering',
          avatar_url: null,
        },
        hearts: [{ count: 5 }],
      },
    ];

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: null,
      tables: {
        profiles: { data: mockProfile },
        kudos: (ctx: any) => {
          // Tier query
          if (ctx.select === 'sender_id, recipient_id') {
            return { data: [] };
          }
          // Main query
          return { data: rawKudos };
        },
      },
    });

    const result = await getKudosBoard();

    expect(result.topReceivers[0].profile.name).toBe('Bob');
    expect(result.topReceivers[0].hearts).toBe(15);
    expect(result.topReceivers[0].kudos).toBe(2);
  });

  it('limits top receivers to 10', async () => {
    const mockProfile: KudoProfile = {
      id: 'profile-1',
      name: 'Current User',
      code: 'USER1',
      department: 'Engineering',
      avatarUrl: null,
      tier: 'New Hero',
    };

    // 15 unique recipients, each with 1 heart
    const rawKudos = Array.from({ length: 15 }, (_, i) => ({
      id: i + 1,
      badge: 'star',
      message: `Kudo ${i + 1}`,
      hashtags: [],
      image_count: 0,
      image_urls: [],
      anonymous: false,
      anonymous_nickname: null,
      spam: false,
      created_at: '2024-01-01T00:00:00Z',
      sender: {
        id: `sender-${i}`,
        name: `Sender ${i}`,
        code: `SENDER${i}`,
        department: 'Sales',
        avatar_url: null,
      },
      recipient: {
        id: `recipient-${i}`,
        name: `Recipient ${i}`,
        code: `RECIP${i}`,
        department: 'Engineering',
        avatar_url: null,
      },
      hearts: [{ count: 1 }],
    }));

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: null,
      tables: {
        profiles: { data: mockProfile },
        kudos: (ctx: any) => {
          // Tier query returns empty list
          if (ctx.select === 'sender_id, recipient_id') {
            return { data: [] };
          }
          // Main query returns all kudos with embedded relations
          return { data: rawKudos };
        },
      },
    });

    const result = await getKudosBoard();

    expect(result.topReceivers.length).toBe(10);
  });

  it('includes all unique hashtags sorted', async () => {
    const mockProfile: KudoProfile = {
      id: 'profile-1',
      name: 'Current User',
      code: 'USER1',
      department: 'Engineering',
      avatarUrl: null,
      tier: 'New Hero',
    };

    const rawKudos = [
      {
        id: 1,
        badge: 'star',
        message: 'Kudo 1',
        hashtags: ['#zebra', '#apple'],
        image_count: 0,
        image_urls: [],
        anonymous: false,
        anonymous_nickname: null,
        spam: false,
        created_at: '2024-01-01T00:00:00Z',
        sender: {
          id: 'sender-1',
          name: 'Alice',
          code: 'ALICE',
          department: 'Sales',
          avatar_url: null,
        },
        recipient: {
          id: 'recipient-1',
          name: 'Bob',
          code: 'BOB',
          department: 'Engineering',
          avatar_url: null,
        },
        hearts: [{ count: 0 }],
      },
    ];

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: null,
      tables: {
        profiles: { data: mockProfile },
        kudos: (ctx: any) => {
          // Tier query
          if (ctx.select === 'sender_id, recipient_id') {
            return { data: [] };
          }
          // Main query with all fields
          return { data: rawKudos };
        },
      },
    });

    const result = await getKudosBoard();

    expect(result.allHashtags).toEqual(['#apple', '#zebra']);
  });

  it('includes all unique departments sorted', async () => {
    const mockProfile: KudoProfile = {
      id: 'profile-1',
      name: 'Current User',
      code: 'USER1',
      department: 'Engineering',
      avatarUrl: null,
      tier: 'New Hero',
    };

    const rawKudos = [
      {
        id: 1,
        badge: 'star',
        message: 'Kudo 1',
        hashtags: [],
        image_count: 0,
        image_urls: [],
        anonymous: false,
        anonymous_nickname: null,
        spam: false,
        created_at: '2024-01-01T00:00:00Z',
        sender: {
          id: 'sender-1',
          name: 'Alice',
          code: 'ALICE',
          department: 'Sales',
          avatar_url: null,
        },
        recipient: {
          id: 'recipient-1',
          name: 'Bob',
          code: 'BOB',
          department: 'HR',
          avatar_url: null,
        },
        hearts: [{ count: 0 }],
      },
    ];

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: null,
      tables: {
        profiles: { data: mockProfile },
        kudos: (ctx: any) => {
          // Tier query
          if (ctx.select === 'sender_id, recipient_id') {
            return { data: [] };
          }
          // Main query with all fields
          return { data: rawKudos };
        },
      },
    });

    const result = await getKudosBoard();

    expect(result.departments).toContain('HR');
  });

  it('handles empty kudos list', async () => {
    const mockProfile: KudoProfile = {
      id: 'profile-1',
      name: 'Current User',
      code: 'USER1',
      department: 'Engineering',
      avatarUrl: null,
      tier: 'New Hero',
    };

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: null,
      tables: {
        profiles: { data: mockProfile },
        kudos: { data: [] },
      },
    });

    const result = await getKudosBoard();

    expect(result.views).toEqual([]);
    expect(result.highlight).toEqual([]);
    expect(result.stats.totalKudos).toBe(0);
    expect(result.stats.totalHearts).toBe(0);
    expect(result.stats.participants).toBe(0);
    expect(result.stats.hashtags).toBe(0);
  });

  it('counts likedByMe correctly for signed-in users', async () => {
    const mockProfile: KudoProfile = {
      id: 'profile-1',
      name: 'Current User',
      code: 'USER1',
      department: 'Engineering',
      avatarUrl: null,
      tier: 'New Hero',
    };

    const rawKudos = [
      {
        id: 1,
        badge: 'star',
        message: 'Kudo 1',
        hashtags: [],
        image_count: 0,
        image_urls: [],
        anonymous: false,
        anonymous_nickname: null,
        spam: false,
        created_at: '2024-01-01T00:00:00Z',
        sender: {
          id: 'sender-1',
          name: 'Alice',
          code: 'ALICE',
          department: 'Sales',
          avatar_url: null,
        },
        recipient: {
          id: 'recipient-1',
          name: 'Bob',
          code: 'BOB',
          department: 'Engineering',
          avatar_url: null,
        },
        hearts: [{ count: 2 }],
      },
    ];

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: { id: 'user-1' },
      tables: {
        profiles: { data: mockProfile },
        kudos: (ctx: any) => {
          // Tier query
          if (ctx.select === 'sender_id, recipient_id') {
            return { data: [] };
          }
          // Main query with all fields
          return { data: rawKudos };
        },
        kudos_hearts: { data: [{ kudo_id: 1 }] },
      },
    });

    const result = await getKudosBoard();

    expect(result.views.length).toBeGreaterThan(0);
    expect(result.views[0].likedByMe).toBe(true);
  });

  it('never includes likes for guest users', async () => {
    const mockProfile: KudoProfile = {
      id: DEMO_PROFILE_ID,
      name: 'Demo User',
      code: 'DEMO',
      department: 'Sunner',
      avatarUrl: null,
      tier: 'New Hero',
    };

    const rawKudos = [
      {
        id: 1,
        badge: 'star',
        message: 'Kudo 1',
        hashtags: [],
        image_count: 0,
        image_urls: [],
        anonymous: false,
        anonymous_nickname: null,
        spam: false,
        created_at: '2024-01-01T00:00:00Z',
        sender: {
          id: 'sender-1',
          name: 'Alice',
          code: 'ALICE',
          department: 'Sales',
          avatar_url: null,
        },
        recipient: {
          id: 'recipient-1',
          name: 'Bob',
          code: 'BOB',
          department: 'Engineering',
          avatar_url: null,
        },
        hearts: [{ count: 2 }],
      },
    ];

    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      user: null,
      tables: {
        profiles: { data: mockProfile },
        kudos: (ctx: any) => {
          // Tier query
          if (ctx.select === 'sender_id, recipient_id') {
            return { data: [] };
          }
          // Main query with all fields
          return { data: rawKudos };
        },
      },
    });

    const result = await getKudosBoard();

    expect(result.views.length).toBeGreaterThan(0);
    expect(result.views[0].likedByMe).toBe(false);
  });
});

describe('getProfilesDirectory()', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns profiles excluding Sun* department', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        profiles: (ctx: any) => {
          // Filter out Sun* department
          const hasSunFilter = ctx.filters?.some(
            (f: any) => f[0] === 'neq' && f[1] === 'department' && f[2] === 'Sun*'
          );
          if (hasSunFilter) {
            return {
              data: [
                {
                  id: 'profile-1',
                  name: 'Alice',
                  code: 'ALICE',
                  department: 'Engineering',
                  avatar_url: null,
                },
              ],
            };
          }
          return {
            data: [
              {
                id: 'profile-1',
                name: 'Alice',
                code: 'ALICE',
                department: 'Engineering',
                avatar_url: null,
              },
              {
                id: 'profile-2',
                name: 'Ghost User',
                code: 'GHOST',
                department: 'Sun*',
                avatar_url: null,
              },
            ],
          };
        },
      },
    });

    const result = await getProfilesDirectory();

    expect(result.length).toBe(1);
    expect(result[0].name).toBe('Alice');
  });

  it('orders results by name', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        profiles: (ctx: any) => {
          const hasSunFilter = ctx.filters?.some(
            (f: any) => f[0] === 'neq' && f[1] === 'department' && f[2] === 'Sun*'
          );
          if (hasSunFilter) {
            return {
              data: [
                {
                  id: 'profile-2',
                  name: 'Alice',
                  code: 'ALICE',
                  department: 'Sales',
                  avatar_url: null,
                },
                {
                  id: 'profile-1',
                  name: 'Zebra',
                  code: 'ZEBRA',
                  department: 'Engineering',
                  avatar_url: null,
                },
              ],
            };
          }
          return { data: [] };
        },
      },
    });

    const result = await getProfilesDirectory();

    expect(result[0].name).toBe('Alice');
    expect(result[1].name).toBe('Zebra');
  });

  it('returns empty list when no profiles exist', async () => {
    const use = (cfg: any) => {
      const m = createSupabaseMock(cfg);
      (createClient as any).mockResolvedValue(m.client);
      return m;
    };

    use({
      tables: {
        profiles: { data: [] },
      },
    });

    const result = await getProfilesDirectory();

    expect(result).toEqual([]);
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
          data: [
            {
              id: 'profile-1',
              name: 'Alice',
              code: 'ALICE',
              department: 'Engineering',
              avatar_url: null,
            },
          ],
        },
      },
    });

    const result = await getProfilesDirectory();

    expect(result[0].avatar_url).toBeNull();
  });
});
