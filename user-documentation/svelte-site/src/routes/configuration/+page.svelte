<script lang="ts">
  import CodeBlock from "#lib/components/CodeBlock.svelte";
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";

  const viteSnippet = `// vite.config.ts
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import { autoImportComponents } from "@ngblaylock/bootstrap-extensions/vite";

export default defineConfig({
  plugins: [
    autoImportComponents({
      defaults: {
        "B.Badge": { isPill: true },
        "B.Card.Root": { class: "shadow-sm" },
        "BE.Button": { colorVariant: "secondary" },
      },
    }),
    sveltekit(),
  ],
});`;

  const optionsSnippet = `autoImportComponents({
  bootstrapPrefix: "B",                   // or false to disable
  extensionsPrefix: "BE",                 // or false to disable
  globalDir: "src/lib/components/global", // or false to disable
  globalImportPrefix: "#lib/components/global", // or "$lib/components/global" for SvelteKit 2
  dts: "src/auto-imports.d.ts",           // or false to disable
  defaults: {},
  types: {},
});`;

  const typesSnippet = `autoImportComponents({
  types: {
    // Match your Sass $theme-colors (extend, replace, or exclude defaults)
    themeColors: {
      extend: [
        "base-1",
        "base-2",
        "base-3",
        "base-4",
        "base-i1",
        "base-i2",
        "base-i3",
        "base-i4",
        "contrast",
      ],
      // replace: ["red", "yellow", "green", "blue"],
      // exclude: ["info"],
    },
    gridBreakpoints: { extend: ["3xl"] },
    spacers: { extend: [6, "auto"] },
    gridColumns: 24,
    allowArbitrary: false,
  },
});`;

  const moduleAugmentationSnippet = `// src/app.d.ts (for manual imports without the Vite plugin)
declare module "@ngblaylock/bootstrap-extensions/svelte/types" {
  interface BseTypeOverrides {
    baseVariant: "red" | "yellow" | "green" | "blue";
    buttonVariant:
      | "red"
      | "outline-red"
      | "yellow"
      | "outline-yellow"
      | "green"
      | "outline-green"
      | "blue"
      | "outline-blue"
      | "link";
    maxBreakpoint: "sm" | "md" | "lg" | "xl" | "xxl" | "3xl";
  }
}`;

  const manualImportSnippet = `<script lang="ts">
  import { Button as BButton } from "@winkintel/bootstrap-svelte";
  import { Button, Container } from "@ngblaylock/bootstrap-extensions/svelte";
  // or import a single component directly:
  import ThemeSwitch from "@ngblaylock/bootstrap-extensions/svelte/ThemeSwitch.svelte";
<\/script>

<BButton colorVariant="primary">WinkIntel</BButton>
<Button colorVariant="base-4" iconLeft="mdi:check">Save</Button>
<Container maxBreakpoint="md">Content</Container>`;

  const cssImportSnippet = `// In your root layout or entry file (alongside Bootstrap CSS):
import "bootstrap/dist/css/bootstrap.min.css";
import "@ngblaylock/bootstrap-extensions/css";

// Or in your custom Sass file (after Bootstrap's utilities):
@import "@ngblaylock/bootstrap-extensions/scss";`;
</script>

<svelte:head>
  <title>Configuration — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>Configuration</h1>

<p>
  You can use <code>@ngblaylock/bootstrap-extensions</code> and
  <code>@winkintel/bootstrap-svelte</code> with the Vite auto-import plugin (recommended) or with
  normal manual imports.
</p>

<h2>CSS &amp; Sass Setup (Required for Styles)</h2>
<p>
  The Svelte 5 components and examples rely on Bootstrap Extensions' CSS on top of Bootstrap's CSS.
  If you only load plain Bootstrap CSS, features like <code>base-*</code> colors,
  <code>contrast</code> buttons, icon buttons, <code>loading</code> spinners,
  <code>ThemeSwitch</code>, and dev tools won't be styled.
</p>
<CodeBlock code={cssImportSnippet} lang="ts" class="mb-4" />

<h2>Option 1: Vite Auto-Imports (<code>B.*</code> &amp; <code>BE.*</code>)</h2>
<p>
  The Vite plugin in <code>@ngblaylock/bootstrap-extensions/vite</code> automatically imports
  components from both libraries — plus your own shared components in
  <code>src/lib/components/global</code> — so you can use them right away in any Svelte file.
</p>

<table class="table mb-3">
  <thead>
    <tr>
      <th>Prefix</th>
      <th>Package</th>
      <th>What it gives you</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>B.*</code></td>
      <td><code>@winkintel/bootstrap-svelte</code></td>
      <td>
        Core Bootstrap 5 components (<code>B.Button</code>, <code>B.Badge</code>,
        <code>B.Card.Root</code>, <code>B.Modal</code>, and more), with expanded color types so
        Bootstrap Extensions colors and custom theme names work without TypeScript errors.
      </td>
    </tr>
    <tr>
      <td><code>BE.*</code></td>
      <td><code>@ngblaylock/bootstrap-extensions/svelte</code></td>
      <td>
        Extra components built on top of WinkIntel, Iconify, and Bootstrap Extensions CSS/JS
        (<code>BE.Button</code>, <code>BE.Container</code>, <code>BE.ThemeSwitch</code>,
        <code>BE.Toaster</code>, and dev tools).
      </td>
    </tr>
  </tbody>
</table>

<ul>
  <li>
    <strong>Opt-in flexible Bootstrap &amp; BSE types</strong> — By default, <code>B.*</code> and
    <code>BE.*</code> keep strict Bootstrap 5 types so typos fail checks. Use <code>types</code> in
    <code>vite.config.ts</code> to extend, replace, or exclude <code>themeColors</code> (including
    <code>base-*</code> and <code>contrast</code>), <code>gridBreakpoints</code>,
    <code>spacers</code>, and <code>gridColumns</code> to match your Sass setup.
  </li>
  <li>
    <strong>Smaller bundles</strong> — Each <code>&lt;BE.*&gt;</code> tag only imports the exact
    component you used, so heavy optional tools like <code>shiki</code> aren't included unless you
    use <code>BE.Debug</code>.
  </li>
  <li>
    <strong>App-wide default props</strong> — Set shared defaults in <code>vite.config.ts</code>
    (like making every <code>B.Badge</code> a pill) while still allowing any component to override
    them.
  </li>
</ul>

<CodeBlock code={viteSnippet} lang="ts" class="mb-4" />

<ComponentDoc title="Expanded B.* Color Variants" example="VitePluginWidened">
  {#snippet children()}
    <p class="mb-0">
      Pass Bootstrap Extensions <code>base-*</code> and <code>contrast</code> variants directly to
      <code>B.Button</code> and <code>B.Badge</code> with no TypeScript errors.
    </p>
  {/snippet}
</ComponentDoc>

<h3>All Plugin Options</h3>
<CodeBlock code={optionsSnippet} lang="ts" class="mb-4" />

<h3>Customizing Bootstrap &amp; BSE Types (<code>types</code>)</h3>
<p>
  Use <code>types</code> to match your Sass customization. You can copy-paste the
  <code>themeColors.extend</code> list below for Bootstrap Extensions' <code>base-*</code> and
  <code>contrast</code> colors (or adjust it for more/fewer base levels):
</p>
<ul>
  <li>
    <strong><code>extend</code></strong> — Keeps Bootstrap's built-in defaults and adds your
    values on top (like Sass <code>map.merge</code>). Passing a plain array (e.g.
    <code>themeColors: ["brand"]</code>) is shorthand for <code>extend</code>.
  </li>
  <li>
    <strong><code>exclude</code></strong> — Removes specific Bootstrap defaults you disabled in
    Sass (like <code>map.remove</code>).
  </li>
  <li>
    <strong><code>replace</code></strong> — Drops all Bootstrap defaults and only allows the exact
    values you list (like redefining <code>$theme-colors</code> from scratch).
  </li>
</ul>
<p>
  As a rule of thumb: if you changed a lot of Bootstrap's theming, stick with
  <code>replace</code> so unused defaults fail type checking. Otherwise, use a combination of
  <code>extend</code> and <code>exclude</code>.
</p>
<CodeBlock code={typesSnippet} lang="ts" class="mb-4" />

<p>
  If you don't use the Vite plugin, you can still override <code>BE.*</code> types by augmenting
  <code>BseTypeOverrides</code> in your <code>src/app.d.ts</code>:
</p>
<CodeBlock code={moduleAugmentationSnippet} lang="ts" class="mb-4" />

<h2>Option 2: Manual Imports (Without Prefixes)</h2>
<p>
  If you prefer standard imports without <code>B.*</code> or <code>BE.*</code>, import components
  directly from <code>@winkintel/bootstrap-svelte</code> and
  <code>@ngblaylock/bootstrap-extensions/svelte</code>.
</p>
<CodeBlock code={manualImportSnippet} lang="svelte" class="mb-4" />
