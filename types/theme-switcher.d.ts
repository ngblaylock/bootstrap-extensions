/**
 * Initializes the theme switcher at the time it is called. Safe to call multiple times (e.g., on HMR or SPA mount).
 */
export function initTheme(): void;
/**
 * Gets the current theme stored in localStorage
 * @returns {'light' | 'dark' | null}
 */
export function getStoredTheme(): "light" | "dark" | null;
/**
 * Toggles a theme to the next one
 * @param {(string | null)[]} [order] - The order of the themes to toggle through. If none is provided it will go through light -> dark -> system -> (repeat)
 * @example
 * toggleTheme(['light', 'dark', 'system']); // Default behavior
 * toggleTheme(['light', 'dark']); // Doesn't include 'system'
 */
export function toggleTheme(order?: (string | null)[] | undefined): void;
/**
 * Set the page to a specific theme
 * @param {'light' | 'dark' | 'system' | null | (string & {})} [theme] The desired theme to switch to. Pass "system" or omit/falsy to follow the OS preference.
 */
export function setTheme(theme?: (string & {}) | "light" | "dark" | "system" | null | undefined): void;
