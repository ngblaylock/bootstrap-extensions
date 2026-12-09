# Deploy Steps

1. Update `version` in `package.json` (and `package-lock.json`)
2. Make sure the copyright year in `LICENSE` is correct
3. Verify `11ty-site/` docs and `llms.txt` reflect all changes
4. Run `npm run build`, `npm run check`, and `npm test`. `npm run build` will:
   1. Remove the `dist`, `docs`, `bootstrap-extensions`, and `.svelte-kit` directories for a fresh start
   2. Build Sass files for both NPM package and 11ty site
   3. Convert JS files using Rollup to `cjs`, `es`, and `umd`
   4. Create types from `src/js/` into `types/` (`tsconfig.js.json`)
   5. Package `src/svelte/` into `dist/svelte/` (`@sveltejs/package`) and compile `src/vite/` into `dist/vite/` (`tsconfig.vite.json`)
   6. Build the 11ty site in production mode into the `docs` directory. This is probably unnecessary since the hosted site is built using GitHub Actions.
5. Merge into `main` branch (do a PR if necessary). This will:
   1. Build the site and host on GitHub Pages using a GitHub workflow
6. Create a release in GitHub
7. Optionally run `npm pack --dry-run` to verify published package contents, then run `npm publish`. You may need to `npm login` before doing so.