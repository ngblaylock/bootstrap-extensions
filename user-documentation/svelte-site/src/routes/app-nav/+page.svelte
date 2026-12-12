<script lang="ts">
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
</script>

<svelte:head>
  <title>AppNav — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>AppNav</h1>

<p>
  <code>BeAppNav</code> renders a responsive application navigation shell: a sticky
  bottom bar on mobile (<code>&lt; lg</code>) and a sticky, collapsible left icon
  rail on desktop (<code>lg+</code> / <code>xl+</code>). It can be used standalone,
  below a Bootstrap <code>BNavbar</code> (via <code>topOffset</code> or
  <code>--bse-navbar-offset</code>), or wrapped around a <code>BeSideNav</code>.
</p>

<ComponentDoc title="Basic AppNav" example="AppNavExample" />

<ComponentDoc title="Base Surface AppNav (Light / Dark)" example="AppNavLightExample" />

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
      <td><code>navItems</code></td>
      <td><code>AppNavItems</code></td>
      <td>—</td>
      <td>Data-driven <code>brand</code> and <code>links</code> configuration.</td>
    </tr>
    <tr>
      <td><code>navContent</code></td>
      <td><code>Snippet</code></td>
      <td>—</td>
      <td>Custom snippet replacing the default <code>navItems</code> markup inside <code>.app-nav</code>.</td>
    </tr>
    <tr>
      <td><code>children</code></td>
      <td><code>Snippet</code></td>
      <td>—</td>
      <td>Main page content rendered inside <code>.app-nav-main</code>.</td>
    </tr>
    <tr>
      <td><code>colorVariant</code></td>
      <td><code>BseBaseVariant</code></td>
      <td>—</td>
      <td>Bootstrap or BSE surface variant (e.g. <code>'primary'</code>, <code>'dark'</code>, <code>'body-tertiary'</code>).</td>
    </tr>
    <tr>
      <td><code>colorScheme</code></td>
      <td><code>'light' | 'dark'</code></td>
      <td>auto</td>
      <td>Sets <code>data-bs-theme</code> on <code>.app-nav</code> (auto-inferred as <code>'dark'</code> for dark surfaces).</td>
    </tr>
    <tr>
      <td><code>isCollapsible</code></td>
      <td><code>boolean</code></td>
      <td><code>true</code></td>
      <td>Shows the expand/collapse toggle button on <code>xl+</code> viewports.</td>
    </tr>
    <tr>
      <td><code>isExpanded</code></td>
      <td><code>boolean</code> (bindable)</td>
      <td><code>false</code></td>
      <td>Controls whether the desktop rail is expanded.</td>
    </tr>
    <tr>
      <td><code>topOffset</code></td>
      <td><code>string</code></td>
      <td>—</td>
      <td>Top offset (e.g. <code>'56px'</code>) when placed below a sticky navbar.</td>
    </tr>
    <tr>
      <td><code>elementRef</code></td>
      <td><code>HTMLDivElement | null</code> (bindable)</td>
      <td><code>null</code></td>
      <td>Reference to the root <code>.app-nav-container</code> element.</td>
    </tr>
  </tbody>
</table>
