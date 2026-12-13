<script lang="ts">
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
</script>

<svelte:head>
  <title>RichTextInput — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>RichTextInput</h1>

<p>
  <code>BeRichTextInput</code> is an optional-peer Bootstrap 5 wrapper around
  <a href="https://tiptap.dev/" target="_blank" rel="noopener">TipTap</a>
  isolated on <code>@ngblaylock/bootstrap-extensions/svelte/RichTextInput</code>
  so apps that do not use TipTap never install or bundle it.
</p>

<div class="alert alert-info">
  <strong>Optional Peer Dependencies:</strong> Install
  <code>@tiptap/core @tiptap/starter-kit @tiptap/extension-highlight @tiptap/extensions</code>
  in apps that use <code>BeRichTextInput</code>.
</div>

<ComponentDoc title="HTML Mode (Default)" example="RichTextInputExample" />

<ComponentDoc title="TipTap JSON Mode & Custom Icons" example="RichTextInputJsonExample" />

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
      <td><code>value</code></td>
      <td><code>string | TipTapJsonNode | null</code> (bindable)</td>
      <td><code>""</code></td>
      <td>Editor content in HTML or TipTap JSON format.</td>
    </tr>
    <tr>
      <td><code>format</code></td>
      <td><code>'html' | 'json'</code></td>
      <td><code>'html'</code></td>
      <td>Controls whether <code>value</code> emits HTML strings or TipTap JSON documents.</td>
    </tr>
    <tr>
      <td><code>icons</code></td>
      <td><code>RichTextInputIcons</code></td>
      <td><code>mdi:*</code> defaults</td>
      <td>Optional object overriding any toolbar button's Iconify icon (<code>bold</code>, <code>italic</code>, <code>underline</code>, <code>strike</code>, <code>bulletList</code>, <code>orderedList</code>, <code>blockquote</code>, <code>highlight</code>, <code>link</code>, <code>undo</code>, <code>redo</code>).</td>
    </tr>
    <tr>
      <td><code>placeholder</code></td>
      <td><code>string</code></td>
      <td><code>""</code></td>
      <td>Placeholder text shown when the editor is empty.</td>
    </tr>
    <tr>
      <td><code>isDisabled</code></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
      <td>Disables editing and toolbar controls.</td>
    </tr>
    <tr>
      <td><code>isValid</code> / <code>isInvalid</code></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
      <td>Applies Bootstrap validation classes.</td>
    </tr>
    <tr>
      <td><code>minHeight</code> / <code>maxHeight</code></td>
      <td><code>string</code></td>
      <td><code>200px</code> / <code>60vh</code></td>
      <td>Sets <code>--bse-rich-text-min-height</code> and <code>--bse-rich-text-max-height</code>.</td>
    </tr>
    <tr>
      <td><code>name</code> / <code>required</code></td>
      <td><code>string</code> / <code>boolean</code></td>
      <td>— / <code>false</code></td>
      <td>Hidden input integration for native HTML forms and validation.</td>
    </tr>
    <tr>
      <td><code>elementRef</code></td>
      <td><code>HTMLDivElement | null</code> (bindable)</td>
      <td><code>null</code></td>
      <td>Reference to the root <code>.bse-rich-text-input</code> element.</td>
    </tr>
  </tbody>
</table>
