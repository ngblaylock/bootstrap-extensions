<script lang="ts">
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
</script>

<svelte:head>
  <title>SortableCards — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>SortableCards</h1>

<p>
  <code>BeSortableCards</code> is an optional-peer drag-and-drop card list built on
  <a href="https://sortablejs.github.io/Sortable/" target="_blank" rel="noopener">SortableJS</a>
  and isolated on <code>@ngblaylock/bootstrap-extensions/svelte/SortableCards</code>
  so apps that do not use SortableJS never install or bundle it.
</p>

<div class="alert alert-info">
  <strong>Optional Peer Dependency:</strong> Install <code>sortablejs</code> in
  apps that use <code>BeSortableCards</code>.
</div>

<ComponentDoc title="Basic SortableCards" example="SortableCardsExample" />

<ComponentDoc title="Custom Card Snippets" example="SortableCardsSnippetsExample" />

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
      <td><code>T[]</code> (bindable)</td>
      <td><em>required</em></td>
      <td>Array of items rendered as draggable cards.</td>
    </tr>
    <tr>
      <td><code>children</code></td>
      <td><code>Snippet&lt;[item: T, index: number]&gt;</code></td>
      <td>—</td>
      <td>Custom card body snippet receiving each item and its current index.</td>
    </tr>
    <tr>
      <td><code>handleIcon</code></td>
      <td><code>BseIcon</code></td>
      <td><code>'mdi:drag-vertical'</code></td>
      <td>Iconify icon rendered inside the drag handle.</td>
    </tr>
    <tr>
      <td><code>isDisabled</code></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
      <td>Disables drag-and-drop reordering.</td>
    </tr>
    <tr>
      <td><code>animation</code></td>
      <td><code>number</code></td>
      <td><code>150</code></td>
      <td>SortableJS reorder animation duration in milliseconds.</td>
    </tr>
    <tr>
      <td><code>colorVariant</code></td>
      <td><code>BseBaseVariant</code></td>
      <td>—</td>
      <td>Optional Bootstrap or BSE surface variant applied to each card (defaults to standard <code>.card</code> styling).</td>
    </tr>
    <tr>
      <td><code>onchange</code></td>
      <td><code>(items: T[]) =&gt; void</code></td>
      <td>—</td>
      <td>Callback fired after items are reordered.</td>
    </tr>
    <tr>
      <td><code>elementRef</code></td>
      <td><code>HTMLDivElement | null</code> (bindable)</td>
      <td><code>null</code></td>
      <td>Reference to the root <code>.bse-sortable-cards</code> element.</td>
    </tr>
  </tbody>
</table>
