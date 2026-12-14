---
layout: bootstrap-5
title: Bootstrap Extensions
eleventyExcludeFromCollections: true
---

This repository was created to implement modifications that apply to most, if not all, Bootstrap projects. It serves as a general-purpose tool, allowing users to pull in changes as needed. If the implementation doesn’t suit specific needs, the source code can be copied into individual projects and modified accordingly.

This project supports [Bootstrap 5](https://getbootstrap.com/).

<div class="alert alert-warning">
  <div class="d-flex align-items-center gap-2 fw-bold mb-1">
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2L1 21h22M12 6l7.53 13H4.47M11 10v4h2v-4m-2 6v2h2v-2"/></svg>
    <span>Warning: Before you start...</span>
  </div>
  <p class="mb-0">Expect breaking changes while in Beta (<code>v0.x.x</code>). I'm rapidly building this with AI and working out the kinks as I go, so pin an exact version when running <code>npm install</code> (for example with <code>--save-exact</code>).</p>
</div>

## Getting Started

### CDN

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@ngblaylock/bootstrap-extensions@{{pkg.version}}/dist/css/bootstrap-extensions.min.css"
/>
<script src="https://cdn.jsdelivr.net/npm/@ngblaylock/bootstrap-extensions@{{pkg.version}}/dist/js/bootstrap-extensions.min.js"></script>
```

> **Tip:** In production, pair pinned CDN URLs with Subresource Integrity (`integrity="..."` and `crossorigin="anonymous"`). jsDelivr provides SRI hashes for each file on its package page.

### NPM

```bash
npm install @ngblaylock/bootstrap-extensions@{{pkg.version}} --save-dev --save-exact
```

#### Sass

```scss
@import "node_modules/@ngblaylock/bootstrap-extensions/src/scss/bootstrap-extensions.scss";
```

#### CSS

```html
<link
  rel="stylesheet"
  href="node_modules/@ngblaylock/bootstrap-extensions/dist/css/bootstrap-extensions.min.css"
/>
```

#### JS

```js
// ESM
import { themeSwitcher } from "@ngblaylock/bootstrap-extensions";

// CJS
const { themeSwitcher } = require("@ngblaylock/bootstrap-extensions");
```

You can also pick and choose which extension you want to include, so you don't have to include everything. See the extension pages for details.