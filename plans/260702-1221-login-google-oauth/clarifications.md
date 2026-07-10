# Login (screenId GzbNeVGJHz) — Clarifications

## Session 2026-07-02
- Q: Auth method (Figma = Google OAuth vs scaffold email/password) → A: Google OAuth per Figma — signInWithOAuth('google') + /auth/callback route; local needs Google client id/secret in supabase config
- Q: Post-login redirect (spec says /todo) → A: Kudos home (/)
- Q: Language selector VN/EN scope → A: Full functional i18n — NEXT_LOCALE cookie + VN/EN dictionaries + setLocale action
- Q: Takumi SDD mode → A: off (takumi.sddMode=off)

## Definition of Done (user, image 2026-07-02)
- UI: pixel-perfect vs Figma design
- Logic: exactly per MoMorph Screen Specs
- Quality: full Unit Test + E2E Test, TDD

## Session 2026-07-02 (code review fix pass)
- Q: EN flag asset absent in Figma — how to render the EN option's flag icon? → A: Placeholder accepted — reuse the VN flag glyph for EN until design supplies a dedicated EN flag asset
