import type { BseBaseVariant } from "../types.js";

export type ToastVariant =
  | "success"
  | "warning"
  | "danger"
  | "info"
  | BseBaseVariant;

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

const DEFAULT_DELAY_MS = 5000;
const DEFAULT_VARIANT: ToastVariant = "info";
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

const items = $state<ToastItem[]>([]);

function add(
  input: string | ToastInput,
  options: ToastOptions = {},
): string {
  const normalized: ToastInput =
    typeof input === "string"
      ? { message: input, ...options }
      : { ...options, ...input };

  const id = createId();
  items.push({
    id,
    colorVariant: normalized.colorVariant ?? DEFAULT_VARIANT,
    message: normalized.message,
    title: normalized.title,
    delay: normalized.delay ?? DEFAULT_DELAY_MS,
    doAutohide: normalized.doAutohide ?? true,
    isDismissible: normalized.isDismissible ?? true,
  });
  return id;
}

function dismiss(id: string): void {
  const index = items.findIndex((item) => item.id === id);
  if (index !== -1) {
    items.splice(index, 1);
  }
}

function clear(): void {
  items.splice(0, items.length);
}

export const toaster$ = {
  get toasts(): ToastItem[] {
    return items;
  },
  add,
  success: (message: string, options?: Omit<ToastOptions, "colorVariant">) =>
    add(message, { ...options, colorVariant: "success" }),
  warning: (message: string, options?: Omit<ToastOptions, "colorVariant">) =>
    add(message, { ...options, colorVariant: "warning" }),
  danger: (message: string, options?: Omit<ToastOptions, "colorVariant">) =>
    add(message, { ...options, colorVariant: "danger" }),
  info: (message: string, options?: Omit<ToastOptions, "colorVariant">) =>
    add(message, { ...options, colorVariant: "info" }),
  dismiss,
  clear,
};
