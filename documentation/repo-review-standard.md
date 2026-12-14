# Full Repository Review Standard

This document defines the repeatable standard for conducting full repository reviews of `@ngblaylock/bootstrap-extensions`. Every review produces a prioritized findings report (`P0`–`P3`) covering **`src/`**, **`test/`**, **`.github/`**, **`user-documentation/`** (`11ty-site` and `svelte-site`), **`llms.txt`**, and **`AGENTS.md`**.

---

## Severity Rubric

| Level | Meaning | Action Bar |
| --- | --- | --- |
| **P0** | Security vulnerability, data loss, broken package entry point, or build/CI failure | Must fix before release |
| **P1** | WCAG 2.2 AA blocker, SSR crash, broken two-mode CSS/theme parity, or misleading AI/consumer API contract | Should fix in current cycle |
| **P2** | Inconsistent prop/CSS naming, missing test coverage on critical paths, docs/AI drift, or moderate DX friction | Plan and schedule |
| **P3** | Minor polish, code-style cleanup, or low-impact documentation improvements | Fix opportunistically |

---

## Pillar 1: Security

1. **HTML / XSS Trust Boundary**
   - Sanitization is the **consumer's responsibility** for user-supplied HTML, and must be **explicitly documented and recommended** wherever HTML strings are accepted or rendered (e.g., `SafeHtml`, `RichTextInput`, `DataTable`, `Toaster`).
   - Verify no component or JS utility introduces unexpected `innerHTML` / `{@html ...}` / `document.write` sinks without clear prop/API signaling and documentation warnings.
2. **Client-Side JS & Storage (`src/js/`, inline theme scripts)**
   - Audit `localStorage` / `sessionStorage` access for try/catch resilience (private browsing / blocked storage) and safe value validation.
   - Verify Content Security Policy (CSP) compatibility (no `eval`, `new Function`, or unnecessary inline script assumptions).
3. **Vite Plugin & Build Tooling (`src/vite/`)**
   - Audit file scanning, path resolution, and `.d.ts` output paths for path traversal or escaping the project root.
   - Audit regexes used during `.svelte` / `.ts` scanning and transformation for catastrophic backtracking (ReDoS).
   - Verify generated code/types cannot inject arbitrary code into user projects.
4. **Supply Chain & CI/CD**
   - Run `npm audit` against `package-lock.json` and review high/critical advisories.
   - Check `.github/workflows/ci.yml` and `.github/workflows/deploy.yml` for least-privilege `permissions`, pinned action versions, and safe secret/artifact handling.
   - Verify CDN examples in docs use pinned versions and document Subresource Integrity (SRI) best practices where appropriate.

---

## Pillar 2: Accessibility (WCAG 2.2 AA)

1. **Keyboard-Only Operability**
   - Every interactive component (`DataTable`, `SortableCards`, `RichTextInput`, `SegmentedControl`, `Select`, `AppNav`, `SideNav`, `ThemeSwitch`, `Button`, `Toaster`) must be operable via keyboard alone (Tab/Shift+Tab, Enter/Space, Arrow keys, Escape where applicable) with visible focus indicators (`:focus-visible`).
2. **Screen Reader Semantics & Announcements**
   - Proper native elements or ARIA roles/states/properties (`aria-expanded`, `aria-pressed`, `aria-sort`, `aria-live`, `role="status"` / `role="alert"`, accessible names via `aria-label` / `aria-labelledby` / `<label>`).
   - Dynamic state changes (e.g., toast notifications, card reordering, table sorting, theme toggling, nav collapse) must be announced or exposed via accessible state.
3. **Color Contrast & Visual Accessibility**
   - Verify text, icons, borders, and focus rings meet WCAG 2.2 AA contrast ratios in **both light and dark modes** (paying special attention to `_btn-contrast.scss`, `_base-theme.scss`, and Bootstrap 5.3 dark palette overrides).
4. **Motion & Target Size**
   - Respect `prefers-reduced-motion` for animations/transitions/loading spinners.
   - Check interactive target sizing and spacing against WCAG 2.2 AA guidelines.
5. **Documentation Sites as Reference Implementations**
   - Verify `11ty-site` and `svelte-site` layouts (landmarks, skip links, heading hierarchy, sidebar/nav focus) and copy-pasteable code examples model accessible markup.

---

## Pillar 3: Usability & Developer Experience (DX)

1. **SSR Safety**
   - All Svelte 5 components and JS modules must be safe under SSR (no unguarded `window`, `document`, `navigator`, `localStorage`, or `matchMedia` at module top-level or during initial server render).
   - Never import `$app/env` or `$app/environment` in `src/svelte/`.
2. **Two-Mode CSS Parity**
   - Every SCSS partial in `src/scss/` must work cleanly in both:
     - **Default Bootstrap + `bootstrap-extensions` CSS**
     - **Custom Sass** (imported after Bootstrap's `functions`, `variables`, `variables-dark`, `maps`, `mixins`, `utilities`)
   - No hardcoded light/dark colors or spacer assumptions that break custom themes or dark mode.
3. **API & Packaging Consistency**
   - Svelte props follow `@winkintel/bootstrap-svelte` conventions (`is*`/`has*` booleans, `colorVariant` vs `colorScheme`, `*Breakpoint`, `elementRef = $bindable(null)`).
   - CSS custom properties use `--#{$bse-prefix}*`.
   - Every extension is consumable both via the full bundle and individually (subpath `exports` in `package.json`, `build-sass.js`, `rollup.config.js`).
   - Optional peer dependencies (`svelte`, `vite`, `@iconify/svelte`, etc.) fail gracefully or are cleanly isolated.

---

## Pillar 4: AI Consumption

1. **`llms.txt` Completeness & Accuracy**
   - Every SCSS partial, JS export, Svelte 5 component/prop/snippet, and Vite plugin option matches `src/` and `package.json`.
   - Copy-pasteable examples use current APIs and state critical caveats (Bootstrap `^5.3.3`, consumer XSS sanitization, optional peers).
2. **Type & JSDoc Fidelity**
   - Generated `.d.ts` files in `types/` (from JSDoc in `src/js/`), `dist/svelte/` (from `src/svelte/`), and `dist/vite/` accurately reflect runtime behavior without `any` leaks or missing props.
   - `src/vite/` auto-import `.d.ts` generation (`auto-imports.d.ts`) stays aligned with component exports and Bootstrap type widening.
3. **`AGENTS.md` & Documentation Clarity**
   - `AGENTS.md` accurately reflects actual scripts, files, architecture, and conventions.
   - Docs sites clearly distinguish Vanilla Bootstrap 5 usage from Svelte 5 usage.

---

## Pillar 5: System Design, Testing & Repo Hygiene

1. **Single Source of Truth & Drift**
   - Verify `dist/` and `types/` match `src/` (no stale build artifacts).
   - Audit duplicate registries for drift:
     - `src/scss/bootstrap-extensions.scss` ↔ `build-sass.js` (`filesToConvert`)
     - `src/js/bootstrap-extensions.js` ↔ `rollup.config.js` ↔ `package.json` `"exports"`
     - `user-documentation/11ty-site/` pages ↔ `user-documentation/svelte-site/src/routes/+layout.svelte` (`NAV_ITEMS`)
2. **Build, Type-Check & Test Coverage**
   - `npm run build`, `npm run check`, and `npm test` must pass with 0 errors/warnings.
   - Identify coverage gaps beyond `test/package.test.js` and `test/vite-plugin.test.js` (e.g., Svelte component SSR/runtime tests, JS DOM edge cases, automated a11y checks).
3. **Code Quality & Hygiene**
   - Check for duplicated logic, dead code, unused Sass variables/mixins, unused exports, and stale internal docs in `documentation/`.

---

## Standard Review Execution Checklist

1. Run `npm run check`, `npm test`, `npm audit`, and inspect `git status` / build artifact freshness.
2. Audit `src/scss/`, `src/js/`, `src/svelte/`, and `src/vite/` against Pillars 1–5.
3. Audit `user-documentation/11ty-site/`, `user-documentation/svelte-site/`, `llms.txt`, `AGENTS.md`, `documentation/`, and `.github/workflows/`.
4. Produce the prioritized findings report (`P0`–`P3`) with exact file paths, line references, impact, and concrete remediation steps.
