import { type Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { BseBaseVariant, DefaultBseMaxBreakpoint } from "./types.js";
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
    toggler?: Snippet<[{
        toggle: () => void;
        isOpen: boolean;
    }]>;
    /** Optional override for the mobile offcanvas close button. */
    closeButton?: Snippet<[{
        close: () => void;
    }]>;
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
declare const SideNav: import("svelte").Component<Props, {}, "elementRef" | "isOpen">;
type SideNav = ReturnType<typeof SideNav>;
export default SideNav;
