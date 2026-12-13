<script lang="ts">
  import CodeBlock from "#lib/components/CodeBlock.svelte";
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
  import PropsTable, { type PropDocRow } from "#lib/components/PropsTable.svelte";

  const layoutSnippet = `<!-- src/routes/+layout.svelte -->
<BeToaster placement="bottom-end" />`;

  const toasterProps: PropDocRow[] = [
    {
      prop: "elementRef",
      type: "HTMLDivElement | null",
      default: "null",
      isBindable: true,
      description: "Reference to the container element.",
    },
    {
      prop: "isFixed",
      type: "boolean",
      default: "true",
      description: "Fixes the toast container to the viewport (<code>position-fixed</code>).",
    },
    {
      prop: "placement",
      type: "ToastPlacement",
      default: '"bottom-end"',
      description:
        "Toast container position (<code>'top-start'</code>, <code>'top-center'</code>, <code>'top-end'</code>, <code>'middle-start'</code>, <code>'middle-center'</code>, <code>'middle-end'</code>, <code>'bottom-start'</code>, <code>'bottom-center'</code>, or <code>'bottom-end'</code>).",
    },
    {
      prop: "...rest",
      type: "Toast.ContainerProps",
      description: 'Passed through to <code>Toast.Container</code> (e.g. <code>class</code> or <code>style="--bs-toast-spacing: 1rem"</code>).',
    },
  ];
</script>

<svelte:head>
  <title>Toaster — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>Toaster &amp; <code>toaster$</code></h1>

<p>
  <code>BeToaster</code> renders active toast notifications using
  <code>@winkintel/bootstrap-svelte</code>'s <code>Toast</code>, backed by the single
  <code>toaster$</code> reactive store. Mount <code>&lt;BeToaster /&gt;</code> once in your root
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
      <td>The active toast queue rendered by <code>&lt;BeToaster /&gt;</code>.</td>
    </tr>
  </tbody>
</table>

<PropsTable props={toasterProps} title="BeToaster Props" />
