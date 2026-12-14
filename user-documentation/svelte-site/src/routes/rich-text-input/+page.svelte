<script lang="ts">
  import PropsTable, { type PropDocRow } from "#lib/components/PropsTable.svelte";
  import VariablesTable, { type VariableDocRow } from "#lib/components/VariablesTable.svelte";
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
  import StylesSection from "#lib/components/StylesSection.svelte";

  const props: PropDocRow[] = [
    {
      "prop": "elementRef",
      "type": "HTMLDivElement | null",
      "default": "null",
      "isBindable": true,
      "description": "Reference to the root <code>.bse-rich-text-input</code> element."
    },
    {
      "prop": "format",
      "type": "'html' | 'json'",
      "default": "'html'",
      "description": "Controls whether <code>value</code> emits HTML strings or TipTap JSON documents."
    },
    {
      "prop": "icons",
      "type": "RichTextInputIcons",
      "default": "mdi:* defaults",
      "description": "Optional object overriding any toolbar button's Iconify icon (<code>bold</code>, <code>italic</code>, <code>underline</code>, <code>strike</code>, <code>bulletList</code>, <code>orderedList</code>, <code>blockquote</code>, <code>highlight</code>, <code>link</code>, <code>undo</code>, <code>redo</code>)."
    },
    {
      "prop": "isDisabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables editing and toolbar controls."
    },
    {
      "prop": "isInvalid",
      "type": "boolean",
      "default": "false",
      "description": "Applies Bootstrap invalid state class (<code>.is-invalid</code>)."
    },
    {
      "prop": "isValid",
      "type": "boolean",
      "default": "false",
      "description": "Applies Bootstrap valid state class (<code>.is-valid</code>)."
    },
    {
      "prop": "maxHeight",
      "type": "string",
      "default": "60vh",
      "description": "Sets <code>--bse-rich-text-max-height</code>."
    },
    {
      "prop": "minHeight",
      "type": "string",
      "default": "200px",
      "description": "Sets <code>--bse-rich-text-min-height</code>."
    },
    {
      "prop": "name",
      "type": "string",
      "description": "Hidden input name for native HTML form submission."
    },
    {
      "prop": "placeholder",
      "type": "string",
      "default": "\"\"",
      "description": "Placeholder text shown when the editor is empty."
    },
    {
      "prop": "required",
      "type": "boolean",
      "default": "false",
      "description": "Hidden input required attribute for native HTML form validation."
    },
    {
      "prop": "value",
      "type": "string | TipTapJsonNode | null",
      "default": "\"\"",
      "isBindable": true,
      "description": "Editor content in HTML or TipTap JSON format."
    }
  ];

  const variables: VariableDocRow[] = [
    { name: "$rich-text-max-height", kind: "Sass", default: "60vh", description: "Default maximum height for the scrollable editor content." },
    { name: "$rich-text-min-height", kind: "Sass", default: "200px", description: "Default minimum height for the editor content area." },
    { name: "$rich-text-toolbar-bg", kind: "Sass", default: "var(--bse-base-2, var(--bs-tertiary-bg))", description: "Default background color for the formatting toolbar." },
    { name: "--bse-rich-text-max-height", kind: "CSS", default: "$rich-text-max-height", description: "Runtime override for editor maximum height." },
    { name: "--bse-rich-text-min-height", kind: "CSS", default: "$rich-text-min-height", description: "Runtime override for editor minimum height." },
    { name: "--bse-rich-text-toolbar-bg", kind: "CSS", default: "$rich-text-toolbar-bg", description: "Runtime override for toolbar background color." },
  ];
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

<PropsTable {props} />

<StylesSection partials={["rich-text-input"]} />

<VariablesTable {variables} headingLevel="h3" class="mt-4" />
