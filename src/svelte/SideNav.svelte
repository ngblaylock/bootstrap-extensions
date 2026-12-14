<script lang="ts">
  import { CloseButton } from "@winkintel/bootstrap-svelte";
  import { tick, type Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { fade } from "svelte/transition";
  import type { BseBaseVariant, DefaultBseMaxBreakpoint } from "./types.js";

  const DARK_SURFACES = new Set([
    "primary",
    "secondary",
    "success",
    "danger",
    "dark",
  ]);

  type Props = HTMLAttributes<HTMLDivElement> & {
    /** Sidebar title text or custom snippet. */
    header?: string | Snippet;
    /** Optional title/content beside the mobile offcanvas close button (defaults to `header`; pass `false` to omit). */
    offcanvasHeader?: string | Snippet | false;
    /** Navigation content rendered inside the desktop sidebar / mobile offcanvas drawer. */
    navContent?: Snippet;
    /** Optional right-aligned actions rendered in `.side-nav-toolbar`. */
    tools?: Snippet;
    /** Optional override for the mobile menu toggle button. */
    toggler?: Snippet<[{ toggle: () => void; isOpen: boolean }]>;
    /** Optional override for the mobile offcanvas close button. */
    closeButton?: Snippet<[{ close: () => void }]>;
    /** Main content rendered beside the sidebar. */
    children?: Snippet;
    /** Bootstrap or BSE surface color variant applied to `.side-nav` and its mobile offcanvas. */
    colorVariant?: BseBaseVariant;
    /** Explicit Bootstrap color scheme (`data-bs-theme="light" | "dark"`). Auto-inferred for dark `colorVariant` values when omitted. */
    colorScheme?: "light" | "dark";
    /** Controls the mobile offcanvas drawer visibility (`$bindable`). */
    isOpen?: boolean;
    /** Breakpoint at which the offcanvas becomes an inline sticky sidebar. */
    expandBreakpoint?: DefaultBseMaxBreakpoint;
    /** Top offset (e.g., `"56px"`) when used below a sticky top navbar. Sets `--bse-navbar-offset`. */
    topOffset?: string;
    /** Reference to the root `.side-nav-container` element. */
    elementRef?: HTMLDivElement | null;
  };

  let {
    children,
    class: className,
    closeButton,
    colorScheme,
    colorVariant,
    elementRef = $bindable(null),
    expandBreakpoint = "lg",
    header,
    isOpen = $bindable(false),
    navContent,
    offcanvasHeader,
    style,
    toggler,
    tools,
    topOffset,
    ...restOfProps
  }: Props = $props();

  const uid = $props.id();
  const offcanvasId = `bse-sidenav-${uid}`;
  const labelId = `${offcanvasId}-label`;

  let asideRef = $state<HTMLElement | null>(null);
  let bodyRef = $state<HTMLDivElement | null>(null);
  let isHiding = $state(false);
  let hideTimeout: ReturnType<typeof setTimeout> | undefined;
  let previouslyFocused: HTMLElement | null = null;
  let shouldRestoreFocus = true;

  const FOCUSABLE_SELECTOR =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function getFocusableElements(): HTMLElement[] {
    if (!asideRef) return [];
    return Array.from(asideRef.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
      (el) => el.offsetParent !== null || el === document.activeElement,
    );
  }

  let effectiveOffcanvasHeader = $derived(
    offcanvasHeader === false ? undefined : (offcanvasHeader ?? header),
  );

  let surfaceClass = $derived.by(() => {
    if (!colorVariant) return "";
    if (
      colorVariant.startsWith("body-") ||
      colorVariant.startsWith("base-")
    ) {
      return `bg-${colorVariant} text-body`;
    }
    return `text-bg-${colorVariant}`;
  });

  let effectiveColorScheme = $derived.by(() => {
    if (colorScheme) return colorScheme;
    if (colorVariant && DARK_SURFACES.has(colorVariant)) return "dark";
    return undefined;
  });

  let containerStyle = $derived.by(() => {
    const offsetRule = topOffset ? `--bse-navbar-offset: ${topOffset}` : "";
    return [offsetRule, style].filter(Boolean).join("; ") || undefined;
  });

  $effect(() => {
    const el = bodyRef;
    if (!el) return;
    const onClick = (event: MouseEvent) => {
      if (!isOpen) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("a[href]")) {
        close(false);
      }
    };
    el.addEventListener("click", onClick);
    return () => el.removeEventListener("click", onClick);
  });

  $effect(() => {
    if (!isOpen) return;
    previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    shouldRestoreFocus = true;

    let cancelled = false;
    tick().then(() => {
      if (cancelled || !isOpen) return;
      const focusable = getFocusableElements();
      (focusable[0] ?? asideRef)?.focus();
    });

    const onKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "Tab" && asideRef) {
        const focusable = getFocusableElements();
        if (focusable.length === 0) {
          event.preventDefault();
          asideRef.focus();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && (active === first || !asideRef.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (active === last || !asideRef.contains(active))) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeydown);
    return () => {
      cancelled = true;
      window.removeEventListener("keydown", onKeydown);
      if (shouldRestoreFocus && previouslyFocused?.isConnected) {
        previouslyFocused.focus();
      }
      previouslyFocused = null;
    };
  });

  $effect(() => () => clearTimeout(hideTimeout));

  function toggle() {
    if (isOpen) {
      close();
    } else {
      clearTimeout(hideTimeout);
      isHiding = false;
      isOpen = true;
    }
  }

  function close(restoreFocus = true) {
    if (!isOpen) return;
    shouldRestoreFocus = restoreFocus;
    isHiding = true;
    isOpen = false;
    clearTimeout(hideTimeout);
    hideTimeout = setTimeout(() => {
      isHiding = false;
    }, 350);
  }

  function handleTransitionEnd(event: TransitionEvent) {
    if (event.target === asideRef && !isOpen && isHiding) {
      clearTimeout(hideTimeout);
      isHiding = false;
    }
  }
</script>

<div
  bind:this={elementRef}
  class={["side-nav-container", `side-nav-expand-${expandBreakpoint}`, className]}
  style={containerStyle}
  {...restOfProps}
>
  <nav
    class={["side-nav navbar", surfaceClass]}
    data-bs-theme={effectiveColorScheme}
    aria-label="Side navigation"
  >
    <div class="side-nav-toolbar">
      {#if toggler}
        {@render toggler({ toggle, isOpen })}
      {:else}
        <button
          type="button"
          class="navbar-toggler d-{expandBreakpoint}-none"
          title="Toggle navigation"
          aria-label="Toggle navigation"
          aria-controls={offcanvasId}
          aria-expanded={isOpen}
          onclick={toggle}
        >
          <span class="navbar-toggler-icon"></span>
        </button>
      {/if}

      {#if header}
        <div id={labelId} class="side-nav-header">
          {#if typeof header === "string"}
            {header}
          {:else}
            {@render header()}
          {/if}
        </div>
      {/if}

      {#if tools}
        <div class="side-nav-tools">
          {@render tools()}
        </div>
      {/if}
    </div>

    <aside
      bind:this={asideRef}
      id={offcanvasId}
      class={[
        `offcanvas-${expandBreakpoint}`,
        "offcanvas-start",
        surfaceClass,
        isOpen && "show",
        isHiding && "hiding",
      ]}
      data-bs-theme={effectiveColorScheme}
      tabindex="-1"
      role={isOpen ? "dialog" : undefined}
      aria-modal={isOpen ? "true" : undefined}
      aria-labelledby={header ? labelId : undefined}
      ontransitionend={handleTransitionEnd}
    >
      <div class="offcanvas-header d-{expandBreakpoint}-none border-bottom">
        {#if effectiveOffcanvasHeader}
          <div class="offcanvas-title h5 mb-0">
            {#if typeof effectiveOffcanvasHeader === "string"}
              {effectiveOffcanvasHeader}
            {:else}
              {@render effectiveOffcanvasHeader()}
            {/if}
          </div>
        {/if}
        {#if closeButton}
          <div class="ms-auto">
            {@render closeButton({ close })}
          </div>
        {:else}
          <CloseButton
            class="ms-auto"
            aria-label="Close navigation"
            onclick={() => close()}
          />
        {/if}
      </div>
      <div bind:this={bodyRef} class="offcanvas-body">
        {@render navContent?.()}
      </div>
    </aside>

    {#if isOpen}
      <div
        class="offcanvas-backdrop fade show d-{expandBreakpoint}-none"
        aria-hidden="true"
        transition:fade={{ duration: 150 }}
        onclick={() => close()}
      ></div>
    {/if}
  </nav>

  <div class="side-nav-main">
    {@render children?.()}
  </div>
</div>
