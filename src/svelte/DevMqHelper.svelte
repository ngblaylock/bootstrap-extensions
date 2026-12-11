<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  type Props = HTMLAttributes<HTMLDivElement> & {
    /** Whether the helper is rendered. Defaults to `import.meta.env.DEV`. */
    isShown?: boolean;
    /** Reference to the underlying helper element. */
    elementRef?: HTMLDivElement | null;
  };

  let {
    class: className,
    elementRef = $bindable(null),
    isShown = Boolean(import.meta.env?.DEV),
    ...restOfProps
  }: Props = $props();
</script>

{#if isShown}
  <div
    bind:this={elementRef}
    class={["dev-mq-helper", className]}
    aria-hidden="true"
    {...restOfProps}
  ></div>
{/if}
