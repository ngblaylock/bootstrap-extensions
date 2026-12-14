# @ngblaylock/bootstrap-extensions

This repo contains commonly used SCSS, CSS, JavaScript, and optional Svelte 5 code to extend or modify **Bootstrap 5** in places where I personally run into gaps. Anybody is welcome to use this, though I primarily build and maintain it for my own projects.

For Svelte 5 projects, this package is designed to work seamlessly alongside [`@winkintel/bootstrap-svelte`](https://github.com/WinkIntel/bootstrap-svelte) — not replace it. It fills in the remaining gaps with extended wrappers, extra components, widened color variant types for custom and base themes, and a Vite auto-import plugin with app-wide default props. All Svelte and Vite dependencies are optional, so CSS/SCSS/JS-only projects are unaffected.

Visit https://ngblaylock.github.io/bootstrap-extensions/ (Vanilla) or https://ngblaylock.github.io/bootstrap-extensions/svelte/ (Svelte 5) for documentation.

> **AI Agents / LLMs:** See [`llms.txt`](llms.txt) (`node_modules/@ngblaylock/bootstrap-extensions/llms.txt`, `@ngblaylock/bootstrap-extensions/llms.txt`, or https://ngblaylock.github.io/bootstrap-extensions/llms.txt) for a concise API and usage reference.

While Bootstrap Extensions is in `v0.x.x`, I will do my best to not make breaking changes, but there is no guarantee. Make sure to install only specific versions to avoid breaking changes to your websites.

I will not be making extensions for Bootstrap 4 or earlier since I no longer use those versions. When Bootstrap 6 comes out and I feel like making extensions for it, I will create a major release (`v2.0.0`) to handle that.
