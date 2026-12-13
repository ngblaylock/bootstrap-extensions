<script lang="ts">
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
</script>

<svelte:head>
  <title>Select — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>Select</h1>

<p>
  <code>BeSelect</code> is a native Svelte 5, Bootstrap 5-styled searchable
  single and multi-select component that replaces Slim Select with full keyboard
  accessibility, native <code>isDisabled</code> tab-order handling, light/dark
  theme support, and optional creatable tags.
</p>

<ComponentDoc title="Basic Select" example="SelectBasicExample" />

<ComponentDoc title="Single Select with Search & Groups" example="SelectExample" />

<ComponentDoc title="Multi-Select & Creatable Tags" example="SelectMultipleExample" />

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
      <td><code>options</code></td>
      <td><code>SelectOptionInput&lt;T&gt;[]</code></td>
      <td><em>required</em></td>
      <td>Array of option objects, primitive strings/numbers, or grouped <code>SelectOptionGroup&lt;T&gt;</code> items.</td>
    </tr>
    <tr>
      <td><code>value</code></td>
      <td><code>T | T[]</code> (bindable)</td>
      <td><code>undefined</code></td>
      <td>Selected value (single) or array of values (<code>isMultiple</code>).</td>
    </tr>
    <tr>
      <td><code>isMultiple</code></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
      <td>Enables multi-select chip mode.</td>
    </tr>
    <tr>
      <td><code>isSearchable</code></td>
      <td><code>boolean</code></td>
      <td><code>true</code></td>
      <td>Renders a search input inside the dropdown with substring highlighting.</td>
    </tr>
    <tr>
      <td><code>isClearable</code></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
      <td>Shows a clear (<code>×</code>) button when at least one option is selected.</td>
    </tr>
    <tr>
      <td><code>isCreatable</code></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
      <td>Allows adding new options from the search query via <code>+</code>, <code>Enter</code>, or the empty-state button.</td>
    </tr>
    <tr>
      <td><code>createGroup</code></td>
      <td><code>string</code></td>
      <td>—</td>
      <td>Optional group <code>label</code> where newly created options are added when <code>options</code> uses groups (or set <code>isCreatable: true</code> on a group).</td>
    </tr>
    <tr>
      <td><code>isDisabled</code></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
      <td>Disables the control and removes it from keyboard focus order.</td>
    </tr>
    <tr>
      <td><code>size</code></td>
      <td><code>'sm' | 'lg' | ''</code></td>
      <td><code>''</code></td>
      <td>Applies Bootstrap <code>form-select-sm</code> or <code>form-select-lg</code> sizing.</td>
    </tr>
    <tr>
      <td><code>colorVariant</code></td>
      <td><code>BseBaseVariant</code></td>
      <td>—</td>
      <td>Overrides the multi-select chip background/text color.</td>
    </tr>
    <tr>
      <td><code>maxSelected</code></td>
      <td><code>number</code></td>
      <td>—</td>
      <td>Limits how many options can be selected in multi-select mode.</td>
    </tr>
    <tr>
      <td><code>openDirection</code></td>
      <td><code>'auto' | 'above' | 'below'</code></td>
      <td><code>'auto'</code></td>
      <td>Controls dropdown placement or auto-flips based on viewport space.</td>
    </tr>
    <tr>
      <td><code>positionStrategy</code></td>
      <td><code>'absolute' | 'fixed'</code></td>
      <td><code>'absolute'</code></td>
      <td>Use <code>'fixed'</code> to escape <code>overflow: hidden</code> containers like cards or modals.</td>
    </tr>
    <tr>
      <td><code>oncreate</code></td>
      <td><code>(query: string) =&gt; ...</code></td>
      <td>—</td>
      <td>Custom handler when creating an option in <code>isCreatable</code> mode.</td>
    </tr>
    <tr>
      <td><code>onsearch</code></td>
      <td><code>(query: string) =&gt; void</code></td>
      <td>—</td>
      <td>Callback for async/external filtering when search input changes.</td>
    </tr>
    <tr>
      <td><code>optionSnippet</code> / <code>valueSnippet</code> / <code>emptySnippet</code></td>
      <td><code>Snippet</code></td>
      <td>—</td>
      <td>Custom rendering snippets for option rows, selected values/chips, and empty states.</td>
    </tr>
  </tbody>
</table>
