<script lang="ts">
  import PropsTable, { type PropDocRow } from "#lib/components/PropsTable.svelte";
  import VariablesTable, { type VariableDocRow } from "#lib/components/VariablesTable.svelte";
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";
  import StylesSection from "#lib/components/StylesSection.svelte";

  const props: PropDocRow[] = [
    {
      "prop": "children",
      "type": "Snippet<[{ theme: ThemeSwitchMode; resolvedTheme: 'light' | 'dark'; toggle: () => void }]>",
      "description": "Custom render snippet for building any theme switcher UI. Exposes: <code>theme</code> (<code>ThemeSwitchMode</code>) active mode, <code>resolvedTheme</code> (<code>'light' | 'dark'</code>) applied theme, and <code>toggle</code> (<code>() =&gt; void</code>) theme-cycling handler."
    },
    {
      "prop": "colorScheme",
      "type": "'auto' | 'light' | 'dark'",
      "default": "'auto'",
      "description": "Icon contrast mode: <code>'auto'</code> adapts to the active theme; <code>'light'</code> / <code>'dark'</code> lock icons for fixed surfaces."
    },
    {
      "prop": "colorVariant",
      "type": "BseButtonVariant",
      "default": "'base-3'",
      "description": "Button color variant used when <code>icons</code> is provided."
    },
    {
      "prop": "elementRef",
      "type": "HTMLInputElement | null",
      "default": "null",
      "description": "Bindable reference to the checkbox element."
    },
    {
      "prop": "icons",
      "type": "Partial<Record<'light' | 'dark' | 'system', BseIcon>>",
      "description": "Renders an icon-only <code>BeButton</code> with custom Iconify icons per mode."
    },
    {
      "prop": "order",
      "type": "string | (string | null)[]",
      "description": "Custom theme cycle order (e.g., <code>['dark', 'light']</code> or <code>'dark,light'</code>)."
    },
    {
      "prop": "size",
      "type": "ButtonSize",
      "description": "Switch or <code>icons</code> button size (<code>'sm'</code>, <code>'lg'</code>, or default)."
    }
  ];

  const variables: VariableDocRow[] = [
    { name: "$theme-switch-bg-focus-opacity", kind: "Sass", default: "0.12", description: "Background tint opacity on focus." },
    { name: "$theme-switch-bg-hover-opacity", kind: "Sass", default: "0.09", description: "Background tint opacity on hover." },
    { name: "$theme-switch-bg-opacity", kind: "Sass", default: "0.06", description: "Resting background tint opacity." },
    { name: "$theme-switch-size", kind: "Sass", default: "computed", description: "Default width and height matching Bootstrap button sizing." },
    { name: "$theme-switch-size-lg", kind: "Sass", default: "computed", description: "Large width and height matching <code>.btn-lg</code>." },
    { name: "$theme-switch-size-sm", kind: "Sass", default: "computed", description: "Small width and height matching <code>.btn-sm</code>." },
    { name: "--bse-dark-theme-icon", kind: "CSS", description: "Encoded SVG icon for dark mode." },
    { name: "--bse-light-theme-icon", kind: "CSS", description: "Encoded SVG icon for light mode." },
    { name: "--bse-system-theme-icon", kind: "CSS", description: "Encoded SVG icon for system mode." },
    { name: "--bse-theme-switch-bg-rgb", kind: "CSS", description: "RGB channel triplet for the switch background tint." },
    { name: "--bse-theme-switch-size", kind: "CSS", default: "$theme-switch-size", description: "Runtime override for switch dimensions." },
  ];
</script>

<svelte:head>
  <title>Theme Switch — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>Theme Switch</h1>

<p>
  <code>BeThemeSwitch</code> renders a <code>.theme-switch</code> checkbox and safely calls
  <code>themeSwitcher.initTheme()</code> inside Svelte's <code>onMount()</code> for SSR/SPA
  compatibility.
</p>

<ComponentDoc title="Modes" example="ThemeSwitchExample" />

<ComponentDoc title="Fixed Surfaces" example="ThemeSwitchSurfaces" />

<ComponentDoc title="Custom Button &amp; Icons" example="ThemeSwitchCustom">
  {#snippet children()}
    <p class="mb-0">
      Pass <code>icons</code> for a one-line icon button, or a <code>children</code> snippet
      receiving <code>&#123; theme, resolvedTheme, toggle &#125;</code> for full markup control.
    </p>
  {/snippet}
</ComponentDoc>

<PropsTable {props} />

<StylesSection partials={["theme-switch"]} />

<VariablesTable {variables} headingLevel="h3" class="mt-4" />
