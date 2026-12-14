<script lang="ts">
  import PropsTable, { type PropDocRow } from "#lib/components/PropsTable.svelte";
  import VariablesTable, { type VariableDocRow } from "#lib/components/VariablesTable.svelte";
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
  import StylesSection from "#lib/components/StylesSection.svelte";

  const props: PropDocRow[] = [
    {
      "prop": "animation",
      "type": "number",
      "default": "150",
      "description": "SortableJS reorder animation duration in milliseconds."
    },
    {
      "prop": "children",
      "type": "Snippet<[item: T, index: number]>",
      "description": "Custom card body snippet. Exposes: <code>item</code> (<code>T</code>) item data and <code>index</code> (<code>number</code>) zero-based item index."
    },
    {
      "prop": "colorVariant",
      "type": "BseBaseVariant",
      "description": "Optional Bootstrap or BSE surface variant applied to each card (defaults to standard <code>.card</code> styling)."
    },
    {
      "prop": "elementRef",
      "type": "HTMLDivElement | null",
      "default": "null",
      "isBindable": true,
      "description": "Reference to the root <code>.bse-sortable-cards</code> element."
    },
    {
      "prop": "handleIcon",
      "type": "BseIcon",
      "default": "'mdi:drag-vertical'",
      "description": "Iconify icon rendered inside the drag handle."
    },
    {
      "prop": "isDisabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables drag-and-drop reordering."
    },
    {
      "prop": "items",
      "type": "T[]",
      "isBindable": true,
      "isRequired": true,
      "description": "Array of items rendered as draggable cards."
    },
    {
      "prop": "onchange",
      "type": "(items: T[]) => void",
      "description": "Callback fired after items are reordered."
    }
  ];

  const variables: VariableDocRow[] = [
    { name: "$sortable-handle-bg", kind: "Sass", default: "var(--bse-base-3, var(--bs-secondary-bg))", description: "Default background color of the drag handle strip." },
    { name: "--bse-sortable-handle-bg", kind: "CSS", default: "$sortable-handle-bg", description: "Runtime override for the drag handle background color." },
  ];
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

<PropsTable {props} />

<StylesSection partials={["sortable-cards"]} />

<VariablesTable {variables} headingLevel="h3" class="mt-4" />
