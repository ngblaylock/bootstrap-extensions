(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports) :
  typeof define === 'function' && define.amd ? define(['exports'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.bse = {}));
})(this, (function (exports) { 'use strict';

  let listenerAttached = false;

  /**
   * Safely queries a DOM element by selector, returning null on invalid selectors.
   * @param {string | null} selector
   * @returns {Element | null}
   */
  function safeQuerySelector(selector) {
    if (!selector || typeof document === "undefined") return null;
    try {
      return document.querySelector(selector);
    } catch {
      return null;
    }
  }

  /**
   * Toggles the `.expanded` class on an `.app-nav-container` element and syncs
   * `aria-expanded` on any associated `[data-bse-toggle="app-nav"]` triggers.
   *
   * @param {Element} container - The `.app-nav-container` element to toggle.
   * @param {boolean} [force] - Optional explicit expanded state.
   * @returns {boolean} The resulting expanded state.
   */
  function toggleAppNav(container, force) {
    const expanded =
      typeof force === "boolean"
        ? container.classList.toggle("expanded", force)
        : container.classList.toggle("expanded");

    const triggers = new Set(
      container.querySelectorAll('[data-bse-toggle="app-nav"]'),
    );
    if (typeof document !== "undefined") {
      document
        .querySelectorAll('[data-bse-toggle="app-nav"][data-bse-target]')
        .forEach((trigger) => {
          const selector = trigger.getAttribute("data-bse-target");
          if (safeQuerySelector(selector) === container) {
            triggers.add(trigger);
          }
        });
    }

    triggers.forEach((trigger) => {
      trigger.setAttribute("aria-expanded", String(expanded));
    });

    return expanded;
  }

  /**
   * @param {MouseEvent} event
   */
  function handleDocumentClick(event) {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const trigger = target.closest('[data-bse-toggle="app-nav"]');
    if (!trigger) return;

    const selector = trigger.getAttribute("data-bse-target");
    const container = selector
      ? safeQuerySelector(selector)
      : trigger.closest(".app-nav-container");

    if (!container) return;

    toggleAppNav(container);
  }

  /**
   * Registers delegated click handling for `[data-bse-toggle="app-nav"]` triggers.
   * Safe to call multiple times or during SSR.
   */
  function initAppNav() {
    if (typeof document === "undefined" || listenerAttached) return;
    document.addEventListener("click", handleDocumentClick);
    listenerAttached = true;
  }

  initAppNav();

  var appNav = /*#__PURE__*/Object.freeze({
    __proto__: null,
    initAppNav: initAppNav,
    toggleAppNav: toggleAppNav
  });

  let isInitialized = false;

  /**
   * Normalizes a theme value. Falsy values and "system" (case-insensitive) resolve to null.
   * @param {string | null | undefined} [theme]
   * @returns {string | null}
   */
  const normalizeTheme = (theme) => {
    if (!theme) return null;
    const trimmed = theme.trim();
    if (!trimmed || trimmed.toLowerCase() === "system") return null;
    return trimmed;
  };

  /**
   * Set the UI checkbox to a specific state
   * @param {string | null | undefined} theme - The selected theme to set switches to
   */
  const setSwitches = (theme) => {
    if (typeof document === "undefined") return;
    const normalized = normalizeTheme(theme);
    const switches = document.querySelectorAll("[data-bse-theme-switch]");
    switches.forEach((s) => {
      if (!(s instanceof HTMLInputElement)) return;
      if (normalized === "dark") {
        s.checked = true;
        s.indeterminate = false;
      } else if (normalized === "light") {
        s.checked = false;
        s.indeterminate = false;
      } else {
        s.checked = true;
        s.indeterminate = true;
      }
    });
  };

  /**
   * Gets the current theme stored in localStorage
   * @returns {'light' | 'dark' | null}
   */
  const getStoredTheme = () => {
    if (typeof localStorage === "undefined") return null;
    try {
      return /** @type {'light' | 'dark' | null} */ (
        localStorage.getItem("bseTheme")
      );
    } catch {
      return null;
    }
  };

  /**
   * Set the page to a specific theme
   * @param {'light' | 'dark' | 'system' | null | (string & {})} [theme] The desired theme to switch to. Pass "system" or omit/falsy to follow the OS preference.
   */
  const setTheme = (theme) => {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    const normalized = normalizeTheme(theme);
    if (normalized) {
      try {
        localStorage.setItem("bseTheme", normalized);
      } catch {
        // Ignore storage errors (e.g., blocked storage or private browsing)
      }
      document.documentElement.setAttribute("data-bs-theme", normalized);
    } else {
      const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light";
      try {
        localStorage.removeItem("bseTheme");
      } catch {
        // Ignore storage errors (e.g., blocked storage or private browsing)
      }
      document.documentElement.setAttribute("data-bs-theme", preferredTheme);
    }
    setSwitches(normalized);
  };

  /**
   * Toggles a theme to the next one
   * @param {(string | null)[]} [order] - The order of the themes to toggle through. If none is provided it will go through light -> dark -> system -> (repeat)
   * @example
   * toggleTheme(['light', 'dark', 'system']); // Default behavior
   * toggleTheme(['light', 'dark']); // Doesn't include 'system'
   */
  const toggleTheme = (order = ["light", "dark", null]) => {
    if (!order.length) return;
    const storedTheme = normalizeTheme(getStoredTheme());
    const storedThemeIndex = order.findIndex(
      (o) => normalizeTheme(o) === storedTheme
    );
    if (storedThemeIndex < 0 || storedThemeIndex === order.length - 1) {
      setTheme(order[0]);
    } else {
      setTheme(order[storedThemeIndex + 1]);
    }
  };

  /**
   * @param {MouseEvent} e
   */
  const handleSwitchClick = (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    const themeSwitch = target.closest("[data-bse-theme-switch]");
    if (themeSwitch) {
      const themeSwitchValue = themeSwitch.getAttribute("data-bse-theme-switch");
      let order;
      if (themeSwitchValue) {
        order = themeSwitchValue
          .toLowerCase()
          .split(",")
          .map((i) => normalizeTheme(i));
      }
      toggleTheme(order);
    }
  };

  /**
   * @param {MediaQueryListEvent} e
   */
  const handleColorSchemeChange = (e) => {
    if (!normalizeTheme(getStoredTheme())) {
      document.documentElement.setAttribute(
        "data-bs-theme",
        e.matches ? "dark" : "light"
      );
    }
  };

  const handleDomReady = () => {
    setSwitches(getStoredTheme());
  };

  /**
   * Initializes the theme switcher at the time it is called. Safe to call multiple times (e.g., on HMR or SPA mount).
   */
  const initTheme = () => {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    setTheme(getStoredTheme());

    if (isInitialized) return;
    isInitialized = true;

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", handleDomReady, {
        once: true,
      });
    }

    document.addEventListener("click", handleSwitchClick);
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", handleColorSchemeChange);
  };

  // IIFE to apply the stored theme immediately in browser environments
  if (typeof window !== "undefined" && typeof module === "undefined") {
    (() => {
      initTheme();
    })();
  }

  var themeSwitcher = /*#__PURE__*/Object.freeze({
    __proto__: null,
    getStoredTheme: getStoredTheme,
    initTheme: initTheme,
    setTheme: setTheme,
    toggleTheme: toggleTheme
  });

  exports.appNav = appNav;
  exports.themeSwitcher = themeSwitcher;

}));
