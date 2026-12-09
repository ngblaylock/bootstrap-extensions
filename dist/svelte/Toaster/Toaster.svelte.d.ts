import { Toast } from "@winkintel/bootstrap-svelte";
declare const Toaster: import("svelte").Component<Toast.ContainerProps, {}, "elementRef">;
type Toaster = ReturnType<typeof Toaster>;
export default Toaster;
