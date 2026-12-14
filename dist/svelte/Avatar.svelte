<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  type Props = HTMLAttributes<HTMLDivElement> & {
    /** Image source URL for the avatar. Falls back to the default silhouette when omitted or failed to load. */
    src?: string;
    /** Accessible label describing the avatar image. */
    alt?: string;
    /** Avatar width/height (`48` -> `'48px'`, or any CSS length like `'3.5em'`). */
    size?: string | number;
    /** CSS `background-position` for the image (defaults to `--bse-avatar-position` / `'top center'`). */
    position?: string;
    /** Reference to the root wrapper element. */
    elementRef?: HTMLDivElement | null;
  };

  let {
    alt,
    class: className,
    elementRef = $bindable(null),
    position,
    size = 48,
    src,
    ...restOfProps
  }: Props = $props();

  let derivedSize = $derived(isNaN(+size) ? String(size) : `${size}px`);
</script>

<div
  bind:this={elementRef}
  class={["d-inline-flex position-relative", className]}
  role={alt ? "img" : undefined}
  aria-label={alt || undefined}
  aria-hidden={alt ? undefined : "true"}
  {...restOfProps}
>
  <div
    class="avatar position-absolute"
    style:width={derivedSize}
    style:transform="scale(0.95)"
  ></div>
  <div
    class="avatar position-relative"
    style:width={derivedSize}
    style:background-image={src ? `url("${src}")` : undefined}
    style:background-position={position}
  ></div>
</div>
