<script lang="ts">
  import CodeBlock from "#lib/components/CodeBlock.svelte";
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";

  const layoutSnippet = `<!-- src/routes/+layout.svelte -->
<BE.Toaster placement="bottom-end" />`;
</script>

<svelte:head>
  <title>Toaster — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>Toaster &amp; <code>toast$</code></h1>

<p>
  Reactive Svelte 5 toast store (<code>toast$</code> / <code>toasts$</code>) paired with
  <code>BE.Toaster</code> over <code>@winkintel/bootstrap-svelte</code>'s <code>Toast</code>.
  Mount <code>&lt;BE.Toaster /&gt;</code> once in your root layout and trigger toasts anywhere.
</p>

<CodeBlock code={layoutSnippet} lang="svelte" class="mb-4" />

<ComponentDoc title="Interactive Toasts" example="ToasterExample" />

<h2>Store API (<code>toast$</code>)</h2>
<table class="table">
  <thead>
    <tr>
      <th>Method</th>
      <th>Signature</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>toast$.success</code> / <code>.warning</code> / <code>.danger</code> / <code>.info</code></td>
      <td><code>(message: string, options?: ToastOptions) =&gt; string</code></td>
      <td>Adds a toast with semantic styling and accessible <code>role</code> / <code>aria-live</code>.</td>
    </tr>
    <tr>
      <td><code>toast$.show</code></td>
      <td><code>(variant: ToastVariant, message: string, options?: ToastOptions) =&gt; string</code></td>
      <td>Adds a toast with any Bootstrap or <code>BseBaseVariant</code> color.</td>
    </tr>
    <tr>
      <td><code>toast$.dismiss(id)</code> / <code>toast$.clear()</code></td>
      <td><code>(id: string) =&gt; void</code> / <code>() =&gt; void</code></td>
      <td>Removes one toast by ID or clears all active toasts.</td>
    </tr>
  </tbody>
</table>
