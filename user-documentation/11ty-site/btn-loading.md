---
title: Loading Button
---

Add a centered loading spinner overlay to any Bootstrap `.btn` using `data-bse-loading` while keeping the button's original width and height intact (zero layout shift).

## Getting Started

### Sass

```scss
@import "node_modules/@ngblaylock/bootstrap-extensions/src/scss/_btn-loading.scss";

/*

Default Sass Variables:

$bse-prefix: "bse-" !default;
$btn-loading-text-opacity: 20% !default;
$btn-loading-spinner-size: 1em !default;
$btn-loading-spinner-border-width: $spinner-border-width-sm !default;
$btn-loading-spinner-speed: $spinner-animation-speed !default;

*/
```

### CDN

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@ngblaylock/bootstrap-extensions@{{pkg.version}}/dist/css/btn-loading.min.css"
/>
```

## Usage

Add `data-bse-loading` to any `.btn`. Both Bootstrap 5 spinner styles are supported:

- `data-bse-loading`, `data-bse-loading="true"`, or `data-bse-loading="border"` — rotating border spinner (default)
- `data-bse-loading="grow"` — pulsing grow spinner
- `data-bse-loading="false"` (or omitting the attribute) — disables the loading state (useful when binding in Svelte or Alpine)

<div class="alert alert-warning">
<code>data-bse-loading</code> only handles the visual loading state and disables pointer events via CSS. Always use it in conjunction with the <code>disabled</code> attribute (or <code>.disabled</code> on <code>&lt;a&gt;</code> buttons) and <code>aria-busy="true"</code> so keyboard users and screen readers cannot activate the button while loading.
</div>

{% include "examples/btn-loading.njk" %}

```html
{% include "examples/btn-loading.njk" %}
```

## CSS Variables

- `--bse-btn-loading-text-opacity` *(percentage, e.g. `20%` or `0%` — required by `color-mix()`)*
- `--bse-btn-loading-spinner-size`
- `--bse-btn-loading-spinner-border-width`
- `--bse-btn-loading-spinner-speed`
