import type { IconifyIcon } from "@iconify/svelte";
export type DefaultBseBaseScale = "base-1" | "base-2" | "base-3" | "base-4" | "base-i1" | "base-i2" | "base-i3" | "base-i4";
export type BseBaseScale = DefaultBseBaseScale;
export type DefaultBsColorVariant = "primary" | "secondary" | "success" | "danger" | "warning" | "info" | "light" | "dark";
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
export interface BseTypeOverrides {
}
type ResolveBseType<K extends string, Default> = K extends keyof BseTypeOverrides ? BseTypeOverrides[K] : Default;
export type BseBaseVariant = ResolveBseType<"baseVariant", DefaultBsColorVariant | DefaultBseBaseScale | "contrast" | (string & {})>;
export type BseButtonVariant = ResolveBseType<"buttonVariant", DefaultBsColorVariant | `outline-${DefaultBsColorVariant}` | DefaultBseBaseScale | `outline-${DefaultBseBaseScale}` | "contrast" | "outline-contrast" | "link" | (string & {})>;
export type BseMaxBreakpoint = ResolveBseType<"maxBreakpoint", DefaultBseMaxBreakpoint | (string & {})>;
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
export interface AppNavBrand {
    /** Brand display text (shown when expanded on `xl+` or used as accessible label). */
    label?: string;
    /** Optional link destination for the brand. */
    href?: string;
    /** Image source URL for the brand logo. */
    src?: string;
    /** Image alt text when `src` is provided. */
    alt?: string;
    /** Iconify icon used when `src` is omitted. */
    icon?: BseIcon;
}
export interface AppNavLink {
    /** Navigation item label. */
    label: string;
    /** Link destination. */
    href: string;
    /** Iconify icon rendered above (mobile/rail) or beside (expanded) the label. */
    icon?: BseIcon;
    /** Optional avatar/image source URL instead of an icon. */
    src?: string;
    /** Image alt text when `src` is provided. */
    alt?: string;
    /** Marks the link as active (`aria-current="page"` and `.active`). */
    isActive?: boolean;
    /** Optional link target (e.g., `"_blank"`). */
    target?: string;
    /** Optional link `rel` attribute (e.g., `"noopener noreferrer"`). */
    rel?: string;
}
export interface AppNavItems {
    /** Optional brand/logo entry shown on desktop (`lg+`). */
    brand?: AppNavBrand;
    /** Navigation links rendered in the app rail / mobile bottom bar. */
    links: AppNavLink[];
}
export interface SegmentedControlItem<T = unknown> {
    /** Visible option label (or accessible label when rendered as icon-only). */
    label: string;
    /** Bound value when this segment is selected. */
    value: T;
    /** Optional Iconify icon name/object. When all items specify an icon, renders an icon-only pill control by default. */
    icon?: BseIcon;
    /** Disables this individual segment. */
    disabled?: boolean;
}
export interface SelectOption<T = unknown> {
    /** Visible label for the option. */
    label: string;
    /** Bound value when this option is selected. */
    value: T;
    /** Optional secondary description shown under/beside the label. */
    description?: string;
    /** Disables this individual option. */
    disabled?: boolean;
}
export interface SelectOptionGroup<T = unknown> {
    /** Group heading label. */
    label: string;
    /** Options within this group. */
    options: (SelectOption<T> | string | number)[];
    /** Allow collapsing/expanding this group in the dropdown. */
    isCollapsible?: boolean;
    /** Initial open state when `isCollapsible` is true (defaults to `true`). */
    isOpen?: boolean;
    /** Show a "Select all / Deselect all" action in multi-select mode. */
    hasSelectAll?: boolean;
    /** Target this group when creating new options via `isCreatable`. */
    isCreatable?: boolean;
}
export type SelectOptionInput<T = unknown> = SelectOption<T> | SelectOptionGroup<T> | string | number;
export interface TipTapJsonMark {
    type: string;
    attrs?: Record<string, unknown>;
}
export interface TipTapJsonNode {
    type: string;
    attrs?: Record<string, unknown>;
    content?: TipTapJsonNode[];
    marks?: TipTapJsonMark[];
    text?: string;
}
export type RichTextFormat = "html" | "json";
export interface RichTextInputIcons {
    bold?: BseIcon;
    italic?: BseIcon;
    underline?: BseIcon;
    strike?: BseIcon;
    bulletList?: BseIcon;
    orderedList?: BseIcon;
    blockquote?: BseIcon;
    highlight?: BseIcon;
    link?: BseIcon;
    undo?: BseIcon;
    redo?: BseIcon;
}
export type DataTableSortDirection = "asc" | "desc";
export interface DataTableField<T = Record<string, unknown>> {
    /** Property key on row item (supports dot-notation e.g. `"user.name"`). */
    key: string;
    /** Column header text. Auto-humanized from `key` when omitted. */
    label?: string;
    /** Enable sorting on this column (overrides table-level `isSortable`). */
    sortable?: boolean;
    /** Custom value formatter for display and default text filtering. */
    formatter?: (value: unknown, key: string, item: T) => string;
    /** Custom ascending sort comparator for this column (`DataTable` handles `desc` reversal). */
    sortCompare?: (a: T, b: T, key: string) => number;
    /** CSS width for the column (e.g. `"120px"`, `"25%"`). */
    width?: string;
    /** Horizontal alignment for header and cells. */
    align?: "start" | "center" | "end";
    /** Extra CSS classes applied to `<th>`. */
    thClass?: string;
    /** Extra CSS classes applied to `<td>`. */
    tdClass?: string;
    /** Whether this column is included in built-in text filtering (defaults to `true`). */
    searchable?: boolean;
}
export interface DataTableSortItem {
    key: string;
    direction: DataTableSortDirection;
}
export interface DataTableSortState {
    sortBy: string | null;
    sortDirection: DataTableSortDirection;
    multiSortBy: DataTableSortItem[];
}
export {};
