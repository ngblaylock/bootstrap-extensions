<script lang="ts">
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
  import StylesSection from "#lib/components/StylesSection.svelte";
  import PropsTable, { type PropDocRow } from "#lib/components/PropsTable.svelte";
  import VariablesTable, { type VariableDocRow } from "#lib/components/VariablesTable.svelte";

  const devNoteProps: PropDocRow[] = [
    {
      prop: "elementRef",
      type: "HTMLDivElement | null",
      default: "null",
      isBindable: true,
      description: "Reference to the root note element.",
    },
    {
      prop: "icon",
      type: "BseIcon | false",
      default: '"mdi:tools"',
      description: "Leading Iconify icon in the header, or <code>false</code> to hide it.",
    },
    {
      prop: "isShown",
      type: "boolean",
      default: "import.meta.env.DEV",
      description: "Controls whether the note is rendered.",
    },
    {
      prop: "title",
      type: "string",
      default: '"Dev Note"',
      description: "Header label rendered via <code>--bse-dev-note-title</code>.",
    },
  ];

  const debugProps: PropDocRow[] = [
    {
      prop: "darkShikiTheme",
      type: "BundledTheme | (string & {})",
      default: '"github-dark"',
      description: 'Shiki theme used under <code>[data-bs-theme="dark"]</code>.',
    },
    {
      prop: "data",
      type: "unknown",
      isRequired: true,
      description: "Value to serialize and highlight.",
    },
    {
      prop: "elementRef",
      type: "HTMLDivElement | null",
      default: "null",
      isBindable: true,
      description: "Reference to the root element.",
    },
    {
      prop: "icon",
      type: "BseIcon | false",
      default: '"mdi:bug-outline"',
      description: "Leading Iconify icon in the header, or <code>false</code> to hide it.",
    },
    {
      prop: "isShown",
      type: "boolean",
      default: "import.meta.env.DEV",
      description: "Controls whether the debug card is rendered.",
    },
    {
      prop: "maxHeight",
      type: "string",
      default: '"300px"',
      description: "Maximum height of the scrollable preview area.",
    },
    {
      prop: "shikiTheme",
      type: "BundledTheme | (string & {})",
      default: '"github-light"',
      description: "Light-mode Shiki theme (or single theme across both modes when <code>darkShikiTheme</code> is omitted).",
    },
    {
      prop: "title",
      type: "string",
      default: '"Debug"',
      description: "Header label shown in the top-left of the card.",
    },
  ];

  const devToolbarProps: PropDocRow[] = [
    {
      prop: "children",
      type: "Snippet",
      description: "Extra custom controls rendered alongside <code>links</code>.",
    },
    {
      prop: "elementRef",
      type: "HTMLDivElement | null",
      default: "null",
      isBindable: true,
      description: "Reference to the root toolbar element.",
    },
    {
      prop: "hasMqHelper",
      type: "boolean",
      default: "true",
      description: "Renders <code>&lt;BeDevMqHelper /&gt;</code> when the toolbar is visible.",
    },
    {
      prop: "isCollapsible",
      type: "boolean",
      default: "true",
      description: "Collapses the toolbar into a slim hover/focus strip at the top of the viewport.",
    },
    {
      prop: "isShown",
      type: "boolean",
      default: "import.meta.env.DEV",
      description: "Controls whether the toolbar is rendered.",
    },
    {
      prop: "isSticky",
      type: "boolean",
      default: "true",
      description: "Sticks the toolbar to the top edge of the viewport.",
    },
    {
      prop: "links",
      type: "DevToolbarLink[]",
      default: "[]",
      description: "Quick links rendered as small buttons on the right side.",
    },
    {
      prop: "offset",
      type: "string | false",
      default: '"16px"',
      description: "Sets <code>--dev-toolbar-offset</code> on <code>body</code>, or <code>false</code> to skip.",
    },
    {
      prop: "title",
      type: "string | Snippet",
      default: '"Development"',
      description: "Label or custom snippet on the left side of the toolbar.",
    },
    {
      prop: "zIndex",
      type: "number",
      default: "1030",
      description: "CSS <code>z-index</code> applied when sticky or layered above content.",
    },
  ];

  const devMqHelperProps: PropDocRow[] = [
    {
      prop: "elementRef",
      type: "HTMLDivElement | null",
      default: "null",
      isBindable: true,
      description: "Reference to the root helper element.",
    },
    {
      prop: "isShown",
      type: "boolean",
      default: "import.meta.env.DEV",
      description: "Controls whether the breakpoint badge is rendered.",
    },
  ];

  const variables: VariableDocRow[] = [
    { name: "$dev", kind: "Sass", default: "$red", description: "Primary accent color used for dev tool borders and highlights." },
    { name: "$dev-note-text", kind: "Sass", default: '"Dev Note"', description: "Default header label for <code>DevNote</code>." },
    { name: "$dev-secondary", kind: "Sass", default: "shade-color($dev, 50%)", description: "Secondary accent color for dev tool surfaces." },
    { name: "$dev-toolbar-height", kind: "Sass", default: "$spacer", description: "Base height unit for <code>DevToolbar</code>." },
    { name: "--bse-dev", kind: "CSS", default: "$dev", description: "Runtime override for the primary dev accent color." },
    { name: "--bse-dev-note-title", kind: "CSS", default: "$dev-note-text", description: "Runtime override for the <code>DevNote</code> header label." },
    { name: "--bse-dev-rgb", kind: "CSS", default: "to-rgb($dev)", description: "RGB channel triplet for alpha-blended dev accent styles." },
    { name: "--bse-dev-secondary", kind: "CSS", default: "$dev-secondary", description: "Runtime override for the secondary dev accent color." },
    { name: "--bse-dev-secondary-rgb", kind: "CSS", default: "to-rgb($dev-secondary)", description: "RGB channel triplet for alpha-blended secondary dev styles." },
    { name: "--dev-toolbar-offset", kind: "CSS", default: "16px", description: "Body offset set by <code>DevToolbar</code> when <code>offset</code> is enabled." },
  ];
</script>

<svelte:head>
  <title>Dev Tools — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>Development Tools</h1>

<p>
  Svelte 5 helpers for <code>DevNote</code>, <code>Debug</code>, <code>DevToolbar</code>, and
  <code>DevMqHelper</code>. Each component defaults <code>isShown</code> to
  <code>import.meta.env.DEV</code> (avoiding SvelteKit-specific <code>$app/env</code> imports so they
  work across SvelteKit 2, SvelteKit 3, and plain Vite).
</p>

<h2>DevNote (<code>BeDevNote</code>)</h2>
<ComponentDoc example="DevNoteExample" />
<PropsTable props={devNoteProps} headingTag="h3" class="mb-5" />

<h2>Debug (<code>BeDebug</code>)</h2>
<ComponentDoc example="DebugExample">
  {#snippet children()}
    <p class="mb-0">
      Inspects any value with <strong>Shiki</strong> JSON syntax highlighting synced with
      Bootstrap's light/dark theme. Install optional peer dependency <code>shiki</code> when using
      <code>BeDebug</code> — per-component subpath rewriting ensures apps that don't use
      <code>Debug</code> never bundle Shiki.
    </p>
  {/snippet}
</ComponentDoc>
<PropsTable props={debugProps} headingTag="h3" class="mb-5" />

<h2>DevToolbar (<code>BeDevToolbar</code>)</h2>
<ComponentDoc example="DevToolbarExample">
  {#snippet children()}
    <p class="mb-0">
      Renders inline here with <code>isCollapsible=&#123;false&#125;</code> and
      <code>isSticky=&#123;false&#125;</code>. The collapsible sticky bar at the very top of this page
      shows the default configuration.
    </p>
  {/snippet}
</ComponentDoc>
<PropsTable props={devToolbarProps} headingTag="h3" class="mb-5" />

<h2>DevMqHelper (<code>BeDevMqHelper</code>)</h2>
<ComponentDoc example="DevMqHelperExample" />
<PropsTable props={devMqHelperProps} headingTag="h3" />

<StylesSection partials={["dev-tools"]} />

<VariablesTable {variables} headingLevel="h3" class="mt-4" />
