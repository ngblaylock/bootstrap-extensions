# Folder Structure

- .github: Workflows for building and deploying the docs site to GitHub Pages
- .vscode: VS Code Settings
- 11ty-site: Docs working files
- AGENTS.md: AI agent guidelines for developing this repo (excluded from npm)
- build-sass.js: Custom Sass compiler and watcher for `src/scss/` and `11ty-site/_scss/`
- dist: Built files for NPM
- docs: Built 11ty files, it is in .gitignore because the GitHub workflow manages the build for production
- documentation: Internal project overview, acceptance criteria, and dev/deploy notes
- llms.txt: Consumer-facing AI usage reference (published to NPM)
- node_modules: for node packages
- rollup.config.js: Rollup configuration for bundling JS extensions
- src: Development files for NPM
- types: Type definitions for NPM (auto created)