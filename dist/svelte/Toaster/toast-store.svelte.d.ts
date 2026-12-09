import type { BseBaseVariant } from "../types.js";
export type ToastVariant = "success" | "warning" | "danger" | "info" | BseBaseVariant;
export interface ToastOptions {
    /** Custom toast header title (defaults to variant label such as `Success`, `Error`, `Warning`, or `Info`). */
    title?: string;
    /** Auto-hide delay in milliseconds (default `5000`). */
    delay?: number;
    /** Whether the toast automatically hides after `delay` (default `true`). */
    doAutohide?: boolean;
    /** Whether the dismiss close button is shown in the header (default `true`). */
    isDismissible?: boolean;
}
export interface ToastItem {
    id: string;
    variant: ToastVariant;
    message: string;
    title?: string;
    delay: number;
    doAutohide: boolean;
    isDismissible: boolean;
}
export declare const toasts$: ToastItem[];
declare function addToast(variant: ToastVariant, message: string, options?: ToastOptions): string;
declare function dismiss(id: string): void;
declare function clear(): void;
export declare const toast$: {
    show: typeof addToast;
    success: (message: string, options?: ToastOptions) => string;
    warning: (message: string, options?: ToastOptions) => string;
    danger: (message: string, options?: ToastOptions) => string;
    info: (message: string, options?: ToastOptions) => string;
    dismiss: typeof dismiss;
    clear: typeof clear;
};
export {};
