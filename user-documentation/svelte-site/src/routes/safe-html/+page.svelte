<script lang="ts">
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
</script>

<svelte:head>
  <title>SafeHtml — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>SafeHtml</h1>

<p>
  <code>BeSafeHtml</code> safely renders either client-provided HTML strings
  (allowlist-sanitized, stripping scripts, event handlers, and unsafe link
  protocols) or <code>TipTapJsonNode</code> documents using native Svelte
  templates—without requiring TipTap on read-only pages.
</p>

<ComponentDoc title="Sanitizing Untrusted HTML" example="SafeHtmlExample" />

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
      <td><code>content</code></td>
      <td><code>string | TipTapJsonNode | null</code></td>
      <td><code>""</code></td>
      <td>HTML string (sanitized) or TipTap JSON document (rendered via Svelte templates).</td>
    </tr>
    <tr>
      <td><code>allowedTags</code></td>
      <td><code>string[]</code></td>
      <td>safe defaults</td>
      <td>Optional allowlist override of permitted HTML tag names for string input.</td>
    </tr>
    <tr>
      <td><code>elementRef</code></td>
      <td><code>HTMLDivElement | null</code> (bindable)</td>
      <td><code>null</code></td>
      <td>Reference to the root <code>.bse-safe-html</code> element.</td>
    </tr>
  </tbody>
</table>
