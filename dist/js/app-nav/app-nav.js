(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports) :
  typeof define === 'function' && define.amd ? define(['exports'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.bseAppNav = {}));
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

  exports.initAppNav = initAppNav;
  exports.toggleAppNav = toggleAppNav;

}));
