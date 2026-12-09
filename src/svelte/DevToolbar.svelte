<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import Button from "./Button.svelte";
  import DevMqHelper from "./DevMqHelper.svelte";
  import type { DevToolbarLink } from "./types.js";

  type Props = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
    /** Toolbar label or custom snippet on the left side. */
    title?: string | Snippet;
    /** Quick links rendered as small buttons on the right side. */
    links?: DevToolbarLink[];
    /** Extra custom controls rendered alongside `links`. */
    children?: Snippet;
    /** Collapse the toolbar into the `.dev-toolbar-collapse-container` strip until hovered/focused. */
    isCollapsible?: boolean;
    /** Stick the toolbar to the top edge of the viewport (`position-sticky top-0`). */
    isSticky?: boolean;
    /** CSS `z-index` applied when sticky or layered above content. */
    zIndex?: number;
    /** Value set on `body { --dev-toolbar-offset }`, or `false` to skip setting it. */
    offset?: string | false;
    /** Render the floating `<DevMqHelper />` breakpoint indicator when visible. */
    hasMqHelper?: boolean;
    /** Whether the toolbar is rendered. Defaults to `import.meta.env.DEV`. */
    isShown?: boolean;
    /** Reference to the root toolbar element. */
    elementRef?: HTMLDivElement | null;
  };

  let {
    children,
    class: className,
    elementRef = $bindable(null),
    hasMqHelper = true,
    isCollapsible = true,
    isShown = Boolean(import.meta.env?.DEV),
    isSticky = true,
    links = [],
    offset = "16px",
    style,
    title = "Development",
    zIndex = 1030,
    ...restOfProps
  }: Props = $props();

  let mergedStyle = $derived(
    zIndex !== undefined
      ? `z-index: ${zIndex};${style ? ` ${style}` : ""}`
      : style,
  );

  $effect(() => {
    if (
      typeof document === "undefined" ||
      !isShown ||
      offset === false ||
      offset === "16px"
    ) {
      return;
    }

    const previous = document.body.style.getPropertyValue("--dev-toolbar-offset");
    document.body.style.setProperty("--dev-toolbar-offset", offset);

    return () => {
      if (previous) {
        document.body.style.setProperty("--dev-toolbar-offset", previous);
      } else {
        document.body.style.removeProperty("--dev-toolbar-offset");
      }
    };
  });
</script>

<svelte:head>
  {#if isShown && offset !== false}
    <style>
      body {
        --dev-toolbar-offset: 16px;
      }
    </style>
  {/if}
</svelte:head>

{#snippet toolbarContent()}
  <div class="dev-toolbar">
    <div class="dev-toolbar-body">
      {#if typeof title === "string"}
        {title}
      {:else}
        {@render title()}
      {/if}
      <span class="flex-fill"></span>
      {#if links.length > 0 || children}
        <div class="hstack gap-2">
          {#each links as link (link.href + link.label)}
            {@const linkTarget = link.target ?? "_blank"}
            <Button
              href={link.href}
              size="sm"
              colorVariant={link.colorVariant ?? "light"}
              iconLeft={link.icon}
              target={linkTarget}
              rel={link.rel ??
                (linkTarget === "_blank" ? "noopener noreferrer" : undefined)}
            >
              {link.label}
            </Button>
          {/each}
          {@render children?.()}
        </div>
      {/if}
    </div>
  </div>
{/snippet}

{#if isShown}
  {#if isCollapsible}
    <div
      bind:this={elementRef}
      class={[
        "dev-toolbar-collapse-container",
        isSticky && "position-sticky top-0",
        className,
      ]}
      style={mergedStyle}
      {...restOfProps}
    >
      <div class="dev-toolbar-collapse">
        {@render toolbarContent()}
      </div>
    </div>
  {:else}
    <div
      bind:this={elementRef}
      class={[isSticky && "position-sticky top-0", className]}
      style={mergedStyle}
      {...restOfProps}
    >
      {@render toolbarContent()}
    </div>
  {/if}

  {#if hasMqHelper}
    <DevMqHelper isShown={true} />
  {/if}
{/if}
