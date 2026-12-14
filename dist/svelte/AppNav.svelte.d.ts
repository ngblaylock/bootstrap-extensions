import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { AppNavItems, BseBaseVariant } from "./types.js";
type Props = HTMLAttributes<HTMLDivElement> & {
    /** Data-driven brand and navigation links for the app rail / bottom bar. */
    navItems?: AppNavItems;
    /** Custom snippet replacing the default `navItems` rendering inside `.app-nav`. */
    navContent?: Snippet;
    /** Main page content rendered alongside/above the app navigation. */
    children?: Snippet;
    /** Bootstrap or BSE surface color variant applied to `.app-nav` (defaults to CSS `--bse-app-nav-bg` / primary). */
    colorVariant?: BseBaseVariant;
    /** Explicit Bootstrap color scheme (`data-bs-theme="light" | "dark"`). Auto-inferred for dark surfaces when omitted. */
    colorScheme?: "light" | "dark";
    /** Allow expanding/collapsing the desktop rail on `xl+` viewports. */
    isCollapsible?: boolean;
    /** Current expanded state of the desktop rail (`$bindable`). */
    isExpanded?: boolean;
    /** Top offset (e.g., `"56px"`) when used below a sticky top navbar. Sets `--bse-navbar-offset`. */
    topOffset?: string;
    /** Reference to the root `.app-nav-container` element. */
    elementRef?: HTMLDivElement | null;
};
declare const AppNav: import("svelte").Component<Props, {}, "elementRef" | "isExpanded">;
type AppNav = ReturnType<typeof AppNav>;
export default AppNav;
