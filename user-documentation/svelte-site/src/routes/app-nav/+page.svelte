<script lang="ts">
  import PropsTable, { type PropDocRow } from "#lib/components/PropsTable.svelte";
  import VariablesTable, { type VariableDocRow } from "#lib/components/VariablesTable.svelte";
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
  import StylesSection from "#lib/components/StylesSection.svelte";

  const props: PropDocRow[] = [
    {
      "prop": "children",
      "type": "Snippet",
      "description": "Main page content rendered inside <code>.app-nav-main</code>."
    },
    {
      "prop": "colorScheme",
      "type": "'light' | 'dark'",
      "default": "auto",
      "description": "Sets <code>data-bs-theme</code> on <code>.app-nav</code> (auto-inferred as <code>'dark'</code> for dark surfaces)."
    },
    {
      "prop": "colorVariant",
      "type": "BseBaseVariant",
      "description": "Bootstrap or BSE surface variant (e.g. <code>'primary'</code>, <code>'dark'</code>, <code>'body-tertiary'</code>)."
    },
    {
      "prop": "elementRef",
      "type": "HTMLDivElement | null",
      "default": "null",
      "isBindable": true,
      "description": "Reference to the root <code>.app-nav-container</code> element."
    },
    {
      "prop": "isCollapsible",
      "type": "boolean",
      "default": "true",
      "description": "Shows the expand/collapse toggle button on <code>xl+</code> viewports."
    },
    {
      "prop": "isExpanded",
      "type": "boolean",
      "default": "false",
      "isBindable": true,
      "description": "Controls whether the desktop rail is expanded."
    },
    {
      "prop": "navContent",
      "type": "Snippet",
      "description": "Custom snippet replacing the default <code>navItems</code> markup inside <code>.app-nav</code>."
    },
    {
      "prop": "navItems",
      "type": "AppNavItems",
      "description": "Data-driven <code>brand</code> and <code>links</code> configuration."
    },
    {
      "prop": "topOffset",
      "type": "string",
      "description": "Top offset (e.g. <code>'56px'</code>) when placed below a sticky navbar."
    }
  ];

  const variables: VariableDocRow[] = [
    { name: "$app-nav-active-bg", kind: "Sass", default: "color-mix(in srgb, currentColor 14%, transparent)", description: "Default background for active navigation links." },
    { name: "$app-nav-bg", kind: "Sass", default: "var(--bs-primary)", description: "Default rail / bottom bar background color." },
    { name: "$app-nav-color", kind: "Sass", default: "$white", description: "Default foreground text and icon color." },
    { name: "$app-nav-expanded-width", kind: "Sass", default: "276px", description: "Default sidebar width when expanded on desktop." },
    { name: "$app-nav-hover-bg", kind: "Sass", default: "color-mix(in srgb, currentColor 8%, transparent)", description: "Default hover background for navigation links." },
    { name: "--bse-app-nav-active-bg", kind: "CSS", default: "$app-nav-active-bg", description: "Runtime override for active link background." },
    { name: "--bse-app-nav-bg", kind: "CSS", default: "$app-nav-bg", description: "Runtime override for rail background." },
    { name: "--bse-app-nav-color", kind: "CSS", default: "$app-nav-color", description: "Runtime override for rail text and icon color." },
    { name: "--bse-app-nav-expanded-width", kind: "CSS", default: "$app-nav-expanded-width", description: "Runtime override for expanded sidebar width." },
    { name: "--bse-app-nav-hover-bg", kind: "CSS", default: "$app-nav-hover-bg", description: "Runtime override for link hover background." },
    { name: "--bse-app-nav-top-offset", kind: "CSS", default: "0px", description: "Top offset below a sticky navbar (also falls back to <code>--bse-navbar-offset</code>)." },
  ];
</script>

<svelte:head>
  <title>AppNav — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>AppNav</h1>

<p>
  <code>BeAppNav</code> renders a responsive application navigation shell: a sticky
  bottom bar on mobile (<code>&lt; lg</code>) and a sticky, collapsible left icon
  rail on desktop (<code>lg+</code> / <code>xl+</code>). It can be used standalone,
  below a Bootstrap <code>BNavbar</code> (via <code>topOffset</code> or
  <code>--bse-navbar-offset</code>), or wrapped around a <code>BeSideNav</code>.
</p>

<ComponentDoc title="Basic AppNav" example="AppNavExample" />

<ComponentDoc title="Base Surface AppNav (Light / Dark)" example="AppNavLightExample" />

<PropsTable {props} />

<StylesSection partials={["app-nav"]} />

<VariablesTable {variables} headingLevel="h3" class="mt-4" />
