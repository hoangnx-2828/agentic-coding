import { vi } from "vitest";

/**
 * Shared Supabase test double for unit-testing Server Actions / DAL modules.
 *
 * The real app talks to Supabase through a fluent, chainable query builder
 * (`supabase.from("t").select(...).eq(...).single()`). This mock reproduces
 * that surface faithfully enough that the REAL action/DAL logic runs unchanged
 * — only the network boundary is faked.
 *
 * Responses are matched by *context* (table + select + filters), NOT by call
 * order, because functions like `getKudosBoard()` fire several queries against
 * the same table concurrently via `Promise.all`. A per-table `TableResponder`
 * receives the full {@link QueryContext} and returns the `{ data, error }`.
 */

export type Result = { data?: unknown; error?: unknown };

export interface QueryContext {
  table: string;
  /** Argument passed to `.select()`, or "" when none. */
  select: string;
  /** Ordered filter/modifier calls, e.g. `[["eq","spam",false]]`. */
  filters: Array<[string, ...unknown[]]>;
  /** Terminal accessor used, if any. */
  terminal: "single" | "maybeSingle" | null;
  /** Write op, when the chain mutated. */
  op?: "insert" | "update" | "upsert" | "delete";
  /** Payload handed to insert/update/upsert. */
  payload?: unknown;
}

/**
 * A per-table response.
 * - `Result` object → returned for EVERY query on that table (order-independent).
 * - `Result[]` → FIFO queue, one shifted per query.
 * - function → full control; inspect the {@link QueryContext} and return a Result.
 */
export type TableResponder = Result | Result[] | ((ctx: QueryContext) => Result);

const CHAIN_FILTERS = [
  "eq", "neq", "is", "in", "gt", "gte", "lt", "lte",
  "like", "ilike", "contains", "match", "or", "filter",
  "order", "range", "limit", "not",
] as const;

class QueryBuilder implements PromiseLike<Result> {
  readonly ctx: QueryContext;
  private readonly responder: TableResponder;
  private readonly ops: QueryContext[];

  constructor(table: string, responder: TableResponder, ops: QueryContext[]) {
    this.ctx = { table, select: "", filters: [], terminal: null };
    this.responder = responder;
    this.ops = ops;
    for (const name of CHAIN_FILTERS) {
      (this as unknown as Record<string, unknown>)[name] = (...args: unknown[]) => {
        this.ctx.filters.push([name, ...args] as [string, ...unknown[]]);
        return this;
      };
    }
  }

  select(arg: string = "") {
    this.ctx.select = String(arg);
    return this;
  }
  insert(payload: unknown) { this.ctx.op = "insert"; this.ctx.payload = payload; return this; }
  update(payload: unknown) { this.ctx.op = "update"; this.ctx.payload = payload; return this; }
  upsert(payload: unknown) { this.ctx.op = "upsert"; this.ctx.payload = payload; return this; }
  delete() { this.ctx.op = "delete"; return this; }
  single() { this.ctx.terminal = "single"; return this; }
  maybeSingle() { this.ctx.terminal = "maybeSingle"; return this; }

  private resolveResult(): Result {
    this.ops.push({ ...this.ctx, filters: [...this.ctx.filters] });
    const r = this.responder;
    let out: Result | undefined;
    if (typeof r === "function") out = r(this.ctx);
    else if (Array.isArray(r)) out = r.shift();
    else out = r;
    return out ?? { data: null, error: null };
  }

  then<TResult1 = Result, TResult2 = never>(
    onfulfilled?: ((value: Result) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,
  ): PromiseLike<TResult1 | TResult2> {
    return Promise.resolve(this.resolveResult()).then(onfulfilled, onrejected);
  }
}

export interface SupabaseMockConfig {
  /** `auth.getUser()` user; `null`/omitted = signed-out. */
  user?: Record<string, unknown> | null;
  /** Per-table responders (see {@link TableResponder}). */
  tables?: Record<string, TableResponder>;
  /** Storage behaviour for the kudo-images bucket. */
  storage?: {
    uploadError?: { message: string } | null;
    /** Base for getPublicUrl → `${publicUrlBase}/${path}`. */
    publicUrlBase?: string;
  };
  /** `.rpc(name)` results. */
  rpc?: Record<string, Result>;
  /** Overrides for auth methods beyond getUser. */
  auth?: {
    signInWithOAuth?: Result & { data?: { url?: string } };
    exchangeCodeForSession?: Result;
    signOutError?: { message: string } | null;
  };
}

export interface SupabaseMock {
  client: Record<string, unknown>;
  /** Every resolved query, in resolution order — for assertions. */
  ops: QueryContext[];
  /** Convenience: find the recorded op that wrote to a table. */
  writeTo: (table: string) => QueryContext | undefined;
}

/** Build a Supabase client test double. See file header for the response model. */
export function createSupabaseMock(config: SupabaseMockConfig = {}): SupabaseMock {
  const ops: QueryContext[] = [];
  const { user = null, tables = {}, storage = {}, rpc = {}, auth = {} } = config;
  const uploadFn = vi.fn(async () => ({
    data: storage.uploadError ? null : { path: "uploaded" },
    error: storage.uploadError ?? null,
  }));
  const publicUrlBase = storage.publicUrlBase ?? "https://sb.test/storage/v1/object/public/kudo-images";

  const client: Record<string, unknown> = {
    from: (table: string) =>
      new QueryBuilder(table, tables[table] ?? ({ data: null, error: null } as Result), ops),
    auth: {
      getUser: vi.fn(async () => ({ data: { user }, error: null })),
      getSession: vi.fn(async () => ({ data: { session: user ? { user } : null }, error: null })),
      signInWithOAuth: vi.fn(async () => auth.signInWithOAuth ?? { data: { url: "https://sb.test/auth/v1/authorize?provider=google" }, error: null }),
      signOut: vi.fn(async () => ({ error: auth.signOutError ?? null })),
      exchangeCodeForSession: vi.fn(async () => auth.exchangeCodeForSession ?? { data: { session: user ? { user } : {} }, error: null }),
    },
    storage: {
      from: () => ({
        upload: uploadFn,
        getPublicUrl: (path: string) => ({ data: { publicUrl: `${publicUrlBase}/${path}` } }),
      }),
    },
    rpc: vi.fn(async (name: string) => rpc[name] ?? { data: null, error: null }),
  };

  return {
    client,
    ops,
    writeTo: (table) => ops.find((o) => o.table === table && o.op),
  };
}
