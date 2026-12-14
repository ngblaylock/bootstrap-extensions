<script lang="ts">
  import PropsTable, { type PropDocRow } from "#lib/components/PropsTable.svelte";
  import VariablesTable, { type VariableDocRow } from "#lib/components/VariablesTable.svelte";
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
  import StylesSection from "#lib/components/StylesSection.svelte";

  const props: PropDocRow[] = [
    {
      "prop": "alt",
      "type": "string",
      "description": "Accessible label (sets <code>role=\"img\"</code> and <code>aria-label</code>; omitted avatars are <code>aria-hidden=\"true\"</code>)."
    },
    {
      "prop": "elementRef",
      "type": "HTMLDivElement | null",
      "default": "null",
      "isBindable": true,
      "description": "Reference to the root wrapper element."
    },
    {
      "prop": "position",
      "type": "string",
      "description": "CSS <code>background-position</code> for non-square images (defaults to <code>--bse-avatar-position</code> / <code>top center</code>)."
    },
    {
      "prop": "size",
      "type": "string | number",
      "default": "48",
      "description": "Width and height of the avatar (numbers become <code>px</code>; strings pass through as CSS lengths)."
    },
    {
      "prop": "src",
      "type": "string",
      "description": "Image source URL rendered over the fallback silhouette."
    }
  ];

  const variables: VariableDocRow[] = [
    { name: "$avatar-bg", kind: "Sass", default: "var(--bse-base-2, var(--bs-tertiary-bg))", description: "Default avatar circle background color." },
    { name: "$avatar-position", kind: "Sass", default: "top center", description: "Default CSS <code>background-position</code> for avatar images." },
    { name: "$avatar-size", kind: "Sass", default: "48px", description: "Default avatar width and height." },
    { name: "--bse-avatar-bg", kind: "CSS", default: "$avatar-bg", description: "Runtime override for avatar background color." },
    { name: "--bse-avatar-position", kind: "CSS", default: "$avatar-position", description: "Runtime override for image <code>background-position</code>." },
    { name: "--bse-avatar-size", kind: "CSS", default: "$avatar-size", description: "Runtime override for avatar size." },
  ];
</script>

<svelte:head>
  <title>Avatar — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>Avatar</h1>

<p>
  <code>BeAvatar</code> renders a circular avatar with a built-in fallback
  silhouette behind <code>src</code>, so missing or failed images still display
  cleanly across light and dark themes.
</p>

<ComponentDoc title="Basic Avatar" example="AvatarExample" />

<PropsTable {props} />

<StylesSection partials={["avatar"]} />

<VariablesTable {variables} headingLevel="h3" class="mt-4" />
