import { type ContainerRootProps } from "@winkintel/bootstrap-svelte";
import type { BseMaxBreakpoint } from "./types.js";
type Props = ContainerRootProps & {
    /** Caps container max-width at the given breakpoint (`container-max-<bp>`). */
    maxBreakpoint?: BseMaxBreakpoint;
};
declare const Container: import("svelte").Component<Props, {}, "elementRef">;
type Container = ReturnType<typeof Container>;
export default Container;
