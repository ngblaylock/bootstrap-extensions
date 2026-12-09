import type { HTMLAttributes } from "svelte/elements";
type Props = HTMLAttributes<HTMLDivElement> & {
    /** Whether the helper is rendered. Defaults to `import.meta.env.DEV`. */
    isShown?: boolean;
    /** Reference to the underlying helper element. */
    elementRef?: HTMLDivElement | null;
};
declare const DevMqHelper: import("svelte").Component<Props, {}, "elementRef">;
type DevMqHelper = ReturnType<typeof DevMqHelper>;
export default DevMqHelper;
