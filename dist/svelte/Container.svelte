<script lang="ts" module>
  import type { ContainerRootProps } from "@winkintel/bootstrap-svelte";
  import type { BseMaxBreakpoint } from "./types.js";

  export type BseContainerProps = ContainerRootProps & {
    /** Caps container max-width at the given breakpoint (`container-max-<bp>`). */
    max?: BseMaxBreakpoint;
  };
</script>

<script lang="ts">
  import { Container as BsContainer } from "@winkintel/bootstrap-svelte";

  let {
    children,
    class: className,
    elementRef = $bindable(null),
    max,
    ...restOfProps
  }: BseContainerProps = $props();

  let mergedClass = $derived([max && `container-max-${max}`, className]);
</script>

<BsContainer bind:elementRef class={mergedClass} {...restOfProps}>
  {@render children?.()}
</BsContainer>
