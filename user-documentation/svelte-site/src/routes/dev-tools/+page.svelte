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

<ComponentDoc title="DevNote" example="DevNoteExample" />

<ComponentDoc title="Debug" example="DebugExample">
  {#snippet children()}
    <p class="mb-0">
      Inspects any value with <strong>Shiki</strong> JSON syntax highlighting synced with
      Bootstrap's light/dark theme. Install optional peer dependency <code>shiki</code> when using
      <code>BE.Debug</code> — per-component subpath rewriting ensures apps that don't use
      <code>Debug</code> never bundle Shiki.
    </p>
  {/snippet}
</ComponentDoc>

<ComponentDoc title="DevToolbar" example="DevToolbarExample">
  {#snippet children()}
    <p class="mb-0">
      Renders inline here with <code>isCollapsible=&#123;false&#125;</code> and
      <code>isSticky=&#123;false&#125;</code>. The collapsible sticky bar at the very top of this page
      shows the default configuration.
    </p>
  {/snippet}
</ComponentDoc>

<ComponentDoc title="DevMqHelper" example="DevMqHelperExample" />

<h2>Props</h2>
<table class="table">
  <thead>
    <tr>
      <th>Component</th>
      <th>Key Props</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>BE.DevToolbar</code></td>
      <td><code>title</code> (<code>string | Snippet</code>), <code>links</code> (<code>DevToolbarLink[]</code>), <code>isCollapsible</code>, <code>isSticky</code>, <code>zIndex</code>, <code>offset</code>, <code>hasMqHelper</code>, <code>isShown</code>, <code>bind:elementRef</code></td>
    </tr>
    <tr>
      <td><code>BE.DevNote</code></td>
      <td><code>title</code> (default <code>"Dev Note"</code>), <code>icon</code> (default <code>"mdi:tools"</code> or <code>false</code>), <code>isShown</code>, <code>bind:elementRef</code></td>
    </tr>
    <tr>
      <td><code>BE.Debug</code></td>
      <td><code>data</code>, <code>title</code> (default <code>"Debug"</code>), <code>icon</code> (default <code>"mdi:bug-outline"</code> or <code>false</code>), <code>shikiTheme</code>, <code>darkShikiTheme</code>, <code>maxHeight</code> (default <code>"300px"</code>), <code>isShown</code>, <code>bind:elementRef</code></td>
    </tr>
    <tr>
      <td><code>BE.DevMqHelper</code></td>
      <td><code>isShown</code>, <code>bind:elementRef</code></td>
    </tr>
  </tbody>
</table>
