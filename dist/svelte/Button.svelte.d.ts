import type { IconifyIcon } from "@iconify/svelte";
import type { ButtonAsAnchorElement, ButtonAsButtonElement, ButtonAsInputElement, ButtonSize } from "@winkintel/bootstrap-svelte";
import type { BseButtonLoading, BseButtonVariant } from "./types.js";
export type BseIcon = string | IconifyIcon;
export type BseButtonProps = (ButtonAsAnchorElement | ButtonAsButtonElement | ButtonAsInputElement) & {
    /** Widened button color variant (Bootstrap, BSE `base-*` / `contrast` / `outline-*`, or custom theme). */
    colorVariant?: BseButtonVariant;
    /** Button size (`'sm' | 'lg' | ''`). */
    size?: ButtonSize;
    /** Icon-only button icon via `@iconify/svelte` (applies `.btn-icon`). */
    icon?: BseIcon;
    /** Leading icon paired with button content via `@iconify/svelte` (applies `.btn-inner-icon`). */
    iconLeft?: BseIcon;
    /** Trailing icon paired with button content via `@iconify/svelte` (applies `.btn-inner-icon`). */
    iconRight?: BseIcon;
    /** Loading overlay state via `data-bse-loading` (`true` / `'border'` / `'grow'`). Automatically sets `disabled` and `aria-busy="true"`. */
    loading?: BseButtonLoading;
};
declare const Button: import("svelte").Component<BseButtonProps, {}, "value" | "elementRef">;
type Button = ReturnType<typeof Button>;
export default Button;
