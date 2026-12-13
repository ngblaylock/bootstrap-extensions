<script lang="ts">
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
</script>

<svelte:head>
  <title>Avatar — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>Avatar</h1>

<p>
  <code>BeAvatar</code> renders a circular avatar with a built-in fallback
  silhouette behind <code>src</code>, so missing or failed images still display
  cleanly across light and dark themes.
</p>

<ComponentDoc title="Basic Avatar" example="AvatarExample" />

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
      <td><code>src</code></td>
      <td><code>string</code></td>
      <td>—</td>
      <td>Image source URL rendered over the fallback silhouette.</td>
    </tr>
    <tr>
      <td><code>alt</code></td>
      <td><code>string</code></td>
      <td>—</td>
      <td>Accessible label (sets <code>role="img"</code> and <code>aria-label</code>; omitted avatars are <code>aria-hidden="true"</code>).</td>
    </tr>
    <tr>
      <td><code>size</code></td>
      <td><code>string | number</code></td>
      <td><code>48</code></td>
      <td>Width and height of the avatar (numbers become <code>px</code>; strings pass through as CSS lengths).</td>
    </tr>
    <tr>
      <td><code>position</code></td>
      <td><code>string</code></td>
      <td>—</td>
      <td>CSS <code>background-position</code> for non-square images (defaults to <code>--bse-avatar-position</code> / <code>top center</code>).</td>
    </tr>
    <tr>
      <td><code>elementRef</code></td>
      <td><code>HTMLDivElement | null</code> (bindable)</td>
      <td><code>null</code></td>
      <td>Reference to the root wrapper element.</td>
    </tr>
  </tbody>
</table>
