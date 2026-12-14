import type { HTMLAttributes } from "svelte/elements";
import type { RichTextFormat, RichTextInputIcons, TipTapJsonNode } from "../types.js";
type Props = Omit<HTMLAttributes<HTMLDivElement>, "children" | "onchange"> & {
    /** Bound editor content as an HTML string (`format="html"`) or TipTap JSON (`format="json"`). */
    value?: string | TipTapJsonNode | null;
    /** Output/input format for `value` (`"html"` or `"json"`). */
    format?: RichTextFormat;
    /** Optional overrides for toolbar Iconify icons. */
    icons?: RichTextInputIcons;
    /** Placeholder text shown when the editor is empty. */
    placeholder?: string;
    /** Disables editing and toolbar controls. */
    isDisabled?: boolean;
    /** Applies Bootstrap `.is-valid` styling. */
    isValid?: boolean;
    /** Applies Bootstrap `.is-invalid` styling. */
    isInvalid?: boolean;
    /** Optional minimum height CSS length (sets `--bse-rich-text-min-height`). */
    minHeight?: string;
    /** Optional maximum height CSS length (sets `--bse-rich-text-max-height`). */
    maxHeight?: string;
    /** Optional form field `name` (renders a hidden input for form submission). */
    name?: string;
    /** Marks the hidden form input as required for native validation. */
    required?: boolean;
    /** Called when editor content changes. */
    onchange?: (value: string | TipTapJsonNode) => void;
    /** Reference to the root `.bse-rich-text-input` element. */
    elementRef?: HTMLDivElement | null;
};
declare const RichTextInput: import("svelte").Component<Props, {}, "value" | "elementRef">;
type RichTextInput = ReturnType<typeof RichTextInput>;
export default RichTextInput;
