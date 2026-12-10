import type { BseBaseVariant } from "../types.js";
export type ToastVariant = "success" | "warning" | "danger" | "info" | BseBaseVariant;
export interface ToastOptions {
    /** Bootstrap or BSE color variant (defaults to `"info"`). */
    colorVariant?: ToastVariant;
    /** Custom toast header title (defaults to variant label such as `Success`, `Error`, `Warning`, or `Info`). */
    title?: string;
    /** Auto-hide delay in milliseconds (default `5000`). */
    delay?: number;
    /** Whether the toast automatically hides after `delay` (default `true`). */
    doAutohide?: boolean;
    /** Whether the dismiss close button is shown in the header (default `true`). */
    isDismissible?: boolean;
}
export interface ToastInput extends ToastOptions {
    /** Body message displayed inside the toast. */
    message: string;
}
export interface ToastItem {
    id: string;
    colorVariant: ToastVariant;
    message: string;
    title?: string;
    delay: number;
    doAutohide: boolean;
    isDismissible: boolean;
}
declare function add(input: string | ToastInput, options?: ToastOptions): string;
declare function dismiss(id: string): void;
declare function clear(): void;
export declare const toaster$: {
    readonly toasts: ToastItem[];
    add: typeof add;
    success: (message: string, options?: Omit<ToastOptions, "colorVariant">) => string;
    warning: (message: string, options?: Omit<ToastOptions, "colorVariant">) => string;
    danger: (message: string, options?: Omit<ToastOptions, "colorVariant">) => string;
    info: (message: string, options?: Omit<ToastOptions, "colorVariant">) => string;
    dismiss: typeof dismiss;
    clear: typeof clear;
};
export {};
