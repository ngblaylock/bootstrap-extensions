import { type Snippet } from "svelte";
import type { HTMLInputAttributes } from "svelte/elements";
import type { ButtonSize } from "@winkintel/bootstrap-svelte";
import type { BseButtonVariant, BseIcon } from "./types.js";
export type ThemeSwitchMode = "light" | "dark" | null;
export type ThemeSwitchIcons = Partial<Record<"light" | "dark" | "system", BseIcon>>;
type Props = Omit<HTMLInputAttributes, "type" | "children" | "size"> & {
    /** Custom theme cycle order (e.g., `'dark,light'` or `['dark', 'light']`). Defaults to `light -> dark -> system`. */
    order?: string | (string | null)[];
    /** Icon contrast mode: `'auto'` follows the active theme, while `'light'` / `'dark'` lock the switch for fixed surfaces. */
    colorScheme?: "auto" | "light" | "dark";
    /** Render an icon-only `BE.Button` using custom Iconify icons per mode (`light`, `dark`, `system`). */
    icons?: ThemeSwitchIcons;
    /** Button color variant used when `icons` is provided. */
    colorVariant?: BseButtonVariant;
    /** Switch/button size (`'sm' | 'lg' | ''`) for both checkbox and `icons` modes. */
    size?: ButtonSize;
    /** Custom render snippet receiving `{ theme, resolvedTheme, toggle }`. */
    children?: Snippet<[
        {
            theme: ThemeSwitchMode;
            resolvedTheme: "light" | "dark";
            toggle: () => void;
        }
    ]>;
    /** Reference to the underlying checkbox element (default checkbox mode only). */
    elementRef?: HTMLInputElement | null;
};
declare const ThemeSwitch: import("svelte").Component<Props, {}, "elementRef">;
type ThemeSwitch = ReturnType<typeof ThemeSwitch>;
export default ThemeSwitch;
