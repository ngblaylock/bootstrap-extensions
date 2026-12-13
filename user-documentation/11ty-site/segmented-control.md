---
title: Segmented Control
---

Radio-backed segmented control group built on Bootstrap's `.btn-check` and `.btn` utilities.

## Getting Started

### Sass

```scss
@import "node_modules/@ngblaylock/bootstrap-extensions/src/scss/_segmented-control.scss";

/*

Default Sass Variables:

$bse-prefix: "bse-" !default;
$segmented-control-bg: var(--#{$bse-prefix}base-2, var(--#{$prefix}tertiary-bg)) !default;
$segmented-control-border-color: var(--#{$bse-prefix}base-4, var(--#{$prefix}border-color)) !default;
$segmented-control-color: var(--#{$bse-prefix}base-i1, var(--#{$prefix}body-color)) !default;
$segmented-control-hover-bg: var(--#{$bse-prefix}base-4, var(--#{$prefix}secondary-bg)) !default;
$segmented-control-active-bg: var(--#{$prefix}primary) !default;
$segmented-control-active-color: $white !default;

*/
```

### CDN

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@ngblaylock/bootstrap-extensions@{{pkg.version}}/dist/css/segmented-control.min.css"
/>
```

## Usage

{% include "examples/segmented-control.njk" %}

```html
{% include "examples/segmented-control.njk" %}
```

### Icon Pill Variant

Pair `.segmented-control.rounded-pill` with `.btn-icon` labels for compact icon-only controls.

{% include "examples/segmented-control-icon.njk" %}

```html
{% include "examples/segmented-control-icon.njk" %}
```

### CSS Custom Properties

| Variable | Default | Description |
| --- | --- | --- |
| `--bse-segmented-control-bg` | `var(--bse-base-2, var(--bs-tertiary-bg))` | Track background color. |
| `--bse-segmented-control-border-color` | `var(--bse-base-4, var(--bs-border-color))` | Outer border color. |
| `--bse-segmented-control-color` | `var(--bse-base-i1, var(--bs-body-color))` | Inactive segment text/icon color. |
| `--bse-segmented-control-hover-bg` | `var(--bse-base-4, var(--bs-secondary-bg))` | Hover background for inactive segments. |
| `--bse-segmented-control-active-bg` | `var(--bs-primary)` | Active segment background and border color. |
| `--bse-segmented-control-active-color` | `#fff` | Active segment text and icon color. |
