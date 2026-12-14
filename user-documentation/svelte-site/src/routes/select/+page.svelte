<script lang="ts">
  import PropsTable, { type PropDocRow } from "#lib/components/PropsTable.svelte";
  import VariablesTable, { type VariableDocRow } from "#lib/components/VariablesTable.svelte";
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
  import StylesSection from "#lib/components/StylesSection.svelte";

  const props: PropDocRow[] = [
    {
      "prop": "colorVariant",
      "type": "BseBaseVariant",
      "description": "Overrides the multi-select chip background/text color."
    },
    {
      "prop": "createGroup",
      "type": "string",
      "description": "Optional group <code>label</code> where newly created options are added when <code>options</code> uses groups (or set <code>isCreatable: true</code> on a group)."
    },
    {
      "prop": "emptySnippet",
      "type": "Snippet<[{ query: string }]>",
      "description": "Custom snippet for empty/no-results states. Exposes: <code>query</code> (<code>string</code>) current search input value."
    },
    {
      "prop": "isClearable",
      "type": "boolean",
      "default": "false",
      "description": "Shows a clear (<code>×</code>) button when at least one option is selected."
    },
    {
      "prop": "isCreatable",
      "type": "boolean",
      "default": "false",
      "description": "Allows adding new options from the search query via <code>+</code>, <code>Enter</code>, or the empty-state button."
    },
    {
      "prop": "isDisabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables the control and removes it from keyboard focus order."
    },
    {
      "prop": "isMultiple",
      "type": "boolean",
      "default": "false",
      "description": "Enables multi-select chip mode."
    },
    {
      "prop": "isSearchable",
      "type": "boolean",
      "default": "true",
      "description": "Renders a search input inside the dropdown with substring highlighting."
    },
    {
      "prop": "maxSelected",
      "type": "number",
      "description": "Limits how many options can be selected in multi-select mode."
    },
    {
      "prop": "oncreate",
      "type": "(query: string) => ...",
      "description": "Custom handler when creating an option in <code>isCreatable</code> mode."
    },
    {
      "prop": "onsearch",
      "type": "(query: string) => void",
      "description": "Callback for async/external filtering when search input changes."
    },
    {
      "prop": "openDirection",
      "type": "'auto' | 'above' | 'below'",
      "default": "'auto'",
      "description": "Controls dropdown placement or auto-flips based on viewport space."
    },
    {
      "prop": "options",
      "type": "SelectOptionInput<T>[]",
      "isRequired": true,
      "description": "Array of option objects, primitive strings/numbers, or grouped <code>SelectOptionGroup<T></code> items."
    },
    {
      "prop": "optionSnippet",
      "type": "Snippet<[{ option: SelectOption<T>; isSelected: boolean; isHighlighted: boolean }]>",
      "description": "Custom snippet for rendering each option row. Exposes: <code>option</code> (<code>SelectOption&lt;T&gt;</code>) option object, <code>isSelected</code> (<code>boolean</code>) selection state, and <code>isHighlighted</code> (<code>boolean</code>) keyboard-focus state."
    },
    {
      "prop": "positionStrategy",
      "type": "'absolute' | 'fixed'",
      "default": "'absolute'",
      "description": "Use <code>'fixed'</code> to escape <code>overflow: hidden</code> containers like cards or modals."
    },
    {
      "prop": "size",
      "type": "'sm' | 'lg' | ''",
      "default": "''",
      "description": "Applies Bootstrap <code>form-select-sm</code> or <code>form-select-lg</code> sizing."
    },
    {
      "prop": "value",
      "type": "T | T[]",
      "default": "undefined",
      "isBindable": true,
      "description": "Selected value (single) or array of values (<code>isMultiple</code>)."
    },
    {
      "prop": "valueSnippet",
      "type": "Snippet<[{ option: SelectOption<T> }]>",
      "description": "Custom snippet for rendering selected values/chips. Exposes: <code>option</code> (<code>SelectOption&lt;T&gt;</code>) selected option object."
    }
  ];

  const variables: VariableDocRow[] = [
    { name: "$select-animation-timing", kind: "Sass", default: "0.2s", description: "Default transition duration for dropdown/chip animations." },
    { name: "$select-chip-bg", kind: "Sass", default: "var(--bs-primary)", description: "Default background color of multi-select chips." },
    { name: "$select-chip-color", kind: "Sass", default: "$white", description: "Default text color of multi-select chips." },
    { name: "$select-chip-gap", kind: "Sass", default: "6px", description: "Default spacing between multi-select chips." },
    { name: "$select-max-height", kind: "Sass", default: "300px", description: "Default max-height of the dropdown menu." },
    { name: "$select-z-index", kind: "Sass", default: "1055", description: "Default <code>z-index</code> of the open dropdown menu." },
    { name: "--bse-deselect-size", kind: "CSS", default: "0.5em", description: "Size of the clear/chip-remove icon." },
    { name: "--bse-select-animation-timing", kind: "CSS", default: "$select-animation-timing", description: "Runtime override for transition duration." },
    { name: "--bse-select-chip-bg", kind: "CSS", default: "$select-chip-bg", description: "Runtime override for multi-select chip background." },
    { name: "--bse-select-chip-color", kind: "CSS", default: "$select-chip-color", description: "Runtime override for multi-select chip text color." },
    { name: "--bse-select-chip-gap", kind: "CSS", default: "$select-chip-gap", description: "Runtime override for gap between multi-select chips." },
    { name: "--bse-select-deselect-img", kind: "CSS", description: "Encoded SVG mask/background image for the chip remove button." },
    { name: "--bse-select-max-height", kind: "CSS", default: "$select-max-height", description: "Runtime override for dropdown max-height." },
    { name: "--bse-select-z-index", kind: "CSS", default: "$select-z-index", description: "Runtime override for dropdown <code>z-index</code>." },
  ];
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

<PropsTable {props} />

<StylesSection partials={["select"]} />

<VariablesTable {variables} headingLevel="h3" class="mt-4" />
