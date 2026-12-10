import type { IconifyIcon } from "@iconify/svelte";

export type DefaultBseBaseScale =
  | "base-1"
  | "base-2"
  | "base-3"
  | "base-4"
  | "base-i1"
  | "base-i2"
  | "base-i3"
  | "base-i4";

export type BseBaseScale = DefaultBseBaseScale;

export type DefaultBsColorVariant =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "warning"
  | "info"
  | "light"
  | "dark";

export type BsColorVariant = DefaultBsColorVariant;

export type DefaultBseMaxBreakpoint = "sm" | "md" | "lg" | "xl" | "xxl";

/**
 * Augmentable interface for customizing BSE Svelte variant/breakpoint types.
 *
 * @example
 * ```ts
 * declare module "@ngblaylock/bootstrap-extensions/svelte/types" {
 *   interface BseTypeOverrides {
 *     baseVariant: "red" | "yellow" | "green" | "blue";
 *     buttonVariant: "red" | "outline-red" | "yellow" | "outline-yellow" | "link";
 *     maxBreakpoint: "sm" | "md" | "lg" | "xl" | "xxl" | "3xl";
 *   }
 * }
 * ```
 */
export interface BseTypeOverrides {}

type ResolveBseType<K extends string, Default> = K extends keyof BseTypeOverrides
  ? BseTypeOverrides[K]
  : Default;

export type BseBaseVariant = ResolveBseType<
  "baseVariant",
  DefaultBsColorVariant | DefaultBseBaseScale | "contrast" | (string & {})
>;

export type BseButtonVariant = ResolveBseType<
  "buttonVariant",
  | DefaultBsColorVariant
  | `outline-${DefaultBsColorVariant}`
  | DefaultBseBaseScale
  | `outline-${DefaultBseBaseScale}`
  | "contrast"
  | "outline-contrast"
  | "link"
  | (string & {})
>;

export type BseMaxBreakpoint = ResolveBseType<
  "maxBreakpoint",
  DefaultBseMaxBreakpoint | (string & {})
>;

export type BseButtonLoading = boolean | "border" | "grow";

export type BseIcon = string | IconifyIcon;

export interface DevToolbarLink {
  label: string;
  href: string;
  icon?: BseIcon;
  target?: string;
  rel?: string;
  colorVariant?: BseButtonVariant;
}
