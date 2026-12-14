<script lang="ts">
  import PropsTable, { type PropDocRow } from "#lib/components/PropsTable.svelte";
  import VariablesTable, { type VariableDocRow } from "#lib/components/VariablesTable.svelte";
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
  import StylesSection from "#lib/components/StylesSection.svelte";

  const props: PropDocRow[] = [
    {
      "prop": "colorVariant",
      "type": "BseButtonVariant",
      "description": "Bootstrap, <code>base-*</code>, <code>outline-base-*</code>, <code>contrast</code>, or custom theme variant."
    },
    {
      "prop": "icon",
      "type": "BseIcon",
      "description": "Iconify icon name or object. Applies <code>.btn-icon</code> when used without text."
    },
    {
      "prop": "iconLeft",
      "type": "BseIcon",
      "description": "Leading Iconify icon with <code>.btn-inner-icon</code> spacing."
    },
    {
      "prop": "iconRight",
      "type": "BseIcon",
      "description": "Trailing Iconify icon with <code>.btn-inner-icon</code> spacing."
    },
    {
      "prop": "loading",
      "type": "boolean | 'border' | 'grow'",
      "default": "false",
      "description": "Sets <code>data-bse-loading</code>, <code>disabled</code>, and <code>aria-busy=\"true\"</code>."
    },
    {
      "prop": "...rest",
      "type": "ButtonRootProps",
      "description": "All standard WinkIntel <code>Button</code> props (<code>size</code>, <code>href</code>, <code>type</code>, <code>bind:value</code>, <code>bind:elementRef</code>)."
    }
  ];

  const variables: VariableDocRow[] = [
    { name: "$btn-loading-spinner-border-width", kind: "Sass", default: "$spinner-border-width-sm", description: "Default border thickness for the loading spinner." },
    { name: "$btn-loading-spinner-size", kind: "Sass", default: "1em", description: "Default width and height of the loading spinner." },
    { name: "$btn-loading-spinner-speed", kind: "Sass", default: "$spinner-animation-speed", description: "Default animation duration for the loading spinner." },
    { name: "$btn-loading-text-opacity", kind: "Sass", default: "20%", description: "Default opacity of button content while loading." },
    { name: "--bse-btn-loading-spinner-border-width", kind: "CSS", default: "$btn-loading-spinner-border-width", description: "Runtime override for loading spinner border width." },
    { name: "--bse-btn-loading-spinner-size", kind: "CSS", default: "$btn-loading-spinner-size", description: "Runtime override for loading spinner size." },
    { name: "--bse-btn-loading-spinner-speed", kind: "CSS", default: "$btn-loading-spinner-speed", description: "Runtime override for loading spinner animation speed." },
    { name: "--bse-btn-loading-text-opacity", kind: "CSS", default: "$btn-loading-text-opacity", description: "Runtime override for button content opacity while loading." },
  ];
</script>

<svelte:head>
  <title>Button — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>Button</h1>

<p>
  <code>BeButton</code> wraps <code>@winkintel/bootstrap-svelte</code>'s <code>Button</code> with
  widened <code>colorVariant</code> types, <code>@iconify/svelte</code> icon props, and the native
  CSS <code>data-bse-loading</code> spinner state (automatically disabling and setting
  <code>aria-busy="true"</code> while loading).
</p>

<ComponentDoc title="BButton vs. BeButton" example="ButtonComparison">
  {#snippet children()}
    <p class="mb-0">
      Both approaches work identically with BSE themes and loading styles. Use
      <code>BButton</code> with HTML attributes directly, or <code>BeButton</code> for shorthand props.
    </p>
  {/snippet}
</ComponentDoc>

<ComponentDoc title="Loading States (border &amp; grow)" example="ButtonLoading" />

<ComponentDoc title="Interactive Loading Toggle" example="ButtonLoadingInteractive" />

<ComponentDoc title="Icons &amp; Sizes" example="ButtonIcons">
  {#snippet children()}
    <p class="mb-0">
      <code>BeButton</code> uses <code>@iconify/svelte</code>, so you can mix any popular icon set
      such as Material Design Icons (<code>mdi:*</code>), Bootstrap Icons (<code>bi:*</code>), or
      Font Awesome (<code>fa6-solid:*</code>).
    </p>
  {/snippet}
</ComponentDoc>

<PropsTable {props} />

<StylesSection partials={["icon-buttons", "btn-loading", "btn-contrast", "base-theme"]} />

<VariablesTable {variables} headingLevel="h3" class="mt-4" />
