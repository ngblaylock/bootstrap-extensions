<script lang="ts">
  import {
    Container as BsContainer,
    type ContainerRootProps,
  } from "@winkintel/bootstrap-svelte";
  import type { BseMaxBreakpoint } from "./types.js";

  type Props = ContainerRootProps & {
    /** Caps container max-width at the given breakpoint (`container-max-<bp>`). */
    maxBreakpoint?: BseMaxBreakpoint;
  };

  let {
    children,
    class: className,
    elementRef = $bindable(null),
    maxBreakpoint,
    ...restOfProps
  }: Props = $props();

  let mergedClass = $derived([
    maxBreakpoint && `container-max-${maxBreakpoint}`,
    className,
  ]);
</script>

<BsContainer bind:elementRef class={mergedClass} {...restOfProps}>
  {@render children?.()}
</BsContainer>
