# Kage no Tsumi — Codebase Audit

**Audit date:** 14 December 2026  
**Repository:** tsumikageno/kagenotsumi  
**Audited branch:** main  
**Audited commit:** 23da1ef998067626ec2020f0740ada1942882159  
**Website:** https://kagenotsumi.vercel.app  
**Audit method:** Static inspection of source, configuration, tests, workflows, and documentation. No application code was modified. No runtime browser testing or test suite execution was performed as part of this audit.

---

## 1. Executive Summary and Project Health

### Overall Health
The project is in good health for its intended purpose as a personal creative brand hub and story site. It is a fully client-side Vite + React 19 + TypeScript application with Tailwind CSS. Core functionality (landing, Chronicle, Community Archives with local Markdown authoring, IGN generator, Merch concepts, SEO) is present and structurally sound.

### Stability and Suitability
Suitable for a personal site. The architecture is simple, maintainable at current scale, and free of unnecessary backend complexity. Community content is correctly isolated as non-canon and browser-local.

### Major Strengths
- Clear separation of official Chronicle (hardcoded, canon) vs Community Archives (localStorage, non-canon).
- Custom Markdown renderer that avoids raw HTML injection and sanitizes link protocols.
- Strong SEO foundation: pre-generated static HTML per route, Open Graph, Twitter cards, JSON-LD, robots.txt, sitemap.xml, canonicals, and a custom 404.
- ErrorBoundary with development vs production messaging.
- CI workflow that runs lint, build, and route/metadata tests.
- Recent improvements to Markdown link rendering and copy features (code blocks and notes).
- Consistent black/pink visual identity and typography.

### Major Weaknesses
- Custom regex-based Markdown parser is limited and will require ongoing maintenance for edge cases.
- Community data is purely local; no export/import, sync, or quota-specific recovery beyond basic try/catch.
- Test coverage is narrow (primarily Markdown links and generated route HTML).
- `incrementSinCount` is exported but appears unused in the current UI.

### Confirmed Functional Problems
None that constitute immediate breakage from static review. The Markdown link rendering bug noted in recent history has been fixed (commit dd21f75).

### Maintainability Concerns
Medium. The custom Markdown implementation and localStorage helpers are self-contained but will become harder to extend as content features grow. No major duplication observed.

---

## 2. Functional Reliability

**Status: Confirmed (static)**

| Area | Status | Evidence |
|------|--------|----------|
| Landing & navigation | Present | `src/pages/Home.tsx`, `src/components/Header.tsx`, `src/components/Footer.tsx` |
| Chronicle & Lost Pages | Official chapters hardcoded and rendered with details/summary | `src/lib/storage.ts` (OFFICIAL_CHAPTERS), `src/pages/Hub.tsx` |
| Community Archives | Filterable by kind, local only | `src/pages/Hub.tsx`, `src/pages/Write.tsx` |
| Story/Note creation | Form + live preview + save | `src/pages/Write.tsx` |
| Markdown rendering & preview | Custom renderer with live preview | `src/components/MarkdownContent.tsx` |
| Edit & delete | In-place on Hub with confirmation | `src/pages/Hub.tsx` |
| Filtering & counts | Present with counts | `src/pages/Hub.tsx` (archiveFilter) |
| Code block copy | Clipboard + status | `MarkdownContent.tsx` CodeBlock |
| Note one-click copy | Present | `Hub.tsx` handleCopyNote |
| localStorage persistence | Implemented with try/catch | `src/lib/storage.ts` |
| Empty states & errors | Present | Hub empty states, Write status messages, ErrorBoundary |
| Responsive | Tailwind breakpoints used throughout | Multiple components |

**Potential:** Full responsive and keyboard behavior was not runtime-tested.

---

## 3. Markdown Security

**Severity: Low (well-handled for current scope)**  
**Status: Confirmed**

- No `dangerouslySetInnerHTML` or raw HTML passthrough observed.
- Content is rendered exclusively through React elements.
- Links are validated via `safeHref` (`src/components/MarkdownContent.tsx` ~lines 38–45): only `http:`, `https:`, and `mailto:` are allowed; others render as plain text.
- Code blocks render as text content inside `<pre><code>`.
- Recent tests confirm link tokenization and unsafe scheme rejection (`tests/markdown.test.mjs`).
- Clipboard operations include try/catch and user-facing error messages.

**Potential risks:**
- Regex parser may mishandle deeply nested or malformed Markdown (e.g., unbalanced fences, complex tables). Not XSS, but rendering degradation possible.
- No length limits on user Markdown; extremely large content could impact performance.

**Recommended action:** Continue avoiding raw HTML. Consider adding more Markdown edge-case tests. Monitor for parser limitations as features grow.

---

## 4. Storage and Data Integrity

**Status: Confirmed**

- **Official Chronicle:** Hardcoded in `OFFICIAL_CHAPTERS` array (`src/lib/storage.ts`). Shared with all visitors. Canon.
- **Community Archives:** Stored only in the visitor’s browser under `localStorage` key `kage-chapters`. Non-canon. Not synchronized or shared.
- **Sin count:** Stored under `kage-sin-count` (defaults to 147). Local.
- Entries without explicit `kind` are treated as `'story'` (filter logic in Hub).
- Save/update/delete include try/catch; failures surface as user messages.
- No explicit localStorage quota handling beyond the try/catch in get/save functions.
- No export/import functionality present.
- `incrementSinCount` is defined but not called from any UI component in the inspected code.

**User impact of data loss:** Clearing browser storage, using private mode, or switching devices loses community entries. This is intentional and clearly messaged in the UI.

**Recommended action:** Document the local-only nature (already done in UI and README). Optional future: simple JSON export/import for user convenience.

---

## 5. SEO and Public Website Quality

**Status: Confirmed — Strong for a personal site**

- Page metadata driven by `src/seo-pages.json` and applied both client-side (`App.tsx` RouteMetadata) and at build time (`scripts/generate-route-pages.mjs`).
- Open Graph, Twitter cards, canonical URLs, robots meta, and JSON-LD structured data are generated.
- `/write` is correctly `noindex`.
- `public/robots.txt` allows all and points to sitemap.
- `public/sitemap.xml` covers public routes (excludes `/write`).
- Custom 404 page (`src/pages/NotFound.tsx`).
- Semantic structure used (headings, landmarks, aria labels).
- Images: banner.jpg, profile.jpg, merch webp present; no further optimization pipeline.

**Potential:** Social preview images are the same banner across pages (acceptable for brand consistency).

---

## 6. Security and Privacy

**Status: Confirmed — Low risk**

- External links use `rel="noopener noreferrer"` and `target="_blank"` where appropriate (Header, Footer).
- User-generated content never leaves the browser.
- Contact email (`tsumikageno@gmail.com`) is intentionally public for inquiries/orders.
- No secrets, API keys, or sensitive configuration exposed in the repository.
- Dependencies are standard and current for the stack (React 19, Vite 6, etc.).
- Third-party: Google Fonts (Cormorant Garamond, Manrope), Lucide icons.

**Informational:** Clipboard access requires user gesture and permission; failures are handled.

---

## 7. Performance and Architecture

**Status: Confirmed**

- Clean component organization: pages, components, lib.
- Client-side routing with React Router.
- No heavy state management; local React state + localStorage.
- Markdown rendering is synchronous and fine for typical story lengths.
- Dependency footprint is modest.
- Build produces static HTML per route for crawlers while remaining a SPA.
- Asset sizes: banner.jpg (~140 KB), profile.jpg (~75 KB), merch webp (~94 KB) — reasonable.

**Recommendations:** Focused only. Avoid rewrites. Monitor Markdown render cost if very long user content becomes common.

---

## 8. Accessibility and UX

**Status: Confirmed (static review)**

- Keyboard-accessible navigation and buttons.
- Focus visibility present (`focus-visible:outline-pink` on interactive elements).
- Semantic HTML, aria-labels on icon buttons and navigation.
- Screen reader considerations (aria-hidden on decorative icons, status roles on messages).
- Contrast: dark background with pink/white text appears intentional and brand-aligned.
- Forms have labels and validation feedback.
- Mobile menu and responsive layouts implemented.
- Copy buttons have accessible labels.

**Potential:** Full screen-reader and contrast audit was not runtime-tested. Preserve the black/pink identity in any future changes.

---

## 9. Automated Testing and CI

**Status: Confirmed**

- CI (`.github/workflows/ci.yml`): checkout, Node 20, `npm ci`, lint, `npm test` (which builds + runs node tests).
- Tests present:
  - `tests/markdown.test.mjs`: link tokenization, safe rendering, unsafe scheme rejection.
  - `tests/route-output.test.mjs`: verifies generated HTML metadata, canonicals, and JSON-LD for every seo-pages route.
- ESLint configured (`eslint.config.js`).
- No unit tests for storage helpers, clipboard edge cases, or full Markdown features (tables, lists, etc.).
- No browser-based or visual regression tests.

**Gaps:** localStorage behavior, full Markdown coverage, clipboard permission failures, edit/delete flows.

---

## 10. Prioritized Roadmap

### Phase 1: Security and Data Integrity (Low urgency)
- **Scope:** Add optional JSON export/import for community entries; document quota behavior.
- **Benefit:** Reduces risk of accidental data loss for users.
- **Risk:** Low.
- **Validation:** Manual test of export/import round-trip; ensure official chapters remain untouched.

### Phase 2: Markdown and Authoring Reliability
- **Scope:** Expand Markdown tests (tables, nested lists, code fences, edge cases). Consider modest parser hardening if issues appear.
- **Benefit:** Higher confidence in rendering.
- **Risk:** Low.
- **Validation:** Additional node tests.

### Phase 3: Testing Improvements
- **Scope:** Add storage helper tests (mock localStorage); expand route tests if new pages added.
- **Benefit:** Catch regressions earlier.
- **Risk:** Low.
- **Validation:** CI remains green.

### Phase 4: Accessibility Polish
- **Scope:** Manual keyboard and screen-reader pass; ensure focus management on mobile menu and edit forms.
- **Benefit:** Better inclusivity without changing brand.
- **Risk:** Low.
- **Validation:** Manual review.

### Phase 5: Performance and Maintainability
- **Scope:** Monitor bundle size; keep custom Markdown unless complexity grows significantly.
- **Benefit:** Sustained simplicity.
- **Risk:** Avoid unnecessary rewrites.
- **Validation:** Build size review.

### Phase 6: SEO and Content Experience
- **Scope:** Add more official chapters as desired; keep Community Archives clearly labeled non-canon.
- **Benefit:** Richer canon without mixing content types.
- **Risk:** None if separation is preserved.
- **Validation:** Visual and content review.

---

## Findings Summary

| Severity | Status | Finding | File(s) | Recommendation |
|----------|--------|---------|---------|----------------|
| Low | Confirmed | Custom Markdown parser has limited edge-case coverage | `src/components/MarkdownContent.tsx` | Expand tests; monitor |
| Low | Confirmed | Community data is local-only (by design) | `src/lib/storage.ts`, Hub/Write | Keep messaging clear; optional export later |
| Informational | Confirmed | `incrementSinCount` unused in UI | `src/lib/storage.ts` | Leave or wire if desired |
| Informational | Confirmed | Test coverage is focused rather than comprehensive | `tests/` | Add storage and Markdown cases as needed |
| Informational | Confirmed | Strong SEO and brand consistency | Multiple | Preserve |

No Critical or High severity issues identified in static review.

---

## Audit Limitations

- Static code inspection only. No local or deployed runtime testing was performed.
- Tests were not executed as part of this audit (CI configuration and test source were reviewed).
- Line numbers are approximate where cited; always verify against the current commit.
- Browser-specific behavior (localStorage quotas, clipboard permissions, contrast ratios) was not measured.
- No previous audit document existed to re-verify; this is the first recorded audit.

---

*Audit performed on main @ 23da1ef998067626ec2020f0740ada1942882159. Application code, tests, and configuration were not modified.*
