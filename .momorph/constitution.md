<!--
Sync Impact Report
═══════════════════════════════════════════
Version change: N/A → 1.0.0 (initial adoption)
Modified principles: N/A (first version)
Added sections:
  - Core Principles (5 principles)
  - Technology Stack & Constraints
  - Development Workflow
  - Governance
Removed sections: N/A
Templates requiring updates:
  - .momorph/templates/plan-template.md ✅ aligned (Constitution Compliance Check section exists)
  - .momorph/templates/spec-template.md ✅ aligned (responsive, accessibility, functional/technical requirements)
  - .momorph/templates/tasks-template.md ✅ aligned (phase structure supports TDD, security polish phase)
Follow-up TODOs: None
═══════════════════════════════════════════
-->

# Agentic Coding Hands-on Constitution

## Core Principles

### I. Clean Code & Source Organization

- All code MUST be concise, readable, and self-documenting.
  Avoid unnecessary abstractions, dead code, and premature optimization.
- File and folder structure MUST follow Next.js App Router conventions:
  - `src/app/` for routes, layouts, and pages
  - `src/components/` for reusable UI components
  - `src/libs/` for utility libraries and service clients
  - `src/hooks/` for custom React hooks
  - `src/types/` for shared TypeScript type definitions
- Each module MUST have a single, clear responsibility.
  Keep files under 200 lines where practical; extract when logic
  becomes independently testable.
- TypeScript strict mode MUST remain enabled.
  Avoid `any` type — use explicit types or `unknown` with
  narrowing. Leverage path aliases (`@/*`) for imports.
- Naming conventions:
  - Components: PascalCase (`LoginForm.tsx`)
  - Utilities/hooks: camelCase (`useAuth.ts`, `formatDate.ts`)
  - Constants: UPPER_SNAKE_CASE
  - CSS classes: Tailwind utility classes preferred;
    custom classes use kebab-case

### II. Responsive-First Design

- All UI components MUST render correctly across mobile (320px+),
  tablet (768px+), and desktop (1024px+) viewports.
- Use TailwindCSS responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`)
  as the primary mechanism for responsive behavior.
  Avoid custom media queries unless Tailwind utilities are
  insufficient.
- Mobile-first approach: base styles target the smallest viewport;
  larger breakpoints add progressive enhancements.
- Touch targets MUST be at least 44x44px on mobile.
- Text MUST remain readable without horizontal scrolling on any
  supported viewport.
- Images and media MUST use responsive sizing
  (`max-w-full`, `object-fit`) to prevent overflow.

### III. Security by Default (OWASP)

- All user input MUST be validated and sanitized at system
  boundaries (API routes, form submissions, URL parameters).
- Server Actions and API routes MUST verify authentication and
  authorization before processing requests. Use Supabase Auth
  tokens — never trust client-side state alone.
- Environment variables containing secrets (API keys, database
  credentials) MUST NOT be prefixed with `NEXT_PUBLIC_`.
  Only publishable/public keys may be exposed to the client.
- Protect against OWASP Top 10:
  - **Injection**: Use parameterized queries via Supabase client;
    never concatenate user input into SQL or commands.
  - **XSS**: React's JSX escaping provides baseline protection;
    avoid `dangerouslySetInnerHTML` unless absolutely necessary
    and content is sanitized.
  - **CSRF**: Use Next.js Server Actions with built-in CSRF
    protection; validate `Origin`/`Referer` headers on custom
    API endpoints.
  - **Broken Access Control**: Enforce Row Level Security (RLS)
    policies in Supabase for all database tables.
  - **Security Misconfiguration**: Review `_headers` file and
    Cloudflare Worker headers for proper CSP, HSTS, and
    X-Frame-Options directives.
- Dependencies MUST be kept up-to-date. Run `yarn audit`
  periodically and resolve critical/high vulnerabilities promptly.

### IV. Test-First Development (NON-NEGOTIABLE)

- TDD cycle MUST be followed: **Red → Green → Refactor**.
  Write failing tests first, implement minimal code to pass,
  then refactor while keeping tests green.
- Unit tests MUST cover all business logic, utility functions,
  and data transformations.
- Integration tests MUST be written for:
  - API route handlers
  - Supabase database interactions
  - Authentication flows
  - Cross-component interactions
- Tests MUST be co-located with source code or placed in a
  parallel `__tests__/` directory matching the source structure.
- Every pull request MUST include tests for new functionality
  and regression tests for bug fixes.
- Test names MUST describe the expected behavior, not the
  implementation (e.g., "displays error when email is invalid"
  not "calls setError with message").

### V. Simplicity & Performance

- Follow YAGNI (You Aren't Gonna Need It): implement only what
  is required by the current specification. Do not add
  configurability, feature flags, or abstractions for
  hypothetical future needs.
- Prefer Next.js built-in features (Server Components, Server
  Actions, Image optimization, Font optimization) over
  third-party alternatives when functionality is equivalent.
- Minimize client-side JavaScript: default to Server Components;
  only add `"use client"` when interactivity or browser APIs
  are genuinely needed.
- Leverage Cloudflare Workers edge runtime for low-latency
  responses. Be aware of Workers runtime constraints
  (no Node.js filesystem, limited CPU time).
- Database queries MUST be efficient: use appropriate indexes,
  avoid N+1 queries, and leverage Supabase's built-in filtering
  and pagination.

## Technology Stack & Constraints

| Layer          | Technology                        | Version/Notes               |
|----------------|-----------------------------------|-----------------------------|
| Framework      | Next.js (App Router)              | 15.x with Turbopack         |
| Runtime        | Cloudflare Workers                | via @opennextjs/cloudflare   |
| UI Library     | React                             | 19.x (Server Components)    |
| Styling        | TailwindCSS                       | v4                           |
| Database       | Supabase (PostgreSQL)             | Local dev via Docker         |
| Authentication | Supabase Auth                     | Google OAuth + email/pass    |
| Language       | TypeScript                        | Strict mode enabled          |
| Package Manager| Yarn                              | 1.22.22                      |
| Linting        | ESLint                            | next/core-web-vitals config  |
| Deployment     | Cloudflare Workers                | staging + production envs    |

**Constraints:**
- All server-side code MUST be compatible with the Cloudflare
  Workers runtime (V8 isolates, no native Node.js modules).
- Supabase client initialization MUST use the SSR helper
  (`@supabase/ssr`) for server-side usage and the standard
  client for browser-only usage, as established in `src/libs/supabase/`.
- Middleware (`src/libs/supabase/middleware.ts`) MUST handle
  session refresh and auth token management.

## Development Workflow

1. **Branch from `main`** for all feature work.
2. **Write specification** before coding (use `/momorph.specify`
   for Figma-driven features).
3. **Write tests first** following TDD (Principle IV).
4. **Implement** minimal code to pass tests.
5. **Refactor** while tests remain green.
6. **Run full lint and test suite** before committing:
   - `yarn lint` — ESLint checks
   - Test runner (configured per project needs)
7. **Commit** using conventional commit messages
   (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`).
8. **Review** — all code changes require review before merging.
   Reviewer MUST verify constitution compliance.

**Local Development:**
- `make up` — Start Supabase local containers
- `make dev` — Start Next.js dev server with Turbopack
- `make down` — Stop local containers

## Governance

- This constitution is the **single source of truth** for all
  development decisions in this project. When in doubt, refer
  here first.
- All pull requests and code reviews MUST verify compliance with
  each principle listed above. Non-compliance MUST be flagged
  and resolved before merging.
- Amendments to this constitution require:
  1. A written proposal describing the change and rationale.
  2. Review and approval by the project lead or team consensus.
  3. Version bump following semantic versioning:
     - **MAJOR**: Removal or redefinition of existing principles.
     - **MINOR**: Addition of new principles or material expansion.
     - **PATCH**: Clarifications, typo fixes, non-semantic edits.
  4. Update of `LAST_AMENDED_DATE` and `CONSTITUTION_VERSION`.
  5. Propagation check across dependent templates
     (`plan-template.md`, `spec-template.md`, `tasks-template.md`).
- Complexity beyond what is specified here MUST be justified in
  the relevant pull request description.

**Version**: 1.0.0 | **Ratified**: 2026-03-03 | **Last Amended**: 2026-03-03
