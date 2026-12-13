<script lang="ts">
  import { onMount, type Snippet } from "svelte";
  import { asset, resolve } from "$app/paths";
  import { page } from "$app/state";
  import bseCssUrl from "@ngblaylock/bootstrap-extensions/css?url";
  import customSiteCssUrl from "#lib/scss/site.scss?url";

  type NavHref =
    | "/"
    | "/configuration"
    | "/app-nav"
    | "/avatar"
    | "/button"
    | "/container"
    | "/data-table"
    | "/dev-tools"
    | "/rich-text-input"
    | "/safe-html"
    | "/segmented-control"
    | "/select"
    | "/side-nav"
    | "/sortable-cards"
    | "/theme-switch"
    | "/toaster";

  const NAV_ITEMS: { href: NavHref; label: string }[] = [
    { href: "/", label: "Home" },
    { href: "/configuration", label: "Configuration" },
    { href: "/app-nav", label: "AppNav" },
    { href: "/avatar", label: "Avatar" },
    { href: "/button", label: "Button" },
    { href: "/container", label: "Container" },
    { href: "/data-table", label: "DataTable" },
    { href: "/dev-tools", label: "Dev Tools" },
    { href: "/rich-text-input", label: "RichTextInput" },
    { href: "/safe-html", label: "SafeHtml" },
    { href: "/segmented-control", label: "SegmentedControl" },
    { href: "/select", label: "Select" },
    { href: "/side-nav", label: "SideNav" },
    { href: "/sortable-cards", label: "SortableCards" },
    { href: "/theme-switch", label: "Theme Switch" },
    { href: "/toaster", label: "Toaster" },
  ];

  let { children }: { children: Snippet } = $props();

  let cssType = $state<"default" | "custom">("default");
  let sidebarOpen = $state(false);
  let docsMenuOpen = $state(false);
  let docsMenuBtnRef = $state<HTMLButtonElement | null>(null);
  let docsMenuListRef = $state<HTMLUListElement | null>(null);

  function handleDocsMenuKeydown(event: KeyboardEvent) {
    if (!docsMenuOpen && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault();
      docsMenuOpen = true;
      return;
    }
    if (!docsMenuOpen || !docsMenuListRef) return;

    const items = Array.from(
      docsMenuListRef.querySelectorAll<HTMLAnchorElement>("a.dropdown-item"),
    );
    if (items.length === 0) return;
    const currentIdx = items.indexOf(document.activeElement as HTMLAnchorElement);

    if (event.key === "ArrowDown") {
      event.preventDefault();
      const nextIdx = currentIdx < 0 ? 0 : (currentIdx + 1) % items.length;
      items[nextIdx]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const prevIdx =
        currentIdx <= 0 ? items.length - 1 : (currentIdx - 1 + items.length) % items.length;
      items[prevIdx]?.focus();
    }
  }
  let vanillaDocsUrl = $derived(
    import.meta.env.DEV ? "http://localhost:8080/" : "/bootstrap-extensions/",
  );
  let year = $derived(new Date().getFullYear());

  function applyCssType(next: "default" | "custom") {
    cssType = next;
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("cssType", next);
    }
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle(
        "bse-use-custom",
        next === "custom",
      );
    }
  }

  onMount(() => {
    const stored =
      localStorage.getItem("cssType") === "custom" ? "custom" : "default";
    applyCssType(stored);
  });

  function isActiveRoute(href: NavHref): boolean {
    const normalize = (p: string) => p.replace(/\/+$/, "") || "/";
    const current = normalize(page.url.pathname);
    const resolved = normalize(resolve(href));
    if (href === "/") {
      return current === resolved;
    }
    return current === resolved || current.startsWith(`${resolved}/`);
  }

  let activeNavItem = $derived(
    NAV_ITEMS.find((item) => isActiveRoute(item.href)),
  );
</script>

<svelte:window
  onkeydown={(e) => {
    if (e.key === "Escape") {
      if (docsMenuOpen) {
        docsMenuOpen = false;
        docsMenuBtnRef?.focus();
      }
      sidebarOpen = false;
    }
  }}
  onclick={(e) => {
    const target = e.target;
    if (docsMenuOpen && target instanceof Element && !target.closest(".bse-docs-switcher")) {
      docsMenuOpen = false;
    }
  }}
/>

<svelte:head>
  <link
    rel="icon"
    type="image/svg+xml"
    href={asset(
      cssType === "custom"
        ? "favicon-dev-alt.svg"
        : import.meta.env.DEV
          ? "favicon-dev.svg"
          : "favicon.svg",
    )}
  />
  {#if cssType === "custom"}
    <link rel="stylesheet" href={customSiteCssUrl} />
    <link rel="preload" as="style" href={bseCssUrl} />
  {:else}
    <link
      rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
      crossorigin="anonymous"
    />
    <link rel="stylesheet" href={bseCssUrl} />
    <link rel="preload" as="style" href={customSiteCssUrl} />
  {/if}
</svelte:head>

<div class="d-flex flex-column min-vh-100">
  <a
    href="#main-content"
    class="visually-hidden-focusable position-fixed top-0 start-0 m-2 z-3 btn btn-primary btn-sm"
    >Skip to main content</a
  >
  <BeDevToolbar
    title="Development (Svelte Docs)"
    links={[
      {
        label: "GitHub Project",
        href: "https://github.com/users/ngblaylock/projects/20",
        icon: "mdi:github",
      },
      {
        label: "Vanilla Docs",
        href: vanillaDocsUrl,
        target: "_self",
        icon: "mdi:bootstrap",
      },
      {
        label: "Prod",
        href: "https://ngblaylock.github.io/bootstrap-extensions/svelte/",
        icon: "mdi:open-in-new",
      },
    ]}
  />

  <BeSideNav
    bind:isOpen={sidebarOpen}
    class="flex-fill"
    style="--bse-side-nav-width: 260px; --bse-side-nav-bg: var(--bse-base-1)"
  >
    {#snippet header()}
      <a
        href={resolve("/")}
        class="d-flex align-items-center gap-2 link-base-i1 text-decoration-none"
      >
        <img
          src={asset("favicon.svg")}
          alt="Bootstrap Extensions Logo"
          style="max-width: 28px"
        />
        <span class="h6 m-0">Bootstrap Extensions</span>
      </a>
    {/snippet}

    {#snippet tools()}
      <BeThemeSwitch
        order={["dark", "light"]}
        size="sm"
        id="mobile-theme-switch"
        class="d-lg-none flex-shrink-0"
      />
    {/snippet}

    {#snippet navContent()}
      <div class="px-3">
        <div
          class="dropdown mb-3 bse-docs-switcher"
          role="presentation"
          onkeydown={handleDocsMenuKeydown}
        >
          <button
            bind:this={docsMenuBtnRef}
            class="btn btn-base-4 btn-sm w-100 d-flex align-items-center justify-content-between py-2 px-3"
            type="button"
            aria-expanded={docsMenuOpen}
            aria-label="Select documentation version"
            onclick={() => (docsMenuOpen = !docsMenuOpen)}
          >
            <span class="d-flex align-items-center gap-2 fw-medium">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 256 308" aria-hidden="true">
                <path d="M0 0h256v308H0z" fill="none" />
                <path fill="#ff3e00" d="M239.682 40.707C211.113-.182 154.69-12.301 113.895 13.69L42.247 59.356a82.2 82.2 0 0 0-37.135 55.056a86.57 86.57 0 0 0 8.536 55.576a82.4 82.4 0 0 0-12.296 30.719a87.6 87.6 0 0 0 14.964 66.244c28.574 40.893 84.997 53.007 125.787 27.016l71.648-45.664a82.18 82.18 0 0 0 37.135-55.057a86.6 86.6 0 0 0-8.53-55.577a82.4 82.4 0 0 0 12.29-30.718a87.57 87.57 0 0 0-14.963-66.244" />
                <path fill="#fff" d="M106.889 270.841c-23.102 6.007-47.497-3.036-61.103-22.648a52.7 52.7 0 0 1-9.003-39.85a50 50 0 0 1 1.713-6.693l1.35-4.115l3.671 2.697a92.5 92.5 0 0 0 28.036 14.007l2.663.808l-.245 2.659a16.07 16.07 0 0 0 2.89 10.656a17.14 17.14 0 0 0 18.397 6.828a15.8 15.8 0 0 0 4.403-1.935l71.67-45.672a14.92 14.92 0 0 0 6.734-9.977a15.92 15.92 0 0 0-2.713-12.011a17.16 17.16 0 0 0-18.404-6.832a15.8 15.8 0 0 0-4.396 1.933l-27.35 17.434a52.3 52.3 0 0 1-14.553 6.391c-23.101 6.007-47.497-3.036-61.101-22.649a52.68 52.68 0 0 1-9.004-39.849a49.43 49.43 0 0 1 22.34-33.114l71.664-45.677a52.2 52.2 0 0 1 14.563-6.398c23.101-6.007 47.497 3.036 61.101 22.648a52.7 52.7 0 0 1 9.004 39.85a51 51 0 0 1-1.713 6.692l-1.35 4.116l-3.67-2.693a92.4 92.4 0 0 0-28.037-14.013l-2.664-.809l.246-2.658a16.1 16.1 0 0 0-2.89-10.656a17.14 17.14 0 0 0-18.398-6.828a15.8 15.8 0 0 0-4.402 1.935l-71.67 45.674a14.9 14.9 0 0 0-6.73 9.975a15.9 15.9 0 0 0 2.709 12.012a17.16 17.16 0 0 0 18.404 6.832a15.8 15.8 0 0 0 4.402-1.935l27.345-17.427a52.2 52.2 0 0 1 14.552-6.397c23.101-6.006 47.497 3.037 61.102 22.65a52.68 52.68 0 0 1 9.003 39.848a49.45 49.45 0 0 1-22.34 33.12l-71.664 45.673a52.2 52.2 0 0 1-14.563 6.398" />
              </svg>
              <span>Svelte 5</span>
            </span>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
              <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/>
            </svg>
          </button>
          <ul
            bind:this={docsMenuListRef}
            class={["dropdown-menu w-100", docsMenuOpen && "show"]}
          >
            <li>
              <a
                class="dropdown-item d-flex align-items-center gap-2 py-2"
                href={vanillaDocsUrl}
                onclick={() => (docsMenuOpen = false)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 128 128" aria-hidden="true">
                  <path d="M0 0h128v128H0z" fill="none" />
                  <defs>
                    <linearGradient id="SVGog8GhbrR" x1="76.079" x2="523.48" y1="10.798" y2="365.95" gradientTransform="translate(1.11 14.613)scale(.24566)" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stop-color="#9013fe" />
                      <stop offset="1" stop-color="#6610f2" />
                    </linearGradient>
                    <linearGradient id="SVGgmyambZz" x1="193.51" x2="293.51" y1="109.74" y2="278.87" gradientTransform="translate(0 52)" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stop-color="#fff" />
                      <stop offset="1" stop-color="#f1e5fc" />
                    </linearGradient>
                    <filter id="SVGljEujZNk" width="197" height="249" x="161.9" y="135.46" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse">
                      <feFlood flood-opacity="0" result="BackgroundImageFix" />
                      <feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                      <feOffset dy="4" />
                      <feGaussianBlur stdDeviation="8" />
                      <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0" />
                      <feBlend in2="BackgroundImageFix" result="effect1_dropShadow" />
                      <feBlend in="SourceGraphic" in2="effect1_dropShadow" result="shape" />
                    </filter>
                  </defs>
                  <path fill="url(#SVGog8GhbrR)" d="M14.985 27.712c-.237-6.815 5.072-13.099 12.249-13.099h73.54c7.177 0 12.486 6.284 12.249 13.099c-.228 6.546.068 15.026 2.202 21.94c2.141 6.936 5.751 11.319 11.664 11.883v6.387c-5.913.564-9.523 4.947-11.664 11.883c-2.134 6.914-2.43 15.394-2.202 21.94c.237 6.815-5.072 13.098-12.249 13.098h-73.54c-7.177 0-12.486-6.284-12.249-13.098c.228-6.546-.068-15.026-2.203-21.94c-2.14-6.935-5.76-11.319-11.673-11.883v-6.387c5.913-.563 9.533-4.947 11.673-11.883c2.135-6.914 2.43-15.394 2.203-21.94" />
                  <path fill="url(#SVGgmyambZz)" d="M267.1 364.46c47.297 0 75.798-23.158 75.798-61.355c0-28.873-20.336-49.776-50.532-53.085v-1.203c22.185-3.609 39.594-24.211 39.594-47.219c0-32.783-25.882-54.138-65.322-54.138h-88.74v217zm-54.692-189.48h45.911c24.958 0 39.131 11.128 39.131 31.279c0 21.505-16.484 33.535-46.372 33.535h-38.67zm0 161.96v-71.431h45.602c32.661 0 49.608 12.03 49.608 35.49c0 23.459-16.484 35.941-47.605 35.941z" filter="url(#SVGljEujZNk)" transform="translate(1.494 2.203)scale(.24566)" />
                </svg>
                <span>Vanilla Bootstrap</span>
              </a>
            </li>
            <li>
              <a
                class="dropdown-item active d-flex align-items-center gap-2 py-2"
                href={resolve("/")}
                aria-current="page"
                onclick={() => {
                  docsMenuOpen = false;
                  sidebarOpen = false;
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 256 308" aria-hidden="true">
                  <path d="M0 0h256v308H0z" fill="none" />
                  <path fill="#ff3e00" d="M239.682 40.707C211.113-.182 154.69-12.301 113.895 13.69L42.247 59.356a82.2 82.2 0 0 0-37.135 55.056a86.57 86.57 0 0 0 8.536 55.576a82.4 82.4 0 0 0-12.296 30.719a87.6 87.6 0 0 0 14.964 66.244c28.574 40.893 84.997 53.007 125.787 27.016l71.648-45.664a82.18 82.18 0 0 0 37.135-55.057a86.6 86.6 0 0 0-8.53-55.577a82.4 82.4 0 0 0 12.29-30.718a87.57 87.57 0 0 0-14.963-66.244" />
                  <path fill="#fff" d="M106.889 270.841c-23.102 6.007-47.497-3.036-61.103-22.648a52.7 52.7 0 0 1-9.003-39.85a50 50 0 0 1 1.713-6.693l1.35-4.115l3.671 2.697a92.5 92.5 0 0 0 28.036 14.007l2.663.808l-.245 2.659a16.07 16.07 0 0 0 2.89 10.656a17.14 17.14 0 0 0 18.397 6.828a15.8 15.8 0 0 0 4.403-1.935l71.67-45.672a14.92 14.92 0 0 0 6.734-9.977a15.92 15.92 0 0 0-2.713-12.011a17.16 17.16 0 0 0-18.404-6.832a15.8 15.8 0 0 0-4.396 1.933l-27.35 17.434a52.3 52.3 0 0 1-14.553 6.391c-23.101 6.007-47.497-3.036-61.101-22.649a52.68 52.68 0 0 1-9.004-39.849a49.43 49.43 0 0 1 22.34-33.114l71.664-45.677a52.2 52.2 0 0 1 14.563-6.398c23.101-6.007 47.497 3.036 61.101 22.648a52.7 52.7 0 0 1 9.004 39.85a51 51 0 0 1-1.713 6.692l-1.35 4.116l-3.67-2.693a92.4 92.4 0 0 0-28.037-14.013l-2.664-.809l.246-2.658a16.1 16.1 0 0 0-2.89-10.656a17.14 17.14 0 0 0-18.398-6.828a15.8 15.8 0 0 0-4.402 1.935l-71.67 45.674a14.9 14.9 0 0 0-6.73 9.975a15.9 15.9 0 0 0 2.709 12.012a17.16 17.16 0 0 0 18.404 6.832a15.8 15.8 0 0 0 4.402-1.935l27.345-17.427a52.2 52.2 0 0 1 14.552-6.397c23.101-6.006 47.497 3.037 61.102 22.65a52.68 52.68 0 0 1 9.003 39.848a49.45 49.45 0 0 1-22.34 33.12l-71.664 45.673a52.2 52.2 0 0 1-14.563 6.398" />
                </svg>
                <span>Svelte 5</span>
              </a>
            </li>
          </ul>
        </div>

        <nav class="nav nav-pills flex-column gap-1 mb-3" aria-label="Svelte extensions">
          {#each NAV_ITEMS as item (item.href)}
            <a
              href={resolve(item.href)}
              class={["nav-link", isActiveRoute(item.href) && "active"]}
            >
              {item.label}
            </a>
          {/each}
        </nav>

        <div class="border-top pt-3">
          <fieldset>
            <legend class="h6">CSS Type</legend>
            <div class="form-check">
              <input
                class="form-check-input"
                type="radio"
                name="cssTypeRadio"
                id="cssTypeRadioDefault"
                value="default"
                checked={cssType === "default"}
                onchange={() => applyCssType("default")}
              />
              <label class="form-check-label" for="cssTypeRadioDefault">
                Default Bootstrap
              </label>
            </div>
            <div class="form-check">
              <input
                class="form-check-input"
                type="radio"
                name="cssTypeRadio"
                id="cssTypeRadioCustom"
                value="custom"
                checked={cssType === "custom"}
                onchange={() => applyCssType("custom")}
              />
              <label class="form-check-label" for="cssTypeRadioCustom">
                Custom Sass
              </label>
            </div>
          </fieldset>
        </div>
      </div>
    {/snippet}

    <header
      class="navbar sticky-top d-none d-lg-flex bg-base-1 border-bottom border-base-4 px-3 px-md-4"
      style:top={import.meta.env.DEV ? "1rem" : undefined}
      style:z-index="1020"
    >
      <nav aria-label="breadcrumb">
        <ol class="breadcrumb mb-0 small">
          {#if !activeNavItem || activeNavItem.href === "/"}
            <li class="breadcrumb-item active" aria-current="page">Svelte 5</li>
          {:else}
            <li class="breadcrumb-item">
              <a href={resolve("/")} class="link-base-i2 text-decoration-none">Svelte 5</a>
            </li>
            <li class="breadcrumb-item active" aria-current="page">
              {activeNavItem.label}
            </li>
          {/if}
        </ol>
      </nav>

      <BeThemeSwitch
        order={["dark", "light"]}
        size="sm"
        id="main-theme-switch"
        class="flex-shrink-0"
      />
    </header>

      <main id="main-content" tabindex="-1" class="flex-fill px-3 px-md-4 py-4">
        {@render children()}
      </main>

      <footer class="border-top border-base-4 px-3 px-md-4 py-3 mt-auto">
        <div class="row gy-2">
          <div class="col-md-6 text-center text-md-start">
            <div
              class="d-flex flex-column align-items-center flex-md-row gap-3 flex-wrap justify-content-center justify-content-md-start"
            >
              <svg
                width="271"
                height="185"
                viewBox="0 0 271 185"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style="width: 35px; height: auto"
                class="nb-logo"
                aria-hidden="true"
              >
                <path
                  d="M244.315 158.873C238.31 165.152 228.483 168.427 214.561 168.427H164.333V96.9072H205.825C237.218 96.9072 253.051 109.464 253.051 134.578C253.051 144.405 250.048 152.322 244.315 158.873ZM164.333 16.6517H208.828C233.942 16.6517 246.499 27.0248 246.499 47.7711C246.499 57.8713 242.677 66.0607 235.307 72.0662C227.937 78.0717 217.017 80.8015 202.55 80.8015H164.333V16.6517ZM145.77 168.154H130.756V16.6517H145.77V168.154ZM260.421 103.186C253.869 95.2693 245.134 90.0827 234.488 87.3529C243.496 84.0772 250.594 78.8906 255.78 72.0662C260.967 65.2417 263.697 57.3254 263.697 48.0441C263.697 34.3952 259.329 22.9301 250.321 13.6489C241.312 4.64063 227.118 0 207.19 0H112.194V91.4476L56.2335 0H37.398L112.194 124.478V152.868C110.01 148.773 18.8355 0 18.8355 0H0V184.806H18.5625V34.1222C19.1085 34.9412 111.921 184.806 111.921 184.806H211.285C232.031 184.806 247.045 179.892 256.326 169.792C265.608 159.692 270.248 147.681 270.248 133.213C270.248 120.929 266.972 111.102 260.421 103.186Z"
                  fill="#680909"
                ></path>
              </svg>
              <span>
                ©
                <a
                  href="https://nathanblaylock.com"
                  target="_blank"
                  rel="noopener"
                  class="link-base-i1"
                >
                  Nathan Blaylock
                </a>
                {year}
                <a
                  class="ms-3 link-base-i4"
                  href="https://nathanblaylock.com/privacy/"
                  target="_blank"
                  rel="noopener"
                >
                  Privacy
                </a>
              </span>
            </div>
          </div>
          <div class="col-md-6">
            <div
              class="hstack column-gap-3 flex-wrap justify-content-center justify-content-md-end"
            >
              <a
                class="link-base-i4"
                href="https://github.com/ngblaylock/bootstrap-extensions"
                target="_blank"
                rel="noopener"
              >
                GitHub
              </a>
              <a
                class="link-base-i4"
                href="https://www.npmjs.com/package/@ngblaylock/bootstrap-extensions"
                target="_blank"
                rel="noopener"
              >
                NPM
              </a>
              <a
                class="link-base-i4"
                href="https://www.jsdelivr.com/package/npm/@ngblaylock/bootstrap-extensions"
                target="_blank"
                rel="noopener"
              >
                jsDelivr
              </a>
              <a class="link-base-i4" href={vanillaDocsUrl}>Vanilla Docs</a>
              <a
                class="link-base-i4"
                href={import.meta.env.DEV
                  ? "http://localhost:8080/llms.txt"
                  : "/bootstrap-extensions/llms.txt"}
              >
                llms.txt
              </a>
              <span>v{__BSE_VERSION__}</span>
            </div>
          </div>
        </div>
      </footer>
  </BeSideNav>

  <BeToaster />
</div>

<style>
  :global([data-bs-theme="dark"]) svg.nb-logo path {
    fill: var(--bse-base-i1);
  }

  :global(.side-nav .nav-link) {
    transition: none;
  }
</style>
