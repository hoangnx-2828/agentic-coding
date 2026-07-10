export const meta = {
  name: 'saa-test-authoring',
  description: 'Fan out unit-test authoring across the kudo-saa source surface to reach >90% coverage',
  phases: [
    { title: 'Author', detail: 'one tester agent per source bucket, each self-verifies green + coverage' },
  ],
};

const CWD = '/home/nguyen.xuan.hoang@sun-asterisk.com/Projects/kudo-saa';

const PREAMBLE = `
You are writing Vitest unit tests for the "kudo-saa" Next.js 16 app. Work meticulously and thoroughly.

## Environment
- Working dir: ${CWD}
- Node: prepend PATH before any node/npx command: \`export PATH="$HOME/.nvm/versions/node/v22.23.1/bin:$PATH"\`
- Test runner: Vitest (jsdom env, globals ON, React Testing Library). Config: vitest.config.ts.
- Run your tests: \`cd ${CWD} && export PATH="$HOME/.nvm/versions/node/v22.23.1/bin:$PATH" && npx vitest run <your test file paths>\`
- \`next/image\` is ALREADY globally mocked in vitest.setup.ts — do not remock it.

## Where tests go
- Co-locate in a \`__tests__/\` folder next to the source file, filename \`<name>.test.ts\` or \`.test.tsx\`.
  e.g. source \`components/home/site-header.tsx\` -> test \`components/home/__tests__/site-header.test.tsx\`.
- vitest only picks up \`**/__tests__/**/*.test.ts(x)\`.

## Shared helpers (USE THESE — do not reinvent)
- \`@/test/helpers/supabase-mock\` exports \`createSupabaseMock(config)\`. It returns \`{ client, ops, writeTo }\`.
  config = { user?: {id}|null, tables?: Record<table, responder>, storage?, rpc?, auth? }.
  A responder is: a Result object \`{data,error}\` (returned for EVERY query to that table — order-independent),
  OR a Result[] queue (FIFO), OR a function \`(ctx)=>Result\` where ctx = { table, select, filters, terminal, op, payload }.
  IMPORTANT: when one table is queried multiple times concurrently with different shapes (e.g. getKudosBoard),
  use a FUNCTION responder branching on \`ctx.select\` / \`ctx.op\`. \`ops\` records every resolved query for assertions;
  \`writeTo(table)\` finds the insert/update/upsert/delete op.
- \`@/test/helpers/form-data\` exports \`buildFormData(fields)\` and \`fakeImageFile(name?,type?,bytes?)\` for Server Action tests.

## Canonical patterns
1) Supabase-backed action / DAL:
   \`\`\`ts
   import { describe, it, expect, vi, beforeEach } from "vitest";
   vi.mock("@/lib/supabase/server", () => ({ createClient: vi.fn() }));
   vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
   import { createClient } from "@/lib/supabase/server";
   import { createSupabaseMock } from "@/test/helpers/supabase-mock";
   const use = (cfg) => { const m = createSupabaseMock(cfg); (createClient as any).mockResolvedValue(m.client); return m; };
   beforeEach(() => vi.clearAllMocks());
   // then: use({ user:{id:"u1"}, tables:{ profiles:{data:{...}}, kudos:(q)=> q.op==="insert"?{data:{id:1}}:{data:[]} } });
   \`\`\`
2) ASYNC server component (a component whose function is \`async\` / fetches data): call it and await, then render:
   \`\`\`ts
   import { render, screen } from "@testing-library/react";
   const el = await SiteHeader({ locale: "vi" });  // mock its DAL deps with vi.mock first
   render(el);
   \`\`\`
3) Presentational (sync) component: \`render(<Comp {...props} />)\`.
4) Client component ("use client") with interaction: \`render\` + \`import userEvent from "@testing-library/user-event"\`.
5) next/navigation when imported by the component:
   \`vi.mock("next/navigation", () => ({ useRouter:()=>({push:vi.fn(),refresh:vi.fn(),replace:vi.fn()}), usePathname:()=>"/", useSearchParams:()=>new URLSearchParams(), redirect:vi.fn(), notFound:vi.fn() }));\`
6) next/headers cookies: \`vi.mock("next/headers", () => ({ cookies: vi.fn(async()=>({ get:()=>undefined, set:vi.fn() })) }));\`

## Rules (STRICT)
- READ each target source file fully before writing its tests. Test REAL behavior — cover every branch/return path/error path.
- Follow TDD spirit: after writing, RUN vitest and confirm the test PASSES against the real code. A test that never ran does not count.
- DO NOT modify any production source under app/, lib/, components/, proxy.ts. If a test reveals a genuine BUG in the source,
  do NOT paper over it and do NOT change the source — record it in \`bugsFound\` and mark that one test \`it.skip\` with a comment.
- DO NOT touch vitest.config.ts, vitest.setup.ts, the shared helpers, or files outside your bucket.
- Aim for >90% line coverage on EACH of your target files. Check with:
  \`npx vitest run <your tests> --coverage 2>&1 | grep -E "<filename>"\` (all:true is on, so your files show real %).
- Keep test files focused and under ~250 lines; split into multiple test files if a source file is large.
- Code comments in English, matching the codebase style.

## Report (return the structured object)
Return: bucket name, list of test files you created, total test count, whether ALL your tests pass (allGreen),
the per-file coverage % you achieved for each target, any bugs found, and notes on anything you could not cover.
`;

const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['bucket', 'testFiles', 'testCount', 'allGreen', 'coverage', 'bugsFound', 'notes'],
  properties: {
    bucket: { type: 'string' },
    testFiles: { type: 'array', items: { type: 'string' } },
    testCount: { type: 'integer' },
    allGreen: { type: 'boolean' },
    coverage: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['file', 'linesPct'],
        properties: { file: { type: 'string' }, linesPct: { type: 'number' } },
      },
    },
    bugsFound: { type: 'array', items: { type: 'string' } },
    notes: { type: 'string' },
  },
};

const BUCKETS = [
  {
    name: 'lib-pure-logic',
    files: [
      'lib/event/event-config.ts', 'lib/kudos/btc-gifts.ts', 'lib/kudos/content-standards.ts',
      'lib/notifications/time-ago.ts', 'lib/awards/awards-data.ts', 'lib/awards/awards-detail.ts',
      'lib/i18n/get-locale.ts',
      'lib/i18n/dictionaries/en.ts', 'lib/i18n/dictionaries/vi.ts', 'lib/i18n/dictionaries/kudos-page-content.ts',
      'lib/i18n/dictionaries/write-kudo-content.ts', 'lib/i18n/dictionaries/rules-content.ts',
      'lib/i18n/dictionaries/standards-content.ts', 'lib/i18n/dictionaries/notification-content.ts',
      'lib/i18n/dictionaries/menu-content.ts', 'lib/i18n/dictionaries/profile-content.ts',
      'lib/i18n/dictionaries/awards-page-content.ts',
    ],
    hint: 'Pure functions + static dictionaries. event-config: mock Date via passing nowMs arg (functions accept nowMs). get-locale: vi.mock next/headers cookies to hit both branches (valid locale + fallback). Dictionaries: import and assert key shape / both locales present (importing executes the module = coverage). content-standards: cover profanity + too-short + valid. btc-gifts: giftByKey hit + miss.',
  },
  {
    name: 'lib-kudos-dal',
    files: ['lib/kudos/kudos-dal.ts', 'lib/kudos/kudos-page-dal.ts'],
    hint: 'Use createSupabaseMock. Cover getCurrentProfile ALL branches (signed-in w/ existing profile; signed-in provisioning a new profile via upsert incl. provision error path; signed-out demo fallback), getHeroTiers, tierFor boundaries (0,1,4,5,9,10,20,21), toView (anonymous hides sender), getKudosBoard (use FUNCTION responder for "kudos" branching on ctx.select: the embedded-relations select vs sender_id/recipient_id select), getSecretBoxState, getProfilesDirectory, fetchMyHeartedIds. Read kudos-page-dal.ts and cover its paged query + shaping fully.',
  },
  {
    name: 'lib-notifications-auth-supabase',
    files: ['lib/notifications/notifications-dal.ts', 'lib/auth/dal.ts', 'lib/supabase/client.ts', 'lib/supabase/server.ts'],
    hint: 'notifications-dal: cover getNotifications, getNotificationsPage (count+range+page math), pushNotification (insert), markAllRead/markRead if present, unread count, toView helper. Read the file for exact exports. lib/auth/dal: mock supabase auth.getUser. lib/supabase/client+server: vi.mock @supabase/ssr (createBrowserClient/createServerClient) and assert createClient calls them with the env URL + anon key; for server.ts also exercise the cookies getAll/setAll callbacks (mock next/headers cookies).',
  },
  {
    name: 'app-kudos-actions',
    files: ['app/kudos/actions.ts'],
    hint: 'The richest file. Cover: submitKudo — missing-fields (no recipient/badge/message/hashtags), field caps (message>1000 etc), auth-required (user not linked), self-recipient, standards-violation, image-type reject, image-too-large reject, storage upload error, happy path (assert kudos insert payload via ops), isNewSender level-up notification threshold, non-new-sender path. toggleHeart — add (insert + notify author + secret_box milestone at multiples of 5), remove (delete), self-like (no notify), auth-required. openSecretBox — auth-required, no-box (floor(hearts/5)-opened<=0), reveal uncollected icon, complete-collection gift branch (btc_gift update + gift_awards insert + notification). updateKudo — missing-fields, caps, auth-required, standards-violation, not-owner (maybeSingle null), happy path. Mock next/cache revalidatePath, and pushNotification is internal (goes through notifications table insert) so just give the notifications table a {data:null} responder. crypto.randomUUID exists in node. Use fakeImageFile for uploads. To force the random icon/gift deterministically you may vi.spyOn(Math,"random").mockReturnValue(0).',
  },
  {
    name: 'app-actions-and-proxy',
    files: ['app/(auth)/actions.ts', 'app/notifications/actions.ts', 'app/(protected)/notes/actions.ts', 'proxy.ts'],
    hint: '(auth)/actions: signout (mock next/navigation redirect + next/cache), signInWithGoogle (mock next/headers headers() for origin; cover NEXT_PUBLIC_SITE_URL set vs origin-header fallback vs default; error return; redirect on data.url — redirect throws in real next so mock it). notifications/actions + notes/actions: read & cover fully with supabase mock. proxy.ts: this is Next middleware — mock @supabase/ssr createServerClient to return a client whose auth.getUser returns configurable user; mock @/lib/event/event-config isSiteOpen; build a fake NextRequest ({ nextUrl: new URL(...), cookies:{ getAll:()=>[], set:vi.fn() }, url }); import { proxy }; cover: oauth code forwarding when code present outside /auth, prelaunch redirect to /countdown when !isSiteOpen, protected route redirect to /login when no user, auth route bounce to / when user present, and normal pass-through. You may need to mock next/server NextResponse (next/server works in node, prefer real).',
  },
  {
    name: 'app-client-comps-and-errors',
    files: ['app/(protected)/notes/note-item.tsx', 'app/error.tsx', 'app/not-found.tsx'],
    hint: 'note-item: client component; render + interactions (mock any action prop). error.tsx: client error boundary — render with a fake error + reset fn, assert reset button calls reset. not-found.tsx: render, assert content/links. Mock next/navigation and next/link as needed.',
  },
  {
    name: 'components-home',
    files: [
      'components/home/site-header.tsx', 'components/home/account-menu.tsx', 'components/home/hero-section.tsx',
      'components/home/quick-widget.tsx', 'components/home/kudos-section.tsx', 'components/home/award-card.tsx',
      'components/home/root-further-section.tsx', 'components/home/nav-links.tsx', 'components/home/site-footer.tsx',
      'components/home/footer-standards-link.tsx', 'components/home/awards-section.tsx',
    ],
    hint: 'Mix of async server components (site-header fetches profile + notifications — mock its DAL imports with vi.mock, then `render(await SiteHeader(props))`) and presentational/client components. READ each file to classify. Mock next/link, next/navigation, and any DAL/i18n imports. Assert rendered text/links/props for each.',
  },
  {
    name: 'components-kudos-1',
    files: [
      'components/kudos/write-kudo-form.tsx', 'components/kudos/spotlight-board.tsx', 'components/kudos/kudo-post-card.tsx',
      'components/kudos/highlight-carousel.tsx', 'components/kudos/kudos-sidebar.tsx', 'components/kudos/kudos-profile-search.tsx',
      'components/kudos/recipient-search-dropdown.tsx',
    ],
    hint: 'Mostly client components. write-kudo-form uses useActionState + server action props/imports — mock the action (vi.mock @/app/kudos/actions) and child pickers; cover submit, validation overlay show/dismiss, edit mode. spotlight-board uses deterministic Math.imul hashing — render with sample data, assert items render. kudo-post-card: render both variants (highlight/default), long content, anonymous. Build realistic KudoView props (see lib/kudos/kudos-dal.ts KudoView interface). Split into multiple test files as needed.',
  },
  {
    name: 'components-kudos-2',
    files: [
      'components/kudos/hashtag-picker.tsx', 'components/kudos/kudos-pagination.tsx', 'components/kudos/kudos-hero.tsx',
      'components/kudos/like-button.tsx', 'components/kudos/kudos-filter-bar.tsx', 'components/kudos/add-link-popover.tsx',
      'components/kudos/copy-link-button.tsx',
    ],
    hint: 'Client components. like-button calls toggleHeart action — mock @/app/kudos/actions, cover optimistic toggle + error. copy-link-button uses navigator.clipboard — stub it (Object.assign(navigator,{clipboard:{writeText:vi.fn().mockResolvedValue(undefined)}})). hashtag-picker/add-link-popover: add/remove interactions. kudos-pagination/kudos-filter-bar: render states + click handlers (mock next/navigation router).',
  },
  {
    name: 'components-notifications-profile',
    files: [
      'components/notifications/notification-bell.tsx', 'components/notifications/notification-item.tsx',
      'components/profile/profile-hero.tsx', 'components/profile/profile-bits.tsx', 'components/profile/profile-feed-filter.tsx',
      'components/profile/secret-box-button.tsx', 'components/profile/secret-box-aura.tsx', 'components/profile/sparkle-swirl.tsx',
    ],
    hint: 'secret-box-button: client; mock the openAction prop (returns {icon} / {gift} / {error}); cover open flow, reveal, gift reveal, no-box/count<=0 disabled. notification-bell/item: render read/unread states, link to detail. profile-hero/bits: presentational (build KudoProfile-ish props). secret-box-aura/sparkle-swirl: trivial presentational (render, assert element present). READ each to see props.',
  },
  {
    name: 'components-countdown-awards-errors-ui',
    files: [
      'components/countdown/countdown-timer.tsx', 'components/countdown/countdown-stage.tsx', 'components/countdown/led-digit.tsx',
      'components/awards/award-detail-row.tsx', 'components/awards/awards-sidebar-nav.tsx',
      'components/errors/robot-404-illustration.tsx', 'components/errors/access-denied-illustration.tsx',
      'components/ui/pagination.tsx', 'components/ui/select-dropdown.tsx',
    ],
    hint: 'countdown-timer: client, uses timers — use vi.useFakeTimers()/advanceTimersByTime and assert digits update; pass a target time prop. led-digit/countdown-stage: presentational. award-detail-row/awards-sidebar-nav: presentational + maybe client nav. illustrations: pure SVG components (render, assert svg present). ui/pagination: cover page math + disabled edges + hrefFor. ui/select-dropdown: open/select/close interactions with userEvent.',
  },
];

phase('Author');

const results = await parallel(
  BUCKETS.map((b) => () =>
    agent(
      `${PREAMBLE}\n\n## YOUR BUCKET: ${b.name}\nWrite comprehensive Vitest tests for EACH of these source files, then run vitest to confirm green and check coverage:\n${b.files.map((f) => `  - ${f}`).join('\n')}\n\nBucket-specific guidance: ${b.hint}\n\nRemember: read each file first, cover every branch, run vitest until all green, aim >90% lines per file. Report the structured result.`,
      { label: `test:${b.name}`, phase: 'Author', agentType: 'tester', schema: SCHEMA },
    ),
  ),
);

const clean = results.filter(Boolean);
const totalTests = clean.reduce((s, r) => s + (r.testCount || 0), 0);
const allGreen = clean.every((r) => r.allGreen);
const bugs = clean.flatMap((r) => (r.bugsFound || []).map((bug) => `[${r.bucket}] ${bug}`));

log(`Authoring done: ${clean.length}/${BUCKETS.length} buckets, ${totalTests} tests, allGreen=${allGreen}, bugs=${bugs.length}`);

return { buckets: clean, totalTests, allGreen, bugs };
