<script lang="ts">
  import PropsTable, { type PropDocRow } from "#lib/components/PropsTable.svelte";
  import VariablesTable, { type VariableDocRow } from "#lib/components/VariablesTable.svelte";
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
  import StylesSection from "#lib/components/StylesSection.svelte";

  const props: PropDocRow[] = [
    {
      "prop": "colorVariant",
      "type": "BseBaseVariant",
      "description": "Optional active segment color variant (defaults to primary)."
    },
    {
      "prop": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "Disables all segments in the group."
    },
    {
      "prop": "elementRef",
      "type": "HTMLDivElement | null",
      "default": "null",
      "isBindable": true,
      "description": "Reference to the root <code>.segmented-control</code> element."
    },
    {
      "prop": "isPill",
      "type": "boolean",
      "default": "auto",
      "description": "Applies <code>.rounded-pill</code>. Defaults to <code>true</code> when every item has an <code>icon</code>."
    },
    {
      "prop": "items",
      "type": "SegmentedControlItem<T>[]",
      "isRequired": true,
      "description": "Array of <code>{ label, value, icon?, disabled? }</code> options."
    },
    {
      "prop": "name",
      "type": "string",
      "default": "auto",
      "description": "Radio group <code>name</code> attribute."
    },
    {
      "prop": "size",
      "type": "'sm' | 'lg' | ''",
      "default": "''",
      "description": "Applies Bootstrap <code>btn-sm</code> or <code>btn-lg</code> sizing to segments."
    },
    {
      "prop": "value",
      "type": "T",
      "default": "undefined",
      "isBindable": true,
      "description": "Currently selected option value."
    }
  ];

  const variables: VariableDocRow[] = [
    { name: "$segmented-control-active-bg", kind: "Sass", default: "var(--bs-primary)", description: "Default background color of the active segment." },
    { name: "$segmented-control-active-color", kind: "Sass", default: "$white", description: "Default text/icon color of the active segment." },
    { name: "$segmented-control-bg", kind: "Sass", default: "var(--bse-base-2, var(--bs-tertiary-bg))", description: "Default track background color." },
    { name: "$segmented-control-border-color", kind: "Sass", default: "var(--bse-base-4, var(--bs-border-color))", description: "Default border color around the control." },
    { name: "$segmented-control-color", kind: "Sass", default: "var(--bse-base-i1, var(--bs-body-color))", description: "Default text/icon color of inactive segments." },
    { name: "$segmented-control-hover-bg", kind: "Sass", default: "var(--bse-base-4, var(--bs-secondary-bg))", description: "Default hover background for inactive segments." },
    { name: "--bse-segmented-control-active-bg", kind: "CSS", default: "$segmented-control-active-bg", description: "Runtime override for active segment background." },
    { name: "--bse-segmented-control-active-color", kind: "CSS", default: "$segmented-control-active-color", description: "Runtime override for active segment text/icon color." },
    { name: "--bse-segmented-control-bg", kind: "CSS", default: "$segmented-control-bg", description: "Runtime override for track background." },
    { name: "--bse-segmented-control-border-color", kind: "CSS", default: "$segmented-control-border-color", description: "Runtime override for control border color." },
    { name: "--bse-segmented-control-color", kind: "CSS", default: "$segmented-control-color", description: "Runtime override for inactive segment text/icon color." },
    { name: "--bse-segmented-control-hover-bg", kind: "CSS", default: "$segmented-control-hover-bg", description: "Runtime override for inactive segment hover background." },
  ];
</script>

<svelte:head>
  <title>SegmentedControl — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>SegmentedControl</h1>

<p>
  <code>BeSegmentedControl</code> renders a radio-backed
  <code>.segmented-control</code> group (<code>role="radiogroup"</code>) with
  support for arbitrary bound values, Bootstrap button sizes, and an automatic
  icon-only pill mode when all items provide an <code>icon</code>.
</p>

<ComponentDoc title="Basic SegmentedControl" example="SegmentedControlExample" />

<ComponentDoc title="Icon Pill Variant" example="SegmentedControlIconExample" />

<PropsTable {props} />

<StylesSection partials={["segmented-control"]} />

<VariablesTable {variables} headingLevel="h3" class="mt-4" />
