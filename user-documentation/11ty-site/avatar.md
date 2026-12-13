---
title: Avatar
---

Circular avatar styles with a built-in fallback silhouette that adapts to light and dark themes.

## Getting Started

### Sass

```scss
@import "node_modules/@ngblaylock/bootstrap-extensions/src/scss/_avatar.scss";

/*

Default Sass Variables:

$bse-prefix: "bse-" !default;
$avatar-size: 48px !default;
$avatar-bg: var(--#{$bse-prefix}base-2, var(--#{$prefix}tertiary-bg)) !default;
$avatar-position: top center !default;

*/
```

### CDN

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@ngblaylock/bootstrap-extensions@{{pkg.version}}/dist/css/avatar.min.css"
/>
```

## Usage

{% include "examples/avatar.njk" %}

```html
{% include "examples/avatar.njk" %}
```

### CSS Custom Properties

| Variable | Default | Description |
| --- | --- | --- |
| `--bse-avatar-size` | `48px` | Width and height of `.avatar`. |
| `--bse-avatar-bg` | `var(--bse-base-2, var(--bs-tertiary-bg))` | Background fill behind the fallback silhouette. |
| `--bse-avatar-position` | `top center` | `background-position` / `object-position` for non-square images. |
