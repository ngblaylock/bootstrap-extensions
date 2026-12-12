/**
 * Toggles the `.expanded` class on an `.app-nav-container` element and syncs
 * `aria-expanded` on any associated `[data-bse-toggle="app-nav"]` triggers.
 *
 * @param {Element} container - The `.app-nav-container` element to toggle.
 * @param {boolean} [force] - Optional explicit expanded state.
 * @returns {boolean} The resulting expanded state.
 */
export function toggleAppNav(container: Element, force?: boolean): boolean;
/**
 * Registers delegated click handling for `[data-bse-toggle="app-nav"]` triggers.
 * Safe to call multiple times or during SSR.
 */
export function initAppNav(): void;
