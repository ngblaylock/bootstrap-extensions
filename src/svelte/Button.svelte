<script lang="ts" module>
  import type { IconifyIcon } from "@iconify/svelte";
  import type {
    ButtonAsAnchorElement,
    ButtonAsButtonElement,
    ButtonAsInputElement,
    ButtonSize,
  } from "@winkintel/bootstrap-svelte";
  import type { BseButtonLoading, BseButtonVariant } from "./types.js";

  export type BseIcon = string | IconifyIcon;

  export type BseButtonProps = (
    | ButtonAsAnchorElement
    | ButtonAsButtonElement
    | ButtonAsInputElement
  ) & {
    /** Widened button color variant (Bootstrap, BSE `base-*` / `contrast` / `outline-*`, or custom theme). */
    colorVariant?: BseButtonVariant;
    /** Button size (`'sm' | 'lg' | ''`). */
    size?: ButtonSize;
    /** Icon-only button icon via `@iconify/svelte` (applies `.btn-icon`). */
    icon?: BseIcon;
    /** Leading icon paired with button content via `@iconify/svelte` (applies `.btn-inner-icon`). */
    iconLeft?: BseIcon;
    /** Trailing icon paired with button content via `@iconify/svelte` (applies `.btn-inner-icon`). */
    iconRight?: BseIcon;
    /** Loading overlay state via `data-bse-loading` (`true` / `'border'` / `'grow'`). Automatically sets `disabled` and `aria-busy="true"`. */
    loading?: BseButtonLoading;
  };
</script>

<script lang="ts">
  import Icon from "@iconify/svelte";
  import {
    Button as BsButton,
    type ButtonColorVariant,
  } from "@winkintel/bootstrap-svelte";

  let {
    "aria-busy": ariaBusy,
    children,
    class: className,
    colorVariant,
    disabled = false,
    elementRef = $bindable(null),
    icon,
    iconLeft,
    iconRight,
    loading = false,
    value = $bindable(undefined),
    ...restOfProps
  }: BseButtonProps = $props();

  let isLoading = $derived(Boolean(loading));
  let loadingAttr = $derived(
    loading === true ? "" : loading ? loading : undefined,
  );
  let isDisabled = $derived(Boolean(disabled) || isLoading);
  let effectiveAriaBusy = $derived(isLoading ? true : ariaBusy);
  let hasIconOnly = $derived(
    Boolean(icon) && !children && !iconLeft && !iconRight,
  );
  let hasInnerIcon = $derived(
    Boolean(iconLeft || iconRight || (icon && children)),
  );
  let mergedClass = $derived([
    hasIconOnly && "btn-icon",
    hasInnerIcon && "btn-inner-icon",
    className,
  ]);
</script>

<BsButton
  {...(restOfProps as any)}
  aria-busy={effectiveAriaBusy}
  bind:elementRef
  bind:value
  class={mergedClass}
  colorVariant={colorVariant as ButtonColorVariant | undefined}
  data-bse-loading={loadingAttr}
  disabled={isDisabled}
>
  {#if iconLeft}
    <Icon icon={iconLeft} aria-hidden="true" />
  {:else if icon}
    <Icon {icon} aria-hidden="true" />
  {/if}
  {@render children?.()}
  {#if iconRight}
    <Icon icon={iconRight} aria-hidden="true" />
  {/if}
</BsButton>
