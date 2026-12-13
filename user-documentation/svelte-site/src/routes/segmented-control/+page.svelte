<script lang="ts">
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
</script>

<svelte:head>
  <title>SegmentedControl — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>SegmentedControl</h1>

<p>
  <code>BeSegmentedControl</code> renders a radio-backed
  <code>.segmented-control</code> group (<code>role="radiogroup"</code>) with
  support for arbitrary bound values, Bootstrap button sizes, and an automatic
  icon-only pill mode when all items provide an <code>icon</code>.
</p>

<ComponentDoc title="Basic SegmentedControl" example="SegmentedControlExample" />

<ComponentDoc title="Icon Pill Variant" example="SegmentedControlIconExample" />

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
      <td><code>items</code></td>
      <td><code>SegmentedControlItem&lt;T&gt;[]</code></td>
      <td><em>required</em></td>
      <td>Array of <code>&#123; label, value, icon?, disabled? &#125;</code> options.</td>
    </tr>
    <tr>
      <td><code>value</code></td>
      <td><code>T</code> (bindable)</td>
      <td><code>undefined</code></td>
      <td>Currently selected option value.</td>
    </tr>
    <tr>
      <td><code>name</code></td>
      <td><code>string</code></td>
      <td>auto</td>
      <td>Radio group <code>name</code> attribute.</td>
    </tr>
    <tr>
      <td><code>size</code></td>
      <td><code>'sm' | 'lg' | ''</code></td>
      <td><code>''</code></td>
      <td>Applies Bootstrap <code>btn-sm</code> or <code>btn-lg</code> sizing to segments.</td>
    </tr>
    <tr>
      <td><code>colorVariant</code></td>
      <td><code>BseBaseVariant</code></td>
      <td>—</td>
      <td>Optional active segment color variant (defaults to primary).</td>
    </tr>
    <tr>
      <td><code>isPill</code></td>
      <td><code>boolean</code></td>
      <td>auto</td>
      <td>Applies <code>.rounded-pill</code>. Defaults to <code>true</code> when every item has an <code>icon</code>.</td>
    </tr>
    <tr>
      <td><code>disabled</code></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
      <td>Disables all segments in the group.</td>
    </tr>
    <tr>
      <td><code>elementRef</code></td>
      <td><code>HTMLDivElement | null</code> (bindable)</td>
      <td><code>null</code></td>
      <td>Reference to the root <code>.segmented-control</code> element.</td>
    </tr>
  </tbody>
</table>
