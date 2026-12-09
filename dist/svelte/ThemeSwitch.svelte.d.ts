import type { HTMLInputAttributes } from "svelte/elements";
type Props = Omit<HTMLInputAttributes, "type"> & {
    /** Custom theme cycle order (e.g., `'dark,light'` or `['dark', 'light']`). Defaults to `light -> dark -> system`. */
    order?: string | (string | null)[];
    /** Icon contrast mode: `'auto'` follows the active theme, while `'light'` / `'dark'` lock the switch for fixed surfaces. */
    colorScheme?: "auto" | "light" | "dark";
    /** Reference to the underlying checkbox element. */
    elementRef?: HTMLInputElement | null;
};
declare const ThemeSwitch: import("svelte").Component<Props, {}, "elementRef">;
type ThemeSwitch = ReturnType<typeof ThemeSwitch>;
export default ThemeSwitch;
