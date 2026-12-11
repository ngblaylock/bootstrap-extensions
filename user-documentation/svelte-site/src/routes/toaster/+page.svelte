<script lang="ts">
  import CodeBlock from "#lib/components/CodeBlock.svelte";
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";

  const layoutSnippet = `<!-- src/routes/+layout.svelte -->
<BE.Toaster placement="bottom-end" />`;
</script>

<svelte:head>
  <title>Toaster — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>Toaster &amp; <code>toaster$</code></h1>

<p>
  <code>BE.Toaster</code> renders active toast notifications using
  <code>@winkintel/bootstrap-svelte</code>'s <code>Toast</code>, backed by the single
  <code>toaster$</code> reactive store. Mount <code>&lt;BE.Toaster /&gt;</code> once in your root
  layout, then call <code>toaster$.add(...)</code> from anywhere in your app.
</p>

<CodeBlock code={layoutSnippet} lang="svelte" class="mb-4" />

<ComponentDoc title="Interactive Toasts" example="ToasterExample" />

<h2>Store API (<code>toaster$</code>)</h2>
<table class="table">
  <thead>
    <tr>
      <th>Member</th>
      <th>Signature / Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>toaster$.add(...)</code></td>
      <td><code>(input: string | ToastInput, options?: ToastOptions) =&gt; string</code></td>
      <td>
        Adds a toast from a message string (<code>toaster$.add('Saved')</code>) or an options
        object (<code>toaster$.add(&#123; message: 'Saved', colorVariant: 'success' &#125;)</code>).
      </td>
    </tr>
    <tr>
      <td><code>toaster$.success</code> / <code>.warning</code> / <code>.danger</code> / <code>.info</code></td>
      <td><code>(message: string, options?: Omit&lt;ToastOptions, 'colorVariant'&gt;) =&gt; string</code></td>
      <td>Shorthand helpers for common Bootstrap variants.</td>
    </tr>
    <tr>
      <td><code>toaster$.dismiss(id)</code> / <code>toaster$.clear()</code></td>
      <td><code>(id: string) =&gt; void</code> / <code>() =&gt; void</code></td>
      <td>Removes one toast by ID or clears all active toasts.</td>
    </tr>
    <tr>
      <td><code>toaster$.toasts</code></td>
      <td><code>ToastItem[]</code> (read-only reactive getter)</td>
      <td>The active toast queue rendered by <code>&lt;BE.Toaster /&gt;</code>.</td>
    </tr>
  </tbody>
</table>

<h2><code>BE.Toaster</code> Props</h2>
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
      <td><code>placement</code></td>
      <td><code>ToastPlacement</code></td>
      <td><code>"bottom-end"</code></td>
      <td>
        Toast container position (<code>'top-start'</code>, <code>'top-center'</code>,
        <code>'top-end'</code>, <code>'middle-start'</code>, <code>'middle-center'</code>,
        <code>'middle-end'</code>, <code>'bottom-start'</code>, <code>'bottom-center'</code>, or
        <code>'bottom-end'</code>).
      </td>
    </tr>
    <tr>
      <td><code>isFixed</code></td>
      <td><code>boolean</code></td>
      <td><code>true</code></td>
      <td>Fixes the toast container to the viewport (<code>position-fixed</code>).</td>
    </tr>
    <tr>
      <td><code>elementRef</code></td>
      <td><code>HTMLDivElement | null</code></td>
      <td><code>null</code></td>
      <td>Bindable reference to the container element.</td>
    </tr>
    <tr>
      <td><code>...rest</code></td>
      <td><code>Toast.ContainerProps</code></td>
      <td>—</td>
      <td>Passed through to <code>Toast.Container</code> (e.g. <code>class</code> or <code>style="--bs-toast-spacing: 1rem"</code>).</td>
    </tr>
  </tbody>
</table>
