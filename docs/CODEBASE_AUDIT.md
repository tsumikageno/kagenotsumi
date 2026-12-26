# Kage no Tsumi — Codebase Audit

**Audit date:** 26 December 2026  
**Repository:** tsumikageno/kagenotsumi  
**Audited branch:** main  
**Audited commit:** 5e02494cc050ee0138bb9f572e950a7011615e0f  
**Website:** https://kagenotsumi.vercel.app  
**Audit method:** Static inspection of source, configuration, tests, workflows, documentation, and assets. No application code was modified. No runtime browser testing or test suite execution was performed as part of this audit.

This audit re-verifies and supersedes the previous audit (19 December 2026, commit 8c011f473a848bc81d50881b05dcbc8abe48ec28). Findings remain consistent; the only intervening commit updated the audit document itself. Outdated statements have been replaced with current verified information.

---

## 1. Executive Summary and Project Health

### Overall Health
The project is in good health for its intended purpose as a personal creative brand hub, story site, and collection of local browser utilities. It is a fully client-side Vite + React 19 + TypeScript application with Tailwind CSS. Core functionality is present and structurally sound: brand landing, About, IGN Generator, NOOK Library Converter, Structured Prompt Builder, official Chronicle (Story Hub), Community Archives with local Markdown authoring, Merch concept page, SEO, custom 404, and ErrorBoundary.

### Stability and Suitability
Suitable for a personal site. The architecture is simple, maintainable at current scale, and free of unnecessary backend complexity. Community content is correctly isolated as non-canon and browser-local. Tool pages (library converter, structured prompt builder) remain fully client-side.

### Major Strengths
- Clear separation of official Chronicle (hardcoded, canon) vs Community Archives (localStorage, non-canon).
- Custom Markdown renderer that avoids raw HTML injection and sanitizes link protocols.
- Community archive JSON export/import with merge semantics, ID collision protection, and tests.
- Strong SEO foundation for configured routes: pre-generated static HTML, Open Graph, Twitter cards, JSON-LD, robots.txt, sitemap.xml, canonicals, and a custom 404.
- ErrorBoundary with development vs production messaging.
- CI workflow that runs lint, build, and route/metadata tests.
- Copy features for code blocks, notes, prompts, and converter output, with error handling.
- Consistent black/pink visual identity and typography (Cormorant Garamond + Manrope). Accent color `#FFEAF2` is used on primary CTAs.
- Local-only processing clearly messaged for archives, prompt drafts, and library conversion.
- Tagline "NO CAP. JUST CARRY." is consistently applied.

### Major Weaknesses
- Custom regex-based Markdown parser is limited and will require ongoing maintenance for edge cases.
- Community data remains purely local (by design); no cross-device sync.
- `public/sitemap.xml` is incomplete relative to current public routes.
- Footer navigation omits some header tools (Library Converter, Prompt Builder).
- Test coverage is focused rather than comprehensive (no full UI or browser interaction coverage).

### Confirmed Functional Problems
None that constitute immediate breakage from static review. The Markdown link rendering improvements and storage export/import are present and covered by tests.

### Maintainability Concerns
Medium. The custom Markdown implementation and localStorage helpers are self-contained. Tool pages are self-contained. No major harmful duplication observed. The site has grown beyond pure story content into practical utilities while remaining a single SPA.

---

## 2. Functional Reliability

**Status: Confirmed (static)**

| Area | Status | Evidence |
|------|--------|----------|
| Landing & navigation | Present | `src/pages/Home.tsx`, `src/components/Header.tsx`, `src/components/Footer.tsx` |
| Official Chronicle | Hardcoded chapters rendered with details/summary | `src/lib/storage.ts` (OFFICIAL_CHAPTERS), `src/pages/Hub.tsx` |
| Community Archives | Filterable by kind, local only, with export/import | `src/pages/Hub.tsx`, `src/pages/Write.tsx`, `src/lib/storage.ts` |
| Story/Note creation | Form + live preview + save | `src/pages/Write.tsx` |
| Markdown rendering & preview | Custom renderer with live preview | `src/components/MarkdownContent.tsx` |
| Edit & delete | In-place on Hub with confirmation | `src/pages/Hub.tsx` |
| Filtering & counts | Present with counts | `src/pages/Hub.tsx` (archiveFilter) |
| Code block copy | Clipboard + status | `MarkdownContent.tsx` CodeBlock |
| Note one-click copy | Present | `Hub.tsx` handleCopyNote |
| localStorage persistence | Implemented with try/catch | `src/lib/storage.ts` |
| Empty states & errors | Present | Hub empty states, Write status messages, ErrorBoundary |
| Utilities | IGN Generator, NOOK Library Converter (JSON ↔ M3U), Structured Prompt Builder | Corresponding page files |
| Responsive | Tailwind breakpoints used throughout | Multiple components |

**Note on Lost Pages:** No "Lost Pages" feature, route, or content exists in the current codebase. Official content is the Chronicle (three hardcoded chapters in `OFFICIAL_CHAPTERS`). Community Archives are explicitly non-canon and browser-local.

**Potential:** Full responsive, keyboard, and clipboard permission behavior was not runtime-tested.

---

## 3. Markdown Security

**Severity: Low (well-handled for current scope)**  
**Status: Confirmed**

- No `dangerouslySetInnerHTML` or raw HTML passthrough observed.
- Content is rendered exclusively through React elements (`src/components/MarkdownContent.tsx`).
- Links are validated via `safeHref`: only `http:`, `https:`, and `mailto:` are allowed; others render as plain text.
- Code blocks render as text content inside `<pre><code>`.
- Tests confirm link tokenization, safe rendering, unsafe scheme rejection, table rendering, and unclosed fence handling (`tests/markdown.test.mjs`).
- Clipboard operations include try/catch and user-facing error messages.

**Potential risks:**
- Regex parser may mishandle deeply nested or malformed Markdown (e.g., complex nesting, unusual table syntax). Not XSS, but rendering degradation possible.
- No length limits on user Markdown; extremely large content could impact performance.

**Recommended action:** Continue avoiding raw HTML. Expand edge-case tests as needed. Monitor for parser limitations as features grow.

---

## 4. Storage and Data Integrity

**Status: Confirmed**

- **Official Chronicle:** Hardcoded in `OFFICIAL_CHAPTERS` array (`src/lib/storage.ts`). Shared with all visitors. Canon. Never written to localStorage by community operations.
- **Community Archives:** Stored only in the visitor’s browser under `localStorage` key `kage-chapters`. Non-canon. Not synchronized or shared across visitors or devices.
- **Sin count:** Stored under `kage-sin-count` (defaults to 147). Local. `incrementSinCount` is exported but not called from any UI component in the inspected code.
- **Prompt builder drafts:** Stored under `kage-structured-prompt-builder-draft-v1`. Local only.
- Entries without explicit `kind` are treated as `'story'` (filter logic in Hub).
- Save/update/delete include try/catch; failures surface as user messages.
- JSON export/import exists (`exportCommunityArchive` / `importCommunityArchive`). Import merges, skips existing and official IDs, forces `isOfficial: false` on imported pages, and validates structure. Covered by `tests/storage.test.mjs`.
- No explicit localStorage quota handling beyond try/catch. README and UI note quota risks and recommend regular export.
- `getChapters` is more permissive than the import/read path (it does not run full `isChapter` validation before returning user chapters).

**User impact of data loss:** Clearing browser storage, using private mode, or switching devices loses community entries and drafts. This is intentional and clearly messaged. Export provides a mitigation.

**Recommended action:** Keep local-only messaging clear. Optional: align `getChapters` validation with the stricter path used by export/import.

---

## 5. SEO and Public Website Quality

**Status: Confirmed — Strong for configured routes; sitemap incomplete**

- Page metadata driven by `src/seo-pages.json` and applied both client-side (`App.tsx` RouteMetadata) and at build time (`scripts/generate-route-pages.mjs`).
- Open Graph, Twitter cards, canonical URLs, robots meta, and JSON-LD structured data are generated for configured routes.
- `/write` is correctly `noindex`.
- `public/robots.txt` allows all and points to sitemap.
- `public/sitemap.xml` currently lists only `/`, `/about`, `/ign`, `/hub`, `/merch`. It omits `/nook-library-converter` and `/prompt-builder` (both public, indexed in seo-pages.json and Header).
- Custom 404 page (`src/pages/NotFound.tsx`).
- Semantic structure used (headings, landmarks, aria labels).
- Images: banner.jpg (~140 KB), profile.jpg (~75 KB), merch webp (~94 KB); no further optimization pipeline.
- Social preview images use the same banner across pages (acceptable for brand consistency).
- `vercel.json` provides SPA fallback rewrite.
- Base `index.html` includes comprehensive metadata and JSON-LD for the home page.

**Recommended action:** Update `public/sitemap.xml` to include the two tool routes (or generate it from seo-pages.json).

---

## 6. Security and Privacy

**Status: Confirmed — Low risk**

- External links use `rel="noopener noreferrer"` and `target="_blank"` where appropriate (Header, Footer).
- User-generated content (community pages, prompt drafts, converter input) never leaves the browser.
- Contact email (`tsumikageno@gmail.com`) is intentionally public for inquiries/orders.
- No secrets, API keys, or sensitive configuration exposed in the repository.
- Dependencies are standard for the stack (React 19, Vite 6, React Router 7, Tailwind 3, Lucide).
- Third-party: Google Fonts (Cormorant Garamond, Manrope).
- Library converter and prompt builder process data client-side only.

**Informational:** Clipboard access requires user gesture and permission; failures are handled with user-facing messages.

---

## 7. Performance and Architecture

**Status: Confirmed**

- Clean component organization: pages, components, lib.
- Client-side routing with React Router.
- No heavy state management; local React state + localStorage.
- Markdown rendering is synchronous and fine for typical story lengths.
- Dependency footprint is modest.
- Build produces static HTML per route for crawlers while remaining a SPA.
- Asset sizes are reasonable for a personal site.
- Tool pages (converter, prompt builder) are self-contained with local processing.

**Recommendations:** Focused only. Avoid rewrites. Monitor Markdown render cost if very long user content becomes common. Keep the single-SPA model unless a clear need for separation appears.

---

## 8. Accessibility and UX

**Status: Confirmed (static review)**

- Keyboard-accessible navigation and buttons.
- Focus visibility present (`focus-visible:outline-pink` on interactive elements).
- Semantic HTML, aria-labels on icon buttons, navigation, and file inputs.
- Screen reader considerations (aria-hidden on decorative icons, status roles on messages).
- Contrast: dark background with pink/white text appears intentional and brand-aligned.
- Forms have labels and validation feedback.
- Mobile menu and responsive layouts implemented.
- Copy buttons have accessible labels.
- Brand identity (black/pink, `#FFEAF2` accents, Cormorant Garamond / Manrope) is consistent.

**Potential:** Full screen-reader and contrast audit was not runtime-tested. Preserve the black/pink identity in any future changes.

---

## 9. Automated Testing and CI

**Status: Confirmed**

- CI (`.github/workflows/ci.yml`): checkout, Node 20, `npm ci`, lint, `npm test` (which builds + runs node tests).
- Tests present:
  - `tests/markdown.test.mjs`: link tokenization, safe rendering, unsafe scheme rejection, tables, unclosed fences.
  - `tests/storage.test.mjs`: export/import round-trip, merge/skip behavior, invalid backup rejection.
  - `tests/route-output.test.mjs`: verifies generated HTML metadata, canonicals, and JSON-LD for every seo-pages route.
- ESLint configured (`eslint.config.js`).
- No browser-based or visual regression tests.
- No dedicated tests for clipboard failure paths, full Markdown feature matrix, or UI edit/delete flows.

**Gaps:** Additional Markdown edge cases, clipboard permission failures, edit/delete flows, and UI-level tests for the tool pages.

---

## 10. Prioritized Roadmap

### Phase 1: SEO Completeness (Low effort)
- **Scope:** Add `/nook-library-converter` and `/prompt-builder` to `public/sitemap.xml` (or generate sitemap from `seo-pages.json`). Optionally align Footer links with Header.
- **Benefit:** Better crawl coverage for public tool pages.
- **Risk:** Low.
- **Validation:** Inspect generated sitemap; confirm route tests still pass.

### Phase 2: Storage Hardening (Optional)
- **Scope:** Make `getChapters` use the same validation as the import path; keep export/import behavior unchanged.
- **Benefit:** More consistent handling of corrupted localStorage.
- **Risk:** Low (ensure existing valid entries still load).
- **Validation:** Storage tests + manual load of existing data.

### Phase 3: Markdown Reliability
- **Scope:** Expand Markdown tests (nested lists, mixed blocks, more edge cases). Consider modest parser hardening only if real issues appear.
- **Benefit:** Higher confidence in rendering.
- **Risk:** Low.
- **Validation:** Additional node tests.

### Phase 4: Testing Improvements
- **Scope:** Add more storage edge cases if desired; keep CI green.
- **Benefit:** Catch regressions earlier.
- **Risk:** Low.
- **Validation:** CI remains green.

### Phase 5: Accessibility Polish
- **Scope:** Manual keyboard and screen-reader pass; ensure focus management on mobile menu and edit forms.
- **Benefit:** Better inclusivity without changing brand.
- **Risk:** Low.
- **Validation:** Manual review.

### Phase 6: Content and Brand
- **Scope:** Continue treating Community Archives as non-canon. Add official chapters only as hardcoded Chronicle entries if desired. Preserve black/pink identity and "NO CAP. JUST CARRY."
- **Benefit:** Clearer canon boundary.
- **Risk:** None if separation is preserved.
- **Validation:** Visual and content review.

---

## Findings Summary

| Severity | Status | Finding | File(s) | Recommendation |
|----------|--------|---------|---------|----------------|
| Medium | Confirmed | Sitemap omits public tool routes (`/nook-library-converter`, `/prompt-builder`) | `public/sitemap.xml` | Add missing URLs |
| Low | Confirmed | Custom Markdown parser has limited edge-case coverage | `src/components/MarkdownContent.tsx` | Expand tests; monitor |
| Low | Confirmed | `getChapters` is less strict than import validation | `src/lib/storage.ts` | Optional alignment |
| Low | Confirmed | Footer navigation incomplete vs Header | `src/components/Footer.tsx` | Optional alignment |
| Informational | Confirmed | Community data is local-only (by design); export/import exists | `src/lib/storage.ts`, Hub/Write, README | Keep messaging clear |
| Informational | Confirmed | `incrementSinCount` unused in UI | `src/lib/storage.ts` | Leave or wire if desired |
| Informational | Confirmed | No "Lost Pages" feature exists | — | Do not invent; Chronicle is official |
| Informational | Confirmed | Test coverage is focused rather than comprehensive | `tests/` | Add cases as needed |
| Informational | Confirmed | Strong SEO and brand consistency for configured routes | Multiple | Preserve |

No Critical or High severity issues identified in static review.

---

## Audit Limitations

- Static code inspection only. No local or deployed runtime testing was performed.
- Tests were not executed as part of this audit (CI configuration and test source were reviewed).
- Line numbers are approximate where cited; always verify against the current commit.
- Browser-specific behavior (localStorage quotas, clipboard permissions, contrast ratios) was not measured.
- Previous audit (19 December 2026) was re-verified; findings remain consistent with the current commit.

---

*Audit performed on main @ 5e02494cc050ee0138bb9f572e950a7011615e0f. Application code, tests, and configuration were not modified.*
