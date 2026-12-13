<script lang="ts" generics="T = unknown">
  import Icon from "@iconify/svelte";
  import Sortable from "sortablejs";
  import { onDestroy, onMount, tick, type Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type { BseBaseVariant, BseIcon } from "../types.js";

  type Props = Omit<HTMLAttributes<HTMLDivElement>, "children" | "onchange"> & {
    /** Array of items rendered as draggable cards (`$bindable`). */
    items: T[];
    /** Custom snippet for rendering each card's body. Receives `(item, index)`. */
    children?: Snippet<[item: T, index: number]>;
    /** Iconify icon for the drag handle. */
    handleIcon?: BseIcon;
    /** Disables drag-and-drop reordering. */
    isDisabled?: boolean;
    /** SortableJS animation duration in milliseconds. */
    animation?: number;
    /** Optional Bootstrap or BSE surface variant for each card. */
    colorVariant?: BseBaseVariant;
    /** Called when items are reordered. */
    onchange?: (items: T[]) => void;
    /** Reference to the root `.bse-sortable-cards` element. */
    elementRef?: HTMLDivElement | null;
  };

  let {
    animation = 150,
    children,
    class: className,
    colorVariant,
    elementRef = $bindable(null),
    handleIcon = "mdi:drag-vertical",
    isDisabled = false,
    items = $bindable([]),
    onchange,
    ...restOfProps
  }: Props = $props();

  let listEl = $state<HTMLDivElement | null>(null);
  let sortable: Sortable | undefined;

  let cardSurfaceClass = $derived.by(() => {
    if (!colorVariant) return "";
    if (
      colorVariant.startsWith("body-") ||
      colorVariant.startsWith("base-")
    ) {
      return `bg-${colorVariant} text-body`;
    }
    return `text-bg-${colorVariant}`;
  });

  onMount(() => {
    if (!listEl) return;

    sortable = Sortable.create(listEl, {
      animation,
      handle: ".bse-sortable-handle",
      disabled: isDisabled,
      forceFallback: true,
      onStart: () => {
        document.body.classList.add("bse-sortable-grabbing");
      },
      onEnd: () => {
        document.body.classList.remove("bse-sortable-grabbing");
      },
      onUpdate: async (evt) => {
        if (evt.oldIndex === undefined || evt.newIndex === undefined) return;
        const next = [...items];
        const [moved] = next.splice(evt.oldIndex, 1);
        next.splice(evt.newIndex, 0, moved);
        // Reset briefly so SortableJS DOM reordering stays in sync with keyed Svelte #each
        items = [];
        await tick();
        items = next;
        onchange?.(next);
      },
    });
  });

  onDestroy(() => {
    sortable?.destroy();
    if (typeof document !== "undefined") {
      document.body.classList.remove("bse-sortable-grabbing");
    }
  });

  $effect(() => {
    sortable?.option("disabled", isDisabled);
  });

  $effect(() => {
    if (elementRef !== listEl) {
      elementRef = listEl;
    }
  });
</script>

<div
  bind:this={listEl}
  class={["bse-sortable-cards", className]}
  {...restOfProps}
>
  {#each items as item, index (index)}
    <div class={["card bse-sortable-card", cardSurfaceClass]}>
      <div
        class={["bse-sortable-handle", isDisabled && "is-disabled"]}
        aria-hidden="true"
      >
        <Icon icon={handleIcon} width="20" height="20" />
      </div>
      <div class="flex-fill min-w-0">
        {#if children}
          {@render children(item, index)}
        {:else}
          <div class="py-2 px-3">{item}</div>
        {/if}
      </div>
    </div>
  {/each}
</div>
