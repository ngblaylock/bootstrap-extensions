<script lang="ts">
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
</script>

<svelte:head>
  <title>Button — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>Button</h1>

<p>
  <code>BE.Button</code> wraps <code>@winkintel/bootstrap-svelte</code>'s <code>Button</code> with
  widened <code>colorVariant</code> types, <code>@iconify/svelte</code> icon props, and the native
  CSS <code>data-bse-loading</code> spinner state (automatically disabling and setting
  <code>aria-busy="true"</code> while loading).
</p>

<ComponentDoc title="B.Button vs. BE.Button" example="ButtonComparison">
  {#snippet children()}
    <p class="mb-0">
      Both approaches work identically with BSE themes and loading styles. Use
      <code>B.Button</code> with HTML attributes directly, or <code>BE.Button</code> for shorthand props.
    </p>
  {/snippet}
</ComponentDoc>

<ComponentDoc title="Loading States (border &amp; grow)" example="ButtonLoading" />

<ComponentDoc title="Interactive Loading Toggle" example="ButtonLoadingInteractive" />

<ComponentDoc title="Icons &amp; Sizes" example="ButtonIcons">
  {#snippet children()}
    <p class="mb-0">
      <code>BE.Button</code> uses <code>@iconify/svelte</code>, so you can mix any popular icon set
      such as Material Design Icons (<code>mdi:*</code>), Bootstrap Icons (<code>bi:*</code>), or
      Font Awesome (<code>fa6-solid:*</code>).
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
      <td><code>colorVariant</code></td>
      <td><code>BseButtonVariant</code></td>
      <td>—</td>
      <td>Bootstrap, <code>base-*</code>, <code>outline-base-*</code>, <code>contrast</code>, or custom theme variant.</td>
    </tr>
    <tr>
      <td><code>icon</code></td>
      <td><code>BseIcon</code></td>
      <td>—</td>
      <td>Iconify icon name or object. Applies <code>.btn-icon</code> when used without text.</td>
    </tr>
    <tr>
      <td><code>iconLeft</code> / <code>iconRight</code></td>
      <td><code>BseIcon</code></td>
      <td>—</td>
      <td>Leading / trailing Iconify icon with <code>.btn-inner-icon</code> spacing.</td>
    </tr>
    <tr>
      <td><code>loading</code></td>
      <td><code>boolean | 'border' | 'grow'</code></td>
      <td><code>false</code></td>
      <td>Sets <code>data-bse-loading</code>, <code>disabled</code>, and <code>aria-busy="true"</code>.</td>
    </tr>
    <tr>
      <td><code>...rest</code></td>
      <td><code>ButtonRootProps</code></td>
      <td>—</td>
      <td>All standard WinkIntel <code>Button</code> props (<code>size</code>, <code>href</code>, <code>type</code>, <code>bind:value</code>, <code>bind:elementRef</code>).</td>
    </tr>
  </tbody>
</table>
