<script lang="ts">
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
</script>

<svelte:head>
  <title>Theme Switch — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>Theme Switch</h1>

<p>
  <code>BE.ThemeSwitch</code> renders a <code>.theme-switch</code> checkbox and safely calls
  <code>themeSwitcher.initTheme()</code> inside Svelte's <code>onMount()</code> for SSR/SPA
  compatibility.
</p>

<ComponentDoc title="Modes" example="ThemeSwitchExample" />

<ComponentDoc title="Fixed Surfaces" example="ThemeSwitchSurfaces" />

<ComponentDoc title="Custom Button &amp; Icons" example="ThemeSwitchCustom">
  {#snippet children()}
    <p class="mb-0">
      Pass <code>icons</code> for a one-line icon button, or a <code>children</code> snippet
      receiving <code>&#123; theme, resolvedTheme, toggle &#125;</code> for full markup control.
    </p>
  {/snippet}
</ComponentDoc>

<h2>Props</h2>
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
      <td><code>order</code></td>
      <td><code>string | (string | null)[]</code></td>
      <td>—</td>
      <td>Custom theme cycle order (e.g., <code>['dark', 'light']</code> or <code>'dark,light'</code>).</td>
    </tr>
    <tr>
      <td><code>colorScheme</code></td>
      <td><code>'auto' | 'light' | 'dark'</code></td>
      <td><code>'auto'</code></td>
      <td>Icon contrast mode: <code>'auto'</code> adapts to the active theme; <code>'light'</code> / <code>'dark'</code> lock icons for fixed surfaces.</td>
    </tr>
    <tr>
      <td><code>icons</code></td>
      <td><code>Partial&lt;Record&lt;'light' | 'dark' | 'system', BseIcon&gt;&gt;</code></td>
      <td>—</td>
      <td>Renders an icon-only <code>BE.Button</code> with custom Iconify icons per mode.</td>
    </tr>
    <tr>
      <td><code>colorVariant</code></td>
      <td><code>BseButtonVariant</code></td>
      <td><code>'base-3'</code></td>
      <td>Button color variant used when <code>icons</code> is provided.</td>
    </tr>
    <tr>
      <td><code>size</code></td>
      <td><code>ButtonSize</code></td>
      <td>—</td>
      <td>Switch or <code>icons</code> button size (<code>'sm'</code>, <code>'lg'</code>, or default).</td>
    </tr>
    <tr>
      <td><code>children</code></td>
      <td><code>Snippet&lt;[&#123; theme, resolvedTheme, toggle &#125;]&gt;</code></td>
      <td>—</td>
      <td>Custom render snippet for building any theme switcher UI.</td>
    </tr>
    <tr>
      <td><code>elementRef</code></td>
      <td><code>HTMLInputElement | null</code></td>
      <td><code>null</code></td>
      <td>Bindable reference to the checkbox element.</td>
    </tr>
  </tbody>
</table>
