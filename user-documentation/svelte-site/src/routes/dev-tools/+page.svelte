<script lang="ts">
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
</script>

<svelte:head>
  <title>Dev Tools — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>Development Tools</h1>

<p>
  Svelte 5 helpers for <code>DevNote</code>, <code>Debug</code>, <code>DevToolbar</code>, and
  <code>DevMqHelper</code>. Each component defaults <code>isShown</code> to
  <code>import.meta.env.DEV</code> (avoiding SvelteKit-specific <code>$app/env</code> imports so they
  work across SvelteKit 2, SvelteKit 3, and plain Vite).
</p>

<h2>DevNote (<code>BE.DevNote</code>)</h2>
<ComponentDoc example="DevNoteExample" />

<h3>Props</h3>
<table class="table mb-5">
  <thead>
    <tr>
      <th>Prop</th>
      <th>Type</th>
      <th>Default</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>title</code></td>
      <td><code>string</code></td>
      <td><code>"Dev Note"</code></td>
      <td>Header label rendered via <code>--bse-dev-note-title</code>.</td>
    </tr>
    <tr>
      <td><code>icon</code></td>
      <td><code>BseIcon | false</code></td>
      <td><code>"mdi:tools"</code></td>
      <td>Leading Iconify icon in the header, or <code>false</code> to hide it.</td>
    </tr>
    <tr>
      <td><code>isShown</code></td>
      <td><code>boolean</code></td>
      <td><code>import.meta.env.DEV</code></td>
      <td>Controls whether the note is rendered.</td>
    </tr>
    <tr>
      <td><code>elementRef</code></td>
      <td><code>HTMLDivElement | null</code></td>
      <td><code>null</code></td>
      <td>Bindable reference to the root note element.</td>
    </tr>
  </tbody>
</table>

<h2>Debug (<code>BE.Debug</code>)</h2>
<ComponentDoc example="DebugExample">
  {#snippet children()}
    <p class="mb-0">
      Inspects any value with <strong>Shiki</strong> JSON syntax highlighting synced with
      Bootstrap's light/dark theme. Install optional peer dependency <code>shiki</code> when using
      <code>BE.Debug</code> — per-component subpath rewriting ensures apps that don't use
      <code>Debug</code> never bundle Shiki.
    </p>
  {/snippet}
</ComponentDoc>

<h3>Props</h3>
<table class="table mb-5">
  <thead>
    <tr>
      <th>Prop</th>
      <th>Type</th>
      <th>Default</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>data</code></td>
      <td><code>unknown</code></td>
      <td>Required</td>
      <td>Value to serialize and highlight.</td>
    </tr>
    <tr>
      <td><code>title</code></td>
      <td><code>string</code></td>
      <td><code>"Debug"</code></td>
      <td>Header label shown in the top-left of the card.</td>
    </tr>
    <tr>
      <td><code>icon</code></td>
      <td><code>BseIcon | false</code></td>
      <td><code>"mdi:bug-outline"</code></td>
      <td>Leading Iconify icon in the header, or <code>false</code> to hide it.</td>
    </tr>
    <tr>
      <td><code>shikiTheme</code></td>
      <td><code>BundledTheme | (string &amp; &#123;&#125;)</code></td>
      <td><code>"github-light"</code></td>
      <td>Light-mode Shiki theme (or single theme across both modes when <code>darkShikiTheme</code> is omitted).</td>
    </tr>
    <tr>
      <td><code>darkShikiTheme</code></td>
      <td><code>BundledTheme | (string &amp; &#123;&#125;)</code></td>
      <td><code>"github-dark"</code></td>
      <td>Shiki theme used under <code>[data-bs-theme="dark"]</code>.</td>
    </tr>
    <tr>
      <td><code>maxHeight</code></td>
      <td><code>string</code></td>
      <td><code>"300px"</code></td>
      <td>Maximum height of the scrollable preview area.</td>
    </tr>
    <tr>
      <td><code>isShown</code></td>
      <td><code>boolean</code></td>
      <td><code>import.meta.env.DEV</code></td>
      <td>Controls whether the debug card is rendered.</td>
    </tr>
    <tr>
      <td><code>elementRef</code></td>
      <td><code>HTMLDivElement | null</code></td>
      <td><code>null</code></td>
      <td>Bindable reference to the root element.</td>
    </tr>
  </tbody>
</table>

<h2>DevToolbar (<code>BE.DevToolbar</code>)</h2>
<ComponentDoc example="DevToolbarExample">
  {#snippet children()}
    <p class="mb-0">
      Renders inline here with <code>isCollapsible=&#123;false&#125;</code> and
      <code>isSticky=&#123;false&#125;</code>. The collapsible sticky bar at the very top of this page
      shows the default configuration.
    </p>
  {/snippet}
</ComponentDoc>

<h3>Props</h3>
<table class="table mb-5">
  <thead>
    <tr>
      <th>Prop</th>
      <th>Type</th>
      <th>Default</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>title</code></td>
      <td><code>string | Snippet</code></td>
      <td><code>"Development"</code></td>
      <td>Label or custom snippet on the left side of the toolbar.</td>
    </tr>
    <tr>
      <td><code>links</code></td>
      <td><code>DevToolbarLink[]</code></td>
      <td><code>[]</code></td>
      <td>Quick links rendered as small buttons on the right side.</td>
    </tr>
    <tr>
      <td><code>children</code></td>
      <td><code>Snippet</code></td>
      <td>—</td>
      <td>Extra custom controls rendered alongside <code>links</code>.</td>
    </tr>
    <tr>
      <td><code>isCollapsible</code></td>
      <td><code>boolean</code></td>
      <td><code>true</code></td>
      <td>Collapses the toolbar into a slim hover/focus strip at the top of the viewport.</td>
    </tr>
    <tr>
      <td><code>isSticky</code></td>
      <td><code>boolean</code></td>
      <td><code>true</code></td>
      <td>Sticks the toolbar to the top edge of the viewport.</td>
    </tr>
    <tr>
      <td><code>zIndex</code></td>
      <td><code>number</code></td>
      <td><code>1030</code></td>
      <td>CSS <code>z-index</code> applied when sticky or layered above content.</td>
    </tr>
    <tr>
      <td><code>offset</code></td>
      <td><code>string | false</code></td>
      <td><code>"16px"</code></td>
      <td>Sets <code>--dev-toolbar-offset</code> on <code>body</code>, or <code>false</code> to skip.</td>
    </tr>
    <tr>
      <td><code>hasMqHelper</code></td>
      <td><code>boolean</code></td>
      <td><code>true</code></td>
      <td>Renders <code>&lt;BE.DevMqHelper /&gt;</code> when the toolbar is visible.</td>
    </tr>
    <tr>
      <td><code>isShown</code></td>
      <td><code>boolean</code></td>
      <td><code>import.meta.env.DEV</code></td>
      <td>Controls whether the toolbar is rendered.</td>
    </tr>
    <tr>
      <td><code>elementRef</code></td>
      <td><code>HTMLDivElement | null</code></td>
      <td><code>null</code></td>
      <td>Bindable reference to the root toolbar element.</td>
    </tr>
  </tbody>
</table>

<h2>DevMqHelper (<code>BE.DevMqHelper</code>)</h2>
<ComponentDoc example="DevMqHelperExample" />

<h3>Props</h3>
<table class="table">
  <thead>
    <tr>
      <th>Prop</th>
      <th>Type</th>
      <th>Default</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>isShown</code></td>
      <td><code>boolean</code></td>
      <td><code>import.meta.env.DEV</code></td>
      <td>Controls whether the breakpoint badge is rendered.</td>
    </tr>
    <tr>
      <td><code>elementRef</code></td>
      <td><code>HTMLDivElement | null</code></td>
      <td><code>null</code></td>
      <td>Bindable reference to the root helper element.</td>
    </tr>
  </tbody>
</table>
