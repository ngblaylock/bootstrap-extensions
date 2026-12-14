<script lang="ts">
  import Icon from "@iconify/svelte";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import Button from "./Button.svelte";
  import type { AppNavItems, BseBaseVariant } from "./types.js";

  const DARK_SURFACES = new Set([
    "primary",
    "secondary",
    "success",
    "danger",
    "dark",
  ]);

  type Props = HTMLAttributes<HTMLDivElement> & {
    /** Data-driven brand and navigation links for the app rail / bottom bar. */
    navItems?: AppNavItems;
    /** Custom snippet replacing the default `navItems` rendering inside `.app-nav`. */
    navContent?: Snippet;
    /** Main page content rendered alongside/above the app navigation. */
    children?: Snippet;
    /** Bootstrap or BSE surface color variant applied to `.app-nav` (defaults to CSS `--bse-app-nav-bg` / primary). */
    colorVariant?: BseBaseVariant;
    /** Explicit Bootstrap color scheme (`data-bs-theme="light" | "dark"`). Auto-inferred for dark surfaces when omitted. */
    colorScheme?: "light" | "dark";
    /** Allow expanding/collapsing the desktop rail on `xl+` viewports. */
    isCollapsible?: boolean;
    /** Current expanded state of the desktop rail (`$bindable`). */
    isExpanded?: boolean;
    /** Top offset (e.g., `"56px"`) when used below a sticky top navbar. Sets `--bse-navbar-offset`. */
    topOffset?: string;
    /** Reference to the root `.app-nav-container` element. */
    elementRef?: HTMLDivElement | null;
  };

  let {
    children,
    class: className,
    colorScheme,
    colorVariant,
    elementRef = $bindable(null),
    isCollapsible = true,
    isExpanded = $bindable(false),
    navContent,
    navItems,
    style,
    topOffset,
    ...restOfProps
  }: Props = $props();

  let surfaceClass = $derived.by(() => {
    if (!colorVariant) return "";
    if (
      colorVariant.startsWith("body-") ||
      colorVariant.startsWith("base-")
    ) {
      return `bg-${colorVariant} text-body`;
    }
    return `text-bg-${colorVariant}`;
  });

  let effectiveColorScheme = $derived.by(() => {
    if (colorScheme) return colorScheme;
    if (!colorVariant || DARK_SURFACES.has(colorVariant)) return "dark";
    return undefined;
  });

  let containerStyle = $derived.by(() => {
    const offsetRule = topOffset ? `--bse-navbar-offset: ${topOffset}` : "";
    return [offsetRule, style].filter(Boolean).join("; ") || undefined;
  });
</script>

<div
  bind:this={elementRef}
  class={["app-nav-container", isExpanded && "expanded", className]}
  style={containerStyle}
  {...restOfProps}
>
  <nav
    class={["app-nav", surfaceClass]}
    data-bs-theme={effectiveColorScheme}
    aria-label="App navigation"
  >
    {#if navContent}
      {@render navContent()}
    {:else if navItems}
      {#if navItems.brand}
        {#if navItems.brand.href}
          <a href={navItems.brand.href} class="app-nav-brand">
            {#if navItems.brand.src}
              <img
                src={navItems.brand.src}
                alt={navItems.brand.alt ?? navItems.brand.label ?? ""}
              />
            {:else if navItems.brand.icon}
              <Icon icon={navItems.brand.icon} aria-hidden="true" />
            {/if}
            {#if navItems.brand.label}
              <div class="app-nav-brand-text">{navItems.brand.label}</div>
            {/if}
          </a>
        {:else}
          <div class="app-nav-brand">
            {#if navItems.brand.src}
              <img
                src={navItems.brand.src}
                alt={navItems.brand.alt ?? ""}
              />
            {:else if navItems.brand.icon}
              <Icon icon={navItems.brand.icon} aria-hidden="true" />
            {/if}
            {#if navItems.brand.label}
              <div class="app-nav-brand-text">{navItems.brand.label}</div>
            {/if}
          </div>
        {/if}
      {/if}

      {#each navItems.links as link (link.href + link.label)}
        <a
          href={link.href}
          class={["app-nav-link", link.isActive && "active"]}
          aria-current={link.isActive ? "page" : undefined}
          target={link.target}
          rel={link.rel}
        >
          {#if link.icon}
            <Icon icon={link.icon} aria-hidden="true" />
          {:else if link.src}
            <img
              src={link.src}
              alt={link.alt ?? ""}
              class="app-nav-avatar"
            />
          {/if}
          <span>{link.label}</span>
        </a>
      {/each}
    {/if}

    {#if isCollapsible}
      <div
        class={[
          "d-none d-xl-block mt-auto",
          isExpanded ? "align-self-end" : "align-self-center",
        ]}
      >
        <Button
          icon={isExpanded ? "mdi:chevron-left" : "mdi:chevron-right"}
          colorVariant={effectiveColorScheme === "dark" ? "light" : "secondary"}
          size="sm"
          title={isExpanded ? "Collapse navigation" : "Expand navigation"}
          aria-label={isExpanded ? "Collapse navigation" : "Expand navigation"}
          aria-expanded={isExpanded}
          onclick={() => (isExpanded = !isExpanded)}
        />
      </div>
    {/if}
  </nav>

  <div class="app-nav-main">
    {@render children?.()}
  </div>
</div>
