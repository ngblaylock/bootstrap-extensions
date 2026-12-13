<script lang="ts">
  import Icon from "@iconify/svelte";
  import { resolve } from "$app/paths";
  import CodeBlock from "#lib/components/CodeBlock.svelte";

  const installSnippet = `npm install --save-exact @ngblaylock/bootstrap-extensions@${__BSE_VERSION__} @winkintel/bootstrap-svelte @iconify/svelte`;
</script>

<svelte:head>
  <title>Bootstrap Extensions — Svelte 5</title>
</svelte:head>

<h1>Bootstrap Extensions for Svelte 5</h1>

<p>
  <code>@ngblaylock/bootstrap-extensions</code> fills common gaps in Bootstrap 5 with extra CSS,
  JavaScript, and Svelte 5 tools. On the Svelte side, it builds on top of
  <a
    href="https://bootstrap-svelte.vercel.app/"
    target="_blank"
    rel="noopener"
  >@winkintel/bootstrap-svelte</a>
  and
  <a
    href="https://iconify.design/docs/icon-components/svelte/"
    target="_blank"
    rel="noopener"
  >@iconify/svelte</a>
  — adding missing features without replacing the core library.
</p>

<div class="alert alert-warning">
  <div class="d-flex align-items-center gap-2 fw-bold mb-1">
    <Icon icon="mdi:alert-outline" width="20" height="20" aria-hidden="true" />
    <span>Warning: Before you start...</span>
  </div>
  <p class="mb-0">
    Expect breaking changes while in Beta (<code>v0.x.x</code>). I'm rapidly building this with
    AI and working out the kinks as I go, so pin an exact version when running
    <code>npm install</code> (for example with <code>--save-exact</code>).
  </p>
</div>

<div class="alert alert-info">
  Svelte, <code>@winkintel/bootstrap-svelte</code>, <code>@iconify/svelte</code>,
  <code>shiki</code>, and Vite are all optional. If you only use the CSS or plain JS parts of
  Bootstrap Extensions, you don't need to install any of them. Also, the Svelte components depend on
  Bootstrap Extensions' CSS or Sass — loading plain Bootstrap CSS by itself won't style features
  like <code>base-*</code> colors, loading buttons, or dev tools.
</div>

<h2>What It Adds</h2>
<ul>
  <li>
    <strong>Extra Svelte 5 components</strong> — <code>Button</code> (with Iconify icons and
    loading spinners), <code>Container</code> (custom max widths), <code>ThemeSwitch</code>
    (light/dark/system switch or custom button), and <code>Toaster</code> (easy toast alerts).
  </li>
  <li>
    <strong>Development helpers</strong> — <code>DevNote</code>, <code>Debug</code>,
    <code>DevToolbar</code>, and <code>DevMqHelper</code> for inspecting state and layout during
    development. They hide automatically in production builds.
  </li>
  <li>
    <strong>Vite auto-imports &amp; flexible types</strong> — An optional Vite plugin that lets you
    use components without writing import statements at the top of every file, set app-wide
    default props, and use custom Bootstrap color names without TypeScript errors.
  </li>
</ul>

<h2>Installation</h2>
<CodeBlock code={installSnippet} lang="bash" class="mb-4" />

<h2>Getting Started</h2>
<p>
  Visit the <a href={resolve("/configuration")}>Configuration</a> page to set up the Vite plugin
  for automatic imports, or see how to import components manually.
</p>
