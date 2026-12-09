<script lang="ts">
  import Icon from "@iconify/svelte";
  import { codeToHtml, type BundledTheme } from "shiki";
  import type { HTMLAttributes } from "svelte/elements";
  import type { BseIcon } from "./types.js";

  type ShikiTheme = BundledTheme | (string & {});

  type Props = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
    /** Value to inspect and format. */
    data: unknown;
    /** Header label shown in the top-left of the card. */
    title?: string;
    /** Leading Iconify icon inside the header bar, or `false` to hide it. */
    icon?: BseIcon | false;
    /** Whether the card is rendered. Defaults to `import.meta.env.DEV`. */
    isShown?: boolean;
    /** Maximum height of the scrollable preview area. */
    maxHeight?: string;
    /** Shiki theme for light mode (or single theme across both modes when `darkShikiTheme` is omitted). */
    shikiTheme?: ShikiTheme;
    /** Shiki theme for `[data-bs-theme="dark"]` (defaults to `"github-dark"` when `shikiTheme` is unset). */
    darkShikiTheme?: ShikiTheme;
    /** Reference to the root card element. */
    elementRef?: HTMLDivElement | null;
  };

  let {
    class: className,
    darkShikiTheme,
    data,
    elementRef = $bindable(null),
    icon = "mdi:bug-outline",
    isShown = Boolean(import.meta.env?.DEV),
    maxHeight = "300px",
    shikiTheme,
    title = "Debug",
    ...restOfProps
  }: Props = $props();

  function safeStringify(value: unknown): string {
    if (value === undefined) return "undefined";
    if (typeof value === "function") return `[Function: ${value.name || "anonymous"}]`;
    if (typeof value === "symbol") return value.toString();

    const seen = new WeakSet<object>();
    try {
      const result = JSON.stringify(
        value,
        (_key, val) => {
          if (typeof val === "bigint") return `${val.toString()}n`;
          if (typeof val === "function") return `[Function: ${val.name || "anonymous"}]`;
          if (typeof val === "symbol") return val.toString();
          if (val !== null && typeof val === "object") {
            if (seen.has(val)) return "[Circular]";
            seen.add(val);
          }
          return val;
        },
        2,
      );
      return result ?? String(value);
    } catch {
      return String(value);
    }
  }

  let formatted = $derived(safeStringify(data));
  let typeLabel = $derived(
    Array.isArray(data)
      ? `array(${data.length})`
      : data === null
        ? "null"
        : typeof data,
  );
  let isDualTheme = $derived(!shikiTheme || Boolean(darkShikiTheme));
  let highlightedHtml = $state<string | null>(null);

  $effect(() => {
    if (!isShown) return;

    let cancelled = false;
    const source = formatted;
    const shikiOptions = isDualTheme
      ? {
          lang: "json" as const,
          themes: {
            light: shikiTheme ?? "github-light",
            dark: darkShikiTheme ?? "github-dark",
          },
        }
      : { lang: "json" as const, theme: shikiTheme! };

    codeToHtml(source, shikiOptions)
      .then((html) => {
        if (!cancelled) {
          highlightedHtml = html;
        }
      })
      .catch(() => {
        if (!cancelled) {
          highlightedHtml = null;
        }
      });

    return () => {
      cancelled = true;
    };
  });
</script>

{#if isShown}
  <div
    bind:this={elementRef}
    class={["bse-debug mb-3", className]}
    {...restOfProps}
  >
    <div class="bse-debug-header d-flex justify-content-between align-items-center gap-2">
      <span class="d-inline-flex align-items-center gap-2 fw-bolder">
        {#if icon}
          <Icon {icon} class="bse-debug-icon" aria-hidden="true" />
        {/if}
        <span>{title}</span>
      </span>
      <span class="badge text-bg-light">{typeLabel}</span>
    </div>
    <div
      class={["bse-debug-code font-monospace small", isDualTheme && "bse-debug-dual"]}
      style={`--bse-debug-max-height: ${maxHeight};`}
    >
      {#if highlightedHtml}
        {@html highlightedHtml}
      {:else}
        <pre
          class="m-0 p-2 overflow-auto"
          style:max-height={maxHeight}
        ><code>{formatted}</code></pre>
      {/if}
    </div>
  </div>
{/if}

<style>
  .bse-debug {
    border: 1px solid var(--bse-dev, var(--bs-danger));
    border-radius: var(--bs-border-radius, 0.375rem);
    background-color: var(--bs-body-bg);
    color: var(--bs-body-color);
    overflow: hidden;
  }

  .bse-debug-header {
    background-color: var(--bse-dev-secondary, #751b24);
    color: #fff;
    padding: 0.5rem 1rem;
    border-bottom: 1px dashed var(--bse-dev, var(--bs-danger));
  }

  .bse-debug-header :global(.bse-debug-icon) {
    font-size: 1.15rem;
  }

  .bse-debug-code :global(pre) {
    margin: 0;
    padding: 0.75rem 1rem;
    overflow: auto;
    max-height: var(--bse-debug-max-height, 300px);
    border-radius: 0;
  }

  :global([data-bs-theme="dark"]) .bse-debug-dual :global(.shiki),
  :global([data-bs-theme="dark"]) .bse-debug-dual :global(.shiki span) {
    color: var(--shiki-dark) !important;
    background-color: var(--shiki-dark-bg) !important;
    font-style: var(--shiki-dark-font-style) !important;
    font-weight: var(--shiki-dark-font-weight) !important;
    text-decoration: var(--shiki-dark-text-decoration) !important;
  }
</style>
