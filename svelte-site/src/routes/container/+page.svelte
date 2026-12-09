<script lang="ts">
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
</script>

<svelte:head>
  <title>Container — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>Container</h1>

<p>
  <code>BE.Container</code> wraps <code>@winkintel/bootstrap-svelte</code>'s <code>Container</code>
  and adds <code>maxBreakpoint</code>, mapping to the Bootstrap Extensions
  <code>.container-max-&lt;bp&gt;</code> utility classes.
</p>

<ComponentDoc title="B.Container vs. BE.Container" example="ContainerComparison" />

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
      <td><code>maxBreakpoint</code></td>
      <td><code>'sm' | 'md' | 'lg' | 'xl' | 'xxl' | (string &amp; &#123;&#125;)</code></td>
      <td>—</td>
      <td>Caps container <code>max-width</code> using <code>.container-max-&lt;bp&gt;</code>.</td>
    </tr>
    <tr>
      <td><code>...rest</code></td>
      <td><code>ContainerRootProps</code></td>
      <td>—</td>
      <td>All standard WinkIntel <code>Container</code> props (<code>isFluid</code>, <code>breakpoint</code>, <code>elementType</code>, <code>bind:elementRef</code>).</td>
    </tr>
  </tbody>
</table>
