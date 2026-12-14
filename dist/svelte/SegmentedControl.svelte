<script lang="ts" generics="T = unknown">
  import Icon from "@iconify/svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type { BseBaseVariant, SegmentedControlItem } from "./types.js";

  const LIGHT_ACTIVE_VARIANTS = new Set(["light", "warning", "info"]);

  type Props = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    /** Segment options rendered as a radio button group. */
    items: SegmentedControlItem<T>[];
    /** Currently selected segment value (`$bindable`). */
    value?: T;
    /** Optional radio group `name` attribute (defaults to an auto-generated unique name). */
    name?: string;
    /** Optional Bootstrap button size (`'sm' | 'lg' | ''`). */
    size?: "sm" | "lg" | "";
    /** Optional active segment color variant (defaults to primary). */
    colorVariant?: BseBaseVariant;
    /** Renders pill-rounded corners. Defaults to `true` when every item has an `icon`. */
    isPill?: boolean;
    /** Disables all segments in the group. */
    disabled?: boolean;
    /** Reference to the root `.segmented-control` element. */
    elementRef?: HTMLDivElement | null;
  };

  let {
    class: className,
    colorVariant,
    disabled = false,
    elementRef = $bindable(null),
    id,
    isPill,
    items,
    name,
    size = "",
    style,
    value = $bindable(undefined),
    ...restOfProps
  }: Props = $props();

  const generatedId = $props.id();
  let uid = $derived(id || `bse-sc-${generatedId}`);
  let effectiveName = $derived(name || `${uid}-group`);
  let iconVariant = $derived(items.length > 0 && items.every((item) => Boolean(item.icon)));
  let effectivePill = $derived(isPill ?? iconVariant);
  let sizeClass = $derived(size ? `btn-${size}` : "");

  let mergedStyle = $derived.by(() => {
    if (!colorVariant) return style;
    const bgVar = colorVariant.startsWith("base-")
      ? `var(--bse-${colorVariant})`
      : `var(--bs-${colorVariant})`;
    const colorRule = `--bse-segmented-control-active-bg: ${bgVar}`;
    const textRule = colorVariant.startsWith("base-")
      ? "--bse-segmented-control-active-color: var(--bse-base-i1)"
      : LIGHT_ACTIVE_VARIANTS.has(colorVariant)
        ? "--bse-segmented-control-active-color: #000"
        : "";
    return [colorRule, textRule, style].filter(Boolean).join("; ") || undefined;
  });
</script>

<div
  bind:this={elementRef}
  {id}
  role="radiogroup"
  class={["segmented-control", effectivePill && "rounded-pill", className]}
  style={mergedStyle}
  {...restOfProps}
>
  {#each items as item, index (`${uid}-${index}`)}
    {@const inputId = `${uid}-${index}`}
    <input
      bind:group={value}
      type="radio"
      value={item.value}
      class="btn-check"
      id={inputId}
      name={effectiveName}
      autocomplete="off"
      disabled={disabled || item.disabled}
    />
    {#if iconVariant}
      <label
        class={["btn btn-icon", sizeClass]}
        for={inputId}
        title={item.label}
      >
        <Icon icon={item.icon!} aria-hidden="true" />
        <span class="visually-hidden">{item.label}</span>
      </label>
    {:else}
      <label class={["btn", item.icon && "btn-inner-icon", sizeClass]} for={inputId}>
        {#if item.icon}
          <Icon icon={item.icon} aria-hidden="true" />
        {/if}
        {item.label}
      </label>
    {/if}
  {/each}
</div>
