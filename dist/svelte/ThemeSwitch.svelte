<script lang="ts">
  import { onMount } from "svelte";
  import type { HTMLInputAttributes } from "svelte/elements";
  import { initTheme } from "@ngblaylock/bootstrap-extensions/theme-switcher";

  type Props = Omit<HTMLInputAttributes, "type"> & {
    /** Custom theme cycle order (e.g., `'dark,light'` or `['dark', 'light']`). Defaults to `light -> dark -> system`. */
    order?: string | (string | null)[];
    /** Icon contrast mode: `'auto'` follows the active theme, while `'light'` / `'dark'` lock the switch for fixed surfaces. */
    colorScheme?: "auto" | "light" | "dark";
    /** Reference to the underlying checkbox element. */
    elementRef?: HTMLInputElement | null;
  };

  let {
    "aria-label": ariaLabel = "Toggle color theme",
    class: className,
    colorScheme = "auto",
    elementRef = $bindable(null),
    order,
    ...restOfProps
  }: Props = $props();

  onMount(() => {
    initTheme();
  });

  let orderAttr = $derived(
    Array.isArray(order)
      ? order.map((t) => t ?? "system").join(",")
      : (order ?? ""),
  );
</script>

<input
  type="checkbox"
  bind:this={elementRef}
  class={[
    "theme-switch",
    colorScheme === "light" && "theme-switch-light",
    colorScheme === "dark" && "theme-switch-dark",
    className,
  ]}
  data-bse-theme-switch={orderAttr}
  aria-label={ariaLabel}
  {...restOfProps}
/>
