export type BseBaseScale =
  | "base-1"
  | "base-2"
  | "base-3"
  | "base-4"
  | "base-i1"
  | "base-i2"
  | "base-i3"
  | "base-i4";

export type BsColorVariant =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "warning"
  | "info"
  | "light"
  | "dark";

export type BseBaseVariant =
  | BsColorVariant
  | BseBaseScale
  | "contrast"
  | (string & {});

export type BseButtonVariant =
  | BsColorVariant
  | `outline-${BsColorVariant}`
  | BseBaseScale
  | `outline-${BseBaseScale}`
  | "contrast"
  | "outline-contrast"
  | "link"
  | (string & {});

export type BseMaxBreakpoint = "sm" | "md" | "lg" | "xl" | "xxl" | (string & {});

export type BseButtonLoading = boolean | "border" | "grow";
