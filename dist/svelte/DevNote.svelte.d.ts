import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { BseIcon } from "./types.js";
type Props = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
    /** Title shown in the dev-note header (`--bse-dev-note-title`). */
    title?: string;
    /** Leading Iconify icon inside the header bar, or `false` to hide it. */
    icon?: BseIcon | false;
    /** Whether the note is rendered. Defaults to `import.meta.env.DEV`. */
    isShown?: boolean;
    /** Reference to the underlying note element. */
    elementRef?: HTMLDivElement | null;
    /** Note body content. */
    children?: Snippet;
};
declare const DevNote: import("svelte").Component<Props, {}, "elementRef">;
type DevNote = ReturnType<typeof DevNote>;
export default DevNote;
