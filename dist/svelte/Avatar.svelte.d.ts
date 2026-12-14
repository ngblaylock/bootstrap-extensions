import type { HTMLAttributes } from "svelte/elements";
type Props = HTMLAttributes<HTMLDivElement> & {
    /** Image source URL for the avatar. Falls back to the default silhouette when omitted or failed to load. */
    src?: string;
    /** Accessible label describing the avatar image. */
    alt?: string;
    /** Avatar width/height (`48` -> `'48px'`, or any CSS length like `'3.5em'`). */
    size?: string | number;
    /** CSS `background-position` for the image (defaults to `--bse-avatar-position` / `'top center'`). */
    position?: string;
    /** Reference to the root wrapper element. */
    elementRef?: HTMLDivElement | null;
};
declare const Avatar: import("svelte").Component<Props, {}, "elementRef">;
type Avatar = ReturnType<typeof Avatar>;
export default Avatar;
