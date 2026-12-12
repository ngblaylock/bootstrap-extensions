<script lang="ts">
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
</script>

<svelte:head>
  <title>SideNav — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>SideNav</h1>

<p>
  <code>BeSideNav</code> pairs a mobile toolbar + Bootstrap
  <code>Offcanvas</code> drawer with a sticky, independently scrolling desktop
  sidebar. It works standalone, below a sticky <code>BNavbar</code> (via
  <code>topOffset</code> or <code>--bse-navbar-offset</code>), or nested inside
  <code>BeAppNav</code>.
</p>

<ComponentDoc title="Basic SideNav" example="SideNavExample" />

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
      <td><code>header</code></td>
      <td><code>string | Snippet</code></td>
      <td>—</td>
      <td>Sidebar header text or custom snippet.</td>
    </tr>
    <tr>
      <td><code>offcanvasHeader</code></td>
      <td><code>string | Snippet | false</code></td>
      <td><code>header</code></td>
      <td>Content beside the mobile offcanvas close button (defaults to <code>header</code>; pass <code>false</code> to omit).</td>
    </tr>
    <tr>
      <td><code>navContent</code></td>
      <td><code>Snippet</code></td>
      <td>—</td>
      <td>Content rendered inside the sidebar / mobile offcanvas drawer.</td>
    </tr>
    <tr>
      <td><code>tools</code></td>
      <td><code>Snippet</code></td>
      <td>—</td>
      <td>Optional right-aligned actions in <code>.side-nav-toolbar</code>.</td>
    </tr>
    <tr>
      <td><code>children</code></td>
      <td><code>Snippet</code></td>
      <td>—</td>
      <td>Main page content rendered beside the sidebar.</td>
    </tr>
    <tr>
      <td><code>toggler</code></td>
      <td><code>Snippet&lt;[&#123; toggle, isOpen &#125;]&gt;</code></td>
      <td>—</td>
      <td>Custom snippet overriding the default Bootstrap <code>.navbar-toggler</code> button.</td>
    </tr>
    <tr>
      <td><code>closeButton</code></td>
      <td><code>Snippet&lt;[&#123; close &#125;]&gt;</code></td>
      <td>—</td>
      <td>Custom snippet overriding the default Bootstrap <code>CloseButton</code> inside the mobile offcanvas.</td>
    </tr>
    <tr>
      <td><code>colorVariant</code></td>
      <td><code>BseBaseVariant</code></td>
      <td>—</td>
      <td>Bootstrap or BSE surface variant (e.g. <code>'primary'</code>, <code>'dark'</code>, <code>'danger'</code>, <code>'body-tertiary'</code>).</td>
    </tr>
    <tr>
      <td><code>colorScheme</code></td>
      <td><code>'light' | 'dark'</code></td>
      <td>auto</td>
      <td>Sets <code>data-bs-theme</code> on <code>.side-nav</code> and its mobile offcanvas (auto-inferred as <code>'dark'</code> for dark variants).</td>
    </tr>
    <tr>
      <td><code>isOpen</code></td>
      <td><code>boolean</code> (bindable)</td>
      <td><code>false</code></td>
      <td>Controls mobile offcanvas drawer visibility.</td>
    </tr>
    <tr>
      <td><code>expandBreakpoint</code></td>
      <td><code>'sm' | 'md' | 'lg' | 'xl' | 'xxl'</code></td>
      <td><code>'lg'</code></td>
      <td>Breakpoint at which the offcanvas becomes an inline sticky sidebar.</td>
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
      <td>Reference to the root <code>.side-nav-container</code> element.</td>
    </tr>
  </tbody>
</table>
