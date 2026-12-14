<script lang="ts">
  import PropsTable, { type PropDocRow } from "#lib/components/PropsTable.svelte";
  import VariablesTable, { type VariableDocRow } from "#lib/components/VariablesTable.svelte";
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
  import StylesSection from "#lib/components/StylesSection.svelte";

  const props: PropDocRow[] = [
    {
      "prop": "children",
      "type": "Snippet",
      "description": "Main page content rendered beside the sidebar."
    },
    {
      "prop": "closeButton",
      "type": "Snippet<[{ close: () => void }]>",
      "description": "Custom snippet overriding the default Bootstrap <code>CloseButton</code> inside the mobile offcanvas. Exposes: <code>close</code> (<code>() =&gt; void</code>) function to close the drawer."
    },
    {
      "prop": "colorScheme",
      "type": "'light' | 'dark'",
      "default": "auto",
      "description": "Sets <code>data-bs-theme</code> on <code>.side-nav</code> and its mobile offcanvas (auto-inferred as <code>'dark'</code> for dark variants)."
    },
    {
      "prop": "colorVariant",
      "type": "BseBaseVariant",
      "description": "Bootstrap or BSE surface variant (e.g. <code>'primary'</code>, <code>'dark'</code>, <code>'danger'</code>, <code>'body-tertiary'</code>)."
    },
    {
      "prop": "elementRef",
      "type": "HTMLDivElement | null",
      "default": "null",
      "isBindable": true,
      "description": "Reference to the root <code>.side-nav-container</code> element."
    },
    {
      "prop": "expandBreakpoint",
      "type": "'sm' | 'md' | 'lg' | 'xl' | 'xxl'",
      "default": "'lg'",
      "description": "Breakpoint at which the offcanvas becomes an inline sticky sidebar."
    },
    {
      "prop": "header",
      "type": "string | Snippet",
      "description": "Sidebar header text or custom snippet."
    },
    {
      "prop": "isOpen",
      "type": "boolean",
      "default": "false",
      "isBindable": true,
      "description": "Controls mobile offcanvas drawer visibility."
    },
    {
      "prop": "navContent",
      "type": "Snippet",
      "description": "Content rendered inside the sidebar / mobile offcanvas drawer."
    },
    {
      "prop": "offcanvasHeader",
      "type": "string | Snippet | false",
      "default": "header",
      "description": "Content beside the mobile offcanvas close button (defaults to <code>header</code>; pass <code>false</code> to omit)."
    },
    {
      "prop": "toggler",
      "type": "Snippet<[{ toggle: () => void; isOpen: boolean }]>",
      "description": "Custom snippet overriding the default Bootstrap <code>.navbar-toggler</code> button. Exposes: <code>toggle</code> (<code>() =&gt; void</code>) toggle handler and <code>isOpen</code> (<code>boolean</code>) current drawer state."
    },
    {
      "prop": "tools",
      "type": "Snippet",
      "description": "Optional right-aligned actions in <code>.side-nav-toolbar</code>."
    },
    {
      "prop": "topOffset",
      "type": "string",
      "description": "Top offset (e.g. <code>'56px'</code>) when placed below a sticky navbar."
    }
  ];

  const variables: VariableDocRow[] = [
    { name: "$side-nav-bg", kind: "Sass", default: "var(--bse-base-2, var(--bs-tertiary-bg))", description: "Default sidebar / offcanvas background color." },
    { name: "$side-nav-width", kind: "Sass", default: "$offcanvas-horizontal-width", description: "Default width of the sidebar and offcanvas drawer." },
    { name: "--bse-side-nav-bg", kind: "CSS", default: "$side-nav-bg", description: "Runtime override for sidebar background color." },
    { name: "--bse-side-nav-top-offset", kind: "CSS", default: "0px", description: "Top offset below a sticky navbar (also falls back to <code>--bse-navbar-offset</code>)." },
    { name: "--bse-side-nav-width", kind: "CSS", default: "$side-nav-width", description: "Runtime override for sidebar width." },
  ];
</script>

<svelte:head>
  <title>SideNav — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>SideNav</h1>

<p>
  <code>BeSideNav</code> pairs a mobile toolbar + Bootstrap
  <code>Offcanvas</code> drawer with a sticky, independently scrolling desktop
  sidebar. It works standalone, below a sticky <code>BNavbar</code> (via
  <code>topOffset</code> or <code>--bse-navbar-offset</code>), or nested inside
  <code>BeAppNav</code>.
</p>

<ComponentDoc title="Basic SideNav" example="SideNavExample" />

<PropsTable {props} />

<StylesSection partials={["side-nav"]} />

<VariablesTable {variables} headingLevel="h3" class="mt-4" />
