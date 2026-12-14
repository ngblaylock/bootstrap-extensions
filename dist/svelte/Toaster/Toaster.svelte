<script lang="ts">
  import { Toast } from "@winkintel/bootstrap-svelte";
  import { onMount } from "svelte";
  import { toaster$ } from "./toast-store.svelte.js";

  const VARIANT_TITLES: Record<string, string> = {
    success: "Success",
    warning: "Warning",
    danger: "Error",
    info: "Info",
  };

  const STATIC_DARK_VARIANTS = new Set([
    "primary",
    "secondary",
    "success",
    "danger",
    "dark",
  ]);

  const STATIC_LIGHT_VARIANTS = new Set(["light", "warning", "info"]);

  const INVERTED_VARIANTS = new Set([
    "base-i1",
    "base-i2",
    "base-i3",
    "base-i4",
    "contrast",
  ]);

  const BASE_VARIANTS = new Set(["base-1", "base-2", "base-3", "base-4"]);

  let {
    elementRef = $bindable(null),
    isFixed = true,
    placement = "bottom-end",
    ...restOfProps
  }: Toast.ContainerProps = $props();

  let isDarkTheme = $state(false);

  onMount(() => {
    const syncTheme = () => {
      isDarkTheme =
        document.documentElement.getAttribute("data-bs-theme") === "dark";
    };
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-bs-theme"],
    });
    return () => observer.disconnect();
  });

  function getToastTheme(variant: string): "light" | "dark" | undefined {
    if (STATIC_DARK_VARIANTS.has(variant)) return "dark";
    if (STATIC_LIGHT_VARIANTS.has(variant)) return "light";
    if (INVERTED_VARIANTS.has(variant)) return isDarkTheme ? "light" : "dark";
    if (BASE_VARIANTS.has(variant)) return isDarkTheme ? "dark" : "light";
    return undefined;
  }
</script>

<Toast.Container bind:elementRef {placement} {isFixed} {...restOfProps}>
  {#each toaster$.toasts as item (item.id)}
    {@const isUrgent =
      item.colorVariant === "danger" || item.colorVariant === "warning"}
    {@const defaultTitle = VARIANT_TITLES[item.colorVariant] ?? "Notice"}
    {@const toastTheme = getToastTheme(item.colorVariant)}
    <Toast.Root
      isShown={true}
      delay={item.delay}
      doAutohide={item.doAutohide}
      onHidden={() => toaster$.dismiss(item.id)}
      role={isUrgent ? "alert" : "status"}
      aria-live={isUrgent ? "assertive" : "polite"}
      data-bs-theme={toastTheme}
      class={`border-0 text-bg-${item.colorVariant}`}
    >
      <Toast.Header
        isDismissible={item.isDismissible}
        class={`text-bg-${item.colorVariant} border-0`}
      >
        <strong class="me-auto">{item.title ?? defaultTitle}</strong>
      </Toast.Header>
      <Toast.Body>{item.message}</Toast.Body>
    </Toast.Root>
  {/each}
</Toast.Container>
