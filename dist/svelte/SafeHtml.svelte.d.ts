import type { HTMLAttributes } from "svelte/elements";
import type { TipTapJsonNode } from "./types.js";
type Props = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    /** HTML string or TipTap JSON document to render safely. */
    content?: string | TipTapJsonNode | null;
    /** Optional override for allowed HTML tag names when `content` is an HTML string. */
    allowedTags?: string[];
    /** Reference to the root `.bse-safe-html` element. */
    elementRef?: HTMLDivElement | null;
};
declare const SafeHtml: import("svelte").Component<Props, {}, "elementRef">;
type SafeHtml = ReturnType<typeof SafeHtml>;
export default SafeHtml;
