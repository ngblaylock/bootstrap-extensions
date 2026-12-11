---
title: Theme Switch
---

This is a handy switch for changing themes from light mode to dark mode. It comes with CSS and Javascript.

## Getting Started

### Sass

```scss
@import "node_modules/@ngblaylock/bootstrap-extensions/src/scss/_theme-switch.scss";

/*

Default Sass Variables:

$bse-prefix: "bse-" !default;
$theme-switch-size: calc(#{$btn-line-height * $btn-font-size + $btn-padding-y * 2} + (#{$btn-border-width} * 2)) !default;
$theme-switch-size-sm: calc(#{$btn-line-height * $btn-font-size-sm + $btn-padding-y-sm * 2} + (#{$btn-border-width} * 2)) !default;
$theme-switch-size-lg: calc(#{$btn-line-height * $btn-font-size-lg + $btn-padding-y-lg * 2} + (#{$btn-border-width} * 2)) !default;
$theme-switch-bg-opacity: 0.06 !default;
$theme-switch-bg-hover-opacity: 0.09 !default;
$theme-switch-bg-focus-opacity: 0.12 !default;
$icon-color-light: $body-bg !default;
$icon-color-dark: $body-color !default;

*/
```

### JS

#### Browser

```html
<script src="dist/js/bootstrap-extensions.min.js"></script>
```

#### ESM

```js
// Full bundle
import { themeSwitcher } from "@ngblaylock/bootstrap-extensions";

// Standalone
import * as themeSwitcher from "@ngblaylock/bootstrap-extensions/theme-switcher";
```

#### CJS

```js
// Full bundle
const { themeSwitcher } = require('@ngblaylock/bootstrap-extensions');

// Standalone
const themeSwitcher = require('@ngblaylock/bootstrap-extensions/theme-switcher');
```

### CDN

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@ngblaylock/bootstrap-extensions@{{pkg.version}}/dist/css/theme-switch.min.css"
/>
<script src="https://cdn.jsdelivr.net/npm/@ngblaylock/bootstrap-extensions@{{pkg.version}}/dist/js/theme-switcher/theme-switcher.min.js"></script>
```

## Usage

The basic usage for this toggles the theme in order from:

`light -> dark -> system -> (repeat)`

{% include "examples/theme-switch.njk" %}

```html
{% include "examples/theme-switch.njk" %}
```

### Switch Order and Value

You can also give `data-bse-theme-switch` a value to change the order, and/or only show dark and light modes.

{% include "examples/theme-switch-advanced.njk" %}

```html
{% include "examples/theme-switch-advanced.njk" %}
```

### Sizes

Use `.theme-switch-sm` or `.theme-switch-lg` to match Bootstrap's `.btn-sm` and `.btn-lg` button heights.

{% include "examples/theme-switch-sizes.njk" %}

```html
{% include "examples/theme-switch-sizes.njk" %}
```

### Variants

If you need to place your button on a fixed light or dark color regardless of the set theme, you can use the `.theme-switch-light` or `.theme-switch-dark` variant to preserve the color on the switch.

{% include "examples/theme-switch-variants.njk" %}

```html
{% include "examples/theme-switch-variants.njk" %}
```

Although this doesn't work for this site, you can theoretically do `data-bse-theme-switch="red, green, blue"` to change between custom themes.

## JavaScript

You can also use JavaScript if you want to handle changing themes your own way.

### API

| Method                             | Description                                                                                                       |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `initTheme()`                      | Initializes the theme (safe to call multiple times, e.g., on HMR or SPA mount, to sync newly rendered switches)   |
| `getStoredTheme()`                 | Gets the currently stored theme (if any)                                                                          |
| `toggleTheme((string\|null)[])`    | Toggles the theme. Pass in an array of themes to toggle in specific orders (including `'system'` or `null`).      |
| `setTheme(string)`                 | Sets the theme to the theme passed in. Pass `'system'` or omit/falsy to follow the OS preference.                 |

<div class="alert alert-info">Note that <code>"system"</code> or any falsy value (<code>null</code>, <code>""</code>, <code>undefined</code>) selects the system theme, which also updates automatically when the OS color scheme changes.</div>

{% include "examples/theme-switch-js.njk" %}

```html
{% include "examples/theme-switch-js.njk" %}
```

## CSS Variables

- `--bse-theme-switch-size`
- `--bse-theme-switch-bg-rgb`
- `--bse-light-theme-icon`
- `--bse-dark-theme-icon`
- `--bse-system-theme-icon`
