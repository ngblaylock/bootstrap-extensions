<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import Icon from "@iconify/svelte";
  import type { BseIcon } from "./types.js";

  type Props = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
    /** Title shown in the dev-note header (`--bse-dev-note-title`). */
    title?: string;
    /** Leading Iconify icon inside the header bar, or `false` to hide it. */
    icon?: BseIcon | false;
    /** Whether the note is rendered. Defaults to `import.meta.env.DEV`. */
    isShown?: boolean;
    /** Reference to the underlying note element. */
    elementRef?: HTMLDivElement | null;
    /** Note body content. */
    children?: Snippet;
  };

  let {
    children,
    class: className,
    elementRef = $bindable(null),
    icon = "mdi:tools",
    isShown = Boolean(import.meta.env?.DEV),
    style,
    title = "Dev Note",
    ...restOfProps
  }: Props = $props();

  let hasIcon = $derived(Boolean(icon));
  let escapedTitle = $derived(
    title.replace(/\\/g, "\\\\").replace(/'/g, "\\'"),
  );
  let mergedStyle = $derived(
    `--bse-dev-note-title: '${escapedTitle}';${style ? ` ${style}` : ""}`,
  );
</script>

{#if isShown}
  <div
    bind:this={elementRef}
    class={["dev-note", hasIcon && "dev-note-has-icon", className]}
    style={mergedStyle}
    {...restOfProps}
  >
    {#if icon}
      <span class="dev-note-icon" aria-hidden="true">
        <Icon {icon} />
      </span>
    {/if}
    {@render children?.()}
  </div>
{/if}

<style>
  .dev-note-has-icon::before {
    padding-left: 2.5rem;
  }

  .dev-note-icon {
    position: absolute;
    left: 0.9rem;
    top: 0.5rem;
    height: 1.5em;
    display: inline-flex;
    align-items: center;
    color: #fff;
    font-size: 1.15rem;
    line-height: 1;
    pointer-events: none;
  }
</style>
