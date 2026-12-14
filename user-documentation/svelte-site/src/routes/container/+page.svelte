<script lang="ts">
  import PropsTable, { type PropDocRow } from "#lib/components/PropsTable.svelte";
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
  import StylesSection from "#lib/components/StylesSection.svelte";

  const props: PropDocRow[] = [
    {
      "prop": "maxBreakpoint",
      "type": "'sm' | 'md' | 'lg' | 'xl' | 'xxl' | (string & {})",
      "description": "Caps container <code>max-width</code> using <code>.container-max-<bp></code>."
    },
    {
      "prop": "...rest",
      "type": "ContainerRootProps",
      "description": "All standard WinkIntel <code>Container</code> props (<code>isFluid</code>, <code>breakpoint</code>, <code>elementType</code>, <code>bind:elementRef</code>)."
    }
  ];
</script>

<svelte:head>
  <title>Container — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>Container</h1>

<p>
  <code>BeContainer</code> wraps <code>@winkintel/bootstrap-svelte</code>'s <code>Container</code>
  and adds <code>maxBreakpoint</code>, mapping to the Bootstrap Extensions
  <code>.container-max-&lt;bp&gt;</code> utility classes.
</p>

<ComponentDoc title="BContainer vs. BeContainer" example="ContainerComparison" />

<PropsTable {props} />

<StylesSection partials={["container-max-widths"]} />
