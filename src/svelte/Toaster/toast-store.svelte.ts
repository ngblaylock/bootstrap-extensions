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

const DEFAULT_DELAY_MS = 5000;
let fallbackCounter = 0;

function createId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  fallbackCounter += 1;
  return `bse-toast-${Date.now()}-${fallbackCounter}`;
}

export const toasts$ = $state<ToastItem[]>([]);

function addToast(
  variant: ToastVariant,
  message: string,
  options: ToastOptions = {},
): string {
  const id = createId();
  toasts$.push({
    id,
    variant,
    message,
    title: options.title,
    delay: options.delay ?? DEFAULT_DELAY_MS,
    doAutohide: options.doAutohide ?? true,
    isDismissible: options.isDismissible ?? true,
  });
  return id;
}

function dismiss(id: string): void {
  const index = toasts$.findIndex((item) => item.id === id);
  if (index !== -1) {
    toasts$.splice(index, 1);
  }
}

function clear(): void {
  toasts$.splice(0, toasts$.length);
}

export const toast$ = {
  show: addToast,
  success: (message: string, options?: ToastOptions) =>
    addToast("success", message, options),
  warning: (message: string, options?: ToastOptions) =>
    addToast("warning", message, options),
  danger: (message: string, options?: ToastOptions) =>
    addToast("danger", message, options),
  info: (message: string, options?: ToastOptions) =>
    addToast("info", message, options),
  dismiss,
  clear,
};
