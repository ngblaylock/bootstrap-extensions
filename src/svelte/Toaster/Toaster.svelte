<script lang="ts">
  import { Toast } from "@winkintel/bootstrap-svelte";
  import { toaster$ } from "./toast-store.svelte.js";

  const VARIANT_TITLES: Record<string, string> = {
    success: "Success",
    warning: "Warning",
    danger: "Error",
    info: "Info",
  };

  const DARK_BG_VARIANTS = new Set([
    "primary",
    "secondary",
    "success",
    "danger",
    "dark",
    "base-i1",
    "base-i2",
    "base-i3",
    "base-i4",
    "contrast",
  ]);

  let {
    elementRef = $bindable(null),
    isFixed = true,
    placement = "bottom-end",
    ...restOfProps
  }: Toast.ContainerProps = $props();
</script>

<Toast.Container bind:elementRef {placement} {isFixed} {...restOfProps}>
  {#each toaster$.toasts as item (item.id)}
    {@const isUrgent =
      item.colorVariant === "danger" || item.colorVariant === "warning"}
    {@const defaultTitle = VARIANT_TITLES[item.colorVariant] ?? "Notice"}
    {@const needsDarkClose = DARK_BG_VARIANTS.has(item.colorVariant)}
    <Toast.Root
      isShown={true}
      delay={item.delay}
      doAutohide={item.doAutohide}
      onHidden={() => toaster$.dismiss(item.id)}
      role={isUrgent ? "alert" : "status"}
      aria-live={isUrgent ? "assertive" : "polite"}
      data-bs-theme={needsDarkClose ? "dark" : undefined}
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
