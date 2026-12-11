# Deploy Steps

Use the **`🚀 Deploy`** VS Code task or run `./deploy.sh` from a clean `main` branch.

## Pre-Deploy Checklist

1. Update `version` in `package.json` (and `package-lock.json` / `user-documentation/svelte-site/package-lock.json`)
2. Make sure the copyright year in `LICENSE` is current
3. Verify `user-documentation/11ty-site/`, `user-documentation/svelte-site/`, and `llms.txt` reflect all changes
4. Run `npm run build`, `npm run check`, and `npm test` (and commit rebuilt `dist/` and `types/`)
5. Merge to `main` (GitHub Actions automatically builds and deploys `user-documentation/11ty-site/.11ty/` to GitHub Pages)
6. Run `./deploy.sh` (verifies clean `main`, auth, versions, build/tests, runs `npm pack --dry-run`, `npm publish --access public`, and creates the GitHub release)
