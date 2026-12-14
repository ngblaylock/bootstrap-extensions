# Development

TLDR; Run the **`🧰 DEV`** VS Code task to start all watchers and docs servers (and **`🛑 Stop Dev`** before switching branches).

---

## NPM Module

### Sass

Source Sass files are written directly in the `src/scss` directory. The only files that you should be writing are the `.scss` files. To generate the CSS run `npm run scss:build` or you can run `npm run scss:watch` to watch for changes.

### JavaScript & Types

This project is built in JavaScript, not TypeScript. Do this in the `src/js` directory. The `bootstrap-extensions.js` file should have all the extensions imported into it, so nothing should be directly written within that file. To bundle the JS files with Rollup run `npm run js:build` or `npm run js:watch`.

TypeScript is not fully ignored. Running `npm run types:js` (`tsc -p tsconfig.js.json`, also part of `npm run build`) emits `.d.ts` files from JSDoc annotations into `types/`, so you don't write them by hand.

### Svelte 5 & Vite Plugin

- **Svelte Components (`src/svelte/`)**: Keep single-file components lean as a single `src/svelte/<Name>.svelte` file with a single `<script lang="ts">` block (put shared exported types in `src/svelte/types.ts`); only use a subfolder with `index.ts` when a component needs sibling files (such as stores or subcomponents). Re-export components and types in `src/svelte/index.ts`.
  - Run `npm run svelte:build` or `npm run svelte:watch` (`@sveltejs/package` + `vite.config.ts` + `tsconfig.svelte.json`) to emit JS and `.d.ts` files into `dist/svelte/`.
  - **SvelteKit 2/3 & Vite cross-compatibility**: Never import `$app/env` or `$app/environment` inside `src/svelte/`; use `import.meta.env.DEV` with explicit override props instead.
- **Vite Plugin (`src/vite/`)**: Compiles via `npm run vite:build` (`tsc -p tsconfig.vite.json`) into `dist/vite/`.
- **Type Checking**: Run `npm run check` (`svelte-check --tsconfig ./tsconfig.svelte.json` + `tsc --noEmit` across `tsconfig.vite.json` and `tsconfig.js.json` + `npm run svelte-site:check`). All Svelte, `@winkintel/bootstrap-svelte`, `@iconify/svelte`, `shiki`, `@tiptap/*`, `sortablejs`, and `vite` peer dependencies are optional so non-Svelte consumers are unaffected.

---

## Documentation Sites (`user-documentation/`)

Documentation lives in `user-documentation/`:

- `user-documentation/11ty-site/` (Eleventy v3 -> `user-documentation/11ty-site/.11ty/`)
- `user-documentation/svelte-site/` (SvelteKit 3 -> `user-documentation/11ty-site/.11ty/svelte/`)

Use the **`🧰 DEV`** VS Code task to run all watchers and local docs servers together, and **`🛑 Stop Dev`** before switching branches.

When adding or updating extensions, remember to also keep `llms.txt` in sync with the documentation.

---

## Testing

Run `npm test` to execute the zero-dependency `node --test` suite in `test/`, which verifies package `"exports"` resolution, compiled CSS integrity, `theme-switcher` runtime behavior, Svelte `$app/env` invariants, and Vite auto-import / default props / generated `.d.ts` TypeScript validation.