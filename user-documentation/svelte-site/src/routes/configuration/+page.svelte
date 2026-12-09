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
});`;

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
    <strong>More flexible <code>B.*</code> color types</strong> — Updates
    <code>src/auto-imports.d.ts</code> so <code>colorVariant</code>,
    <code>backgroundColorVariant</code>, <code>borderColorVariant</code>, and
    <code>textColorVariant</code> accept <code>base-*</code>, <code>contrast</code>, and custom
    theme names.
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

<h2>Option 2: Manual Imports (Without Prefixes)</h2>
<p>
  If you prefer standard imports without <code>B.*</code> or <code>BE.*</code>, import components
  directly from <code>@winkintel/bootstrap-svelte</code> and
  <code>@ngblaylock/bootstrap-extensions/svelte</code>.
</p>
<CodeBlock code={manualImportSnippet} lang="svelte" class="mb-4" />
