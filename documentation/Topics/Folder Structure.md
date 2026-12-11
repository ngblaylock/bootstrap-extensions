# Folder Structure

- .github: Workflows for PR CI and building/deploying the docs site to GitHub Pages
- .vscode: VS Code settings and tasks (`🧰 DEV`, `🛑 Stop Dev`, `🧪 Build & Test`, `🚀 Deploy`)
- user-documentation: Public documentation sites (`11ty-site/` with gitignored `.11ty/` output, and `svelte-site/` with gitignored `.svelte-kit/`)
- AGENTS.md: AI agent guidelines for developing this repo (excluded from npm)
- build-sass.js: Custom Sass compiler and watcher for `src/scss/` and `user-documentation/11ty-site/_scss/`
- deploy.sh: Interactive release & publish script
- dist: Built files for NPM (`dist/css/`, `dist/js/`, `dist/svelte/`, `dist/vite/`)
- documentation: Internal project overview, acceptance criteria, and dev/deploy notes
- llms.txt: Consumer-facing AI usage reference (published to npm)
- node_modules: for node packages
- rollup.config.js: Rollup configuration for bundling JS extensions
- src: Development files for NPM (`src/scss/`, `src/js/`, `src/svelte/`, `src/vite/`)
- test: Zero-dependency Node tests (`npm test`) verifying exports, CSS output, JS behavior, Svelte invariants, and the Vite plugin
- tsconfig*.json: Split TypeScript 6 configs (`tsconfig.json` workspace base, `tsconfig.js.json` -> `types/`, `tsconfig.svelte.json`, `tsconfig.vite.json` -> `dist/vite/`)
- types: Type definitions for `src/js/` (auto created)
- vite.config.ts: Vite + `@sveltejs/vite-plugin-svelte` config (`vitePreprocess`) used by `@sveltejs/package`
