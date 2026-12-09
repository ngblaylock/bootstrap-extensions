import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { DevToolbarLink } from "./types.js";
type Props = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
    /** Toolbar label or custom snippet on the left side. */
    title?: string | Snippet;
    /** Quick links rendered as small buttons on the right side. */
    links?: DevToolbarLink[];
    /** Extra custom controls rendered alongside `links`. */
    children?: Snippet;
    /** Collapse the toolbar into the `.dev-toolbar-collapse-container` strip until hovered/focused. */
    isCollapsible?: boolean;
    /** Stick the toolbar to the top edge of the viewport (`position-sticky top-0`). */
    isSticky?: boolean;
    /** CSS `z-index` applied when sticky or layered above content. */
    zIndex?: number;
    /** Value set on `body { --dev-toolbar-offset }`, or `false` to skip setting it. */
    offset?: string | false;
    /** Render the floating `<DevMqHelper />` breakpoint indicator when visible. */
    hasMqHelper?: boolean;
    /** Whether the toolbar is rendered. Defaults to `import.meta.env.DEV`. */
    isShown?: boolean;
    /** Reference to the root toolbar element. */
    elementRef?: HTMLDivElement | null;
};
declare const DevToolbar: import("svelte").Component<Props, {}, "elementRef">;
type DevToolbar = ReturnType<typeof DevToolbar>;
export default DevToolbar;
