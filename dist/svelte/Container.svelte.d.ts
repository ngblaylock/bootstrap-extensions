import type { ContainerRootProps } from "@winkintel/bootstrap-svelte";
import type { BseMaxBreakpoint } from "./types.js";
export type BseContainerProps = ContainerRootProps & {
    /** Caps container max-width at the given breakpoint (`container-max-<bp>`). */
    max?: BseMaxBreakpoint;
};
declare const Container: import("svelte").Component<BseContainerProps, {}, "elementRef">;
type Container = ReturnType<typeof Container>;
export default Container;
