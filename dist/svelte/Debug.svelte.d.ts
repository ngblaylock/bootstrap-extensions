import { type BundledTheme } from "shiki";
import type { HTMLAttributes } from "svelte/elements";
type ShikiTheme = BundledTheme | (string & {});
type Props = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
    /** Value to inspect and format. */
    data: unknown;
    /** Header label shown in the top-left of the card. */
    title?: string;
    /** Whether the card is rendered. Defaults to `import.meta.env.DEV`. */
    isShown?: boolean;
    /** Maximum height of the scrollable preview area. */
    maxHeight?: string;
    /** Shiki theme for light mode (or single theme across both modes when `darkShikiTheme` is omitted). */
    shikiTheme?: ShikiTheme;
    /** Shiki theme for `[data-bs-theme="dark"]` (defaults to `"github-dark"` when `shikiTheme` is unset). */
    darkShikiTheme?: ShikiTheme;
    /** Reference to the root card element. */
    elementRef?: HTMLDivElement | null;
};
declare const Debug: import("svelte").Component<Props, {}, "elementRef">;
type Debug = ReturnType<typeof Debug>;
export default Debug;
