---
title: Side Nav
---

Responsive sidebar layout pairing a mobile toolbar + Bootstrap Offcanvas drawer with a sticky, independently scrolling desktop sidebar (`lg+`). Works standalone, below a sticky `.navbar`, or nested inside `.app-nav-main`.

## Getting Started

### Sass

```scss
@import "node_modules/@ngblaylock/bootstrap-extensions/src/scss/_side-nav.scss";

/*

Default Sass Variables:

$bse-prefix: "bse-" !default;
$side-nav-bg: var(--#{$bse-prefix}base-2, var(--#{$prefix}tertiary-bg)) !default;
$side-nav-width: $offcanvas-horizontal-width !default;

*/
```

### CDN

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@ngblaylock/bootstrap-extensions@{{pkg.version}}/dist/css/side-nav.min.css"
/>
```

## Usage

{% include "examples/side-nav.njk" %}

```html
{% include "examples/side-nav.njk" %}
```

### Breakpoint Classes

By default, `.side-nav-container` expands into a sticky sidebar at `lg` (`992px`). Add `.side-nav-expand-{sm|md|lg|xl|xxl}` alongside matching `.offcanvas-{bp}` and `.d-{bp}-none` classes to customize the collapse breakpoint.

### CSS Custom Properties

| Variable | Default | Description |
| --- | --- | --- |
| `--bse-side-nav-bg` | `var(--bse-base-2, var(--bs-tertiary-bg))` | Sidebar and offcanvas background color. |
| `--bse-side-nav-width` | `$offcanvas-horizontal-width` | Desktop sidebar width (`lg+`). |
| `--bse-navbar-offset` | `0px` | Additional top offset when paired with a sticky top `.navbar`. |
| `--bse-side-nav-top-offset` | `calc(var(--dev-toolbar-offset, 0px) + var(--bse-navbar-offset, 0px))` | Combined top offset for desktop sticky positioning. |
