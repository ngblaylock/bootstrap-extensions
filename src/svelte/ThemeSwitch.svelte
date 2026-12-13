<script lang="ts">
  import { onMount, type Snippet } from "svelte";
  import type { HTMLInputAttributes } from "svelte/elements";
  import {
    getStoredTheme,
    initTheme,
    toggleTheme,
  } from "@ngblaylock/bootstrap-extensions/theme-switcher";
  import type { ButtonSize } from "@winkintel/bootstrap-svelte";
  import Button from "./Button.svelte";
  import type { BseButtonVariant, BseIcon } from "./types.js";

  export type ThemeSwitchMode = "light" | "dark" | null;
  export type ThemeSwitchIcons = Partial<
    Record<"light" | "dark" | "system", BseIcon>
  >;

  type Props = Omit<HTMLInputAttributes, "type" | "children" | "size"> & {
    /** Custom theme cycle order (e.g., `'dark,light'` or `['dark', 'light']`). Defaults to `light -> dark -> system`. */
    order?: string | (string | null)[];
    /** Icon contrast mode: `'auto'` follows the active theme, while `'light'` / `'dark'` lock the switch for fixed surfaces. */
    colorScheme?: "auto" | "light" | "dark";
    /** Render an icon-only `BE.Button` using custom Iconify icons per mode (`light`, `dark`, `system`). */
    icons?: ThemeSwitchIcons;
    /** Button color variant used when `icons` is provided. */
    colorVariant?: BseButtonVariant;
    /** Switch/button size (`'sm' | 'lg' | ''`) for both checkbox and `icons` modes. */
    size?: ButtonSize;
    /** Custom render snippet receiving `{ theme, resolvedTheme, toggle }`. */
    children?: Snippet<
      [
        {
          theme: ThemeSwitchMode;
          resolvedTheme: "light" | "dark";
          toggle: () => void;
        },
      ]
    >;
    /** Reference to the underlying checkbox element (default checkbox mode only). */
    elementRef?: HTMLInputElement | null;
  };

  let {
    "aria-label": ariaLabel = "Toggle color theme",
    children,
    class: className,
    colorScheme = "auto",
    colorVariant = "base-3",
    elementRef = $bindable(null),
    icons,
    order,
    size,
    ...restOfProps
  }: Props = $props();

  let theme = $state<ThemeSwitchMode>(null);
  let resolvedTheme = $state<"light" | "dark">("light");

  let parsedOrder = $derived(
    Array.isArray(order)
      ? order
      : typeof order === "string" && order.trim()
        ? order.split(",").map((t) => {
            const v = t.trim().toLowerCase();
            return !v || v === "system" ? null : v;
          })
        : undefined,
  );

  let orderAttr = $derived(
    Array.isArray(order)
      ? order.map((t) => t ?? "system").join(",")
      : (order ?? ""),
  );

  function syncTheme() {
    theme = getStoredTheme();
    resolvedTheme =
      document.documentElement.getAttribute("data-bs-theme") === "dark"
        ? "dark"
        : "light";
  }

  function toggle() {
    toggleTheme(parsedOrder);
    syncTheme();
  }

  onMount(() => {
    initTheme();
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-bs-theme"],
    });
    return () => observer.disconnect();
  });

  let activeIcon = $derived(
    icons
      ? (icons[theme ?? "system"] ??
          icons[resolvedTheme] ??
          icons.light ??
          icons.dark)
      : undefined,
  );
</script>

{#if children}
  {@render children({ theme, resolvedTheme, toggle })}
{:else if icons && activeIcon}
  <Button
    {...(restOfProps as Record<string, unknown>)}
    {colorVariant}
    {size}
    icon={activeIcon}
    onclick={toggle}
    class={className}
    aria-label={ariaLabel}
  />
{:else}
  <input
    type="checkbox"
    bind:this={elementRef}
    class={[
      "theme-switch",
      size === "sm" && "theme-switch-sm",
      size === "lg" && "theme-switch-lg",
      colorScheme === "light" && "theme-switch-light",
      colorScheme === "dark" && "theme-switch-dark",
      className,
    ]}
    data-bse-theme-switch={orderAttr}
    aria-label={ariaLabel}
    aria-checked={theme === null ? "mixed" : undefined}
    {...restOfProps}
  />
{/if}
