---
title: App Nav
---

Responsive application navigation rail that pins to the bottom on mobile (`< lg`), becomes a sticky left icon rail on desktop (`lg+`), and optionally expands to show labels on `xl+` viewports.

## Getting Started

### Sass

```scss
@import "node_modules/@ngblaylock/bootstrap-extensions/src/scss/_app-nav.scss";

/*

Default Sass Variables:

$bse-prefix: "bse-" !default;
$app-nav-bg: var(--#{$prefix}primary) !default;
$app-nav-color: $white !default;
$app-nav-hover-bg: color-mix(in srgb, currentColor 8%, transparent) !default;
$app-nav-active-bg: color-mix(in srgb, currentColor 14%, transparent) !default;
$app-nav-expanded-width: 276px !default;

*/
```

### CDN

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@ngblaylock/bootstrap-extensions@{{pkg.version}}/dist/css/app-nav.min.css"
/>
<script src="https://cdn.jsdelivr.net/npm/@ngblaylock/bootstrap-extensions@{{pkg.version}}/dist/js/app-nav/app-nav.min.js"></script>
```

## Usage

{% include "examples/app-nav.njk" %}

```html
{% include "examples/app-nav.njk" %}
```

### Base Surface Variant (Light / Dark)

Add `.bg-base-2.text-body` (or any Bootstrap `.text-bg-*` / `.bg-*` surface class) to `.app-nav` for an adaptive surface that works in both light and dark modes.

{% include "examples/app-nav-light.njk" %}

```html
{% include "examples/app-nav-light.njk" %}
```

### CSS Custom Properties

| Variable | Default | Description |
| --- | --- | --- |
| `--bse-app-nav-bg` | `var(--bs-primary)` | Background color of `.app-nav`. |
| `--bse-app-nav-color` | `#fff` | Text and icon color of `.app-nav`. |
| `--bse-app-nav-expanded-width` | `276px` | Width when `.app-nav-container` has `.expanded` on `xl+`. |
| `--bse-navbar-offset` | `0px` | Additional top offset when paired with a sticky top `.navbar`. |
| `--bse-app-nav-top-offset` | `calc(var(--dev-toolbar-offset, 0px) + var(--bse-navbar-offset, 0px))` | Combined top offset for desktop sticky positioning. |
