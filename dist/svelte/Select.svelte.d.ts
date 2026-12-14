import { type Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { BseBaseVariant, SelectOption, SelectOptionInput } from "./types.js";
declare function $$render<T = unknown>(): {
    props: Omit<HTMLAttributes<HTMLDivElement>, "children" | "onchange"> & {
        /** Selectable options, primitive values, or option groups. */
        options: SelectOptionInput<T>[];
        /** Selected value (single) or array of values (`isMultiple`) (`$bindable`). */
        value?: T | T[];
        /** Enables multi-select chip mode. */
        isMultiple?: boolean;
        /** Enables the search input inside the dropdown. */
        isSearchable?: boolean;
        /** Shows a clear (`×`) button when a value is selected. */
        isClearable?: boolean;
        /** Allows creating new options from the search query (`+` button or `Enter` on unmatched query). */
        isCreatable?: boolean;
        /** Optional group `label` where newly created options are added when `options` uses groups. */
        createGroup?: string;
        /** Disables the select control and removes it from keyboard tab order. */
        isDisabled?: boolean;
        /** Applies Bootstrap `.is-valid` styling. */
        isValid?: boolean;
        /** Applies Bootstrap `.is-invalid` styling. */
        isInvalid?: boolean;
        /** Shows a loading state inside the dropdown list (useful with `onsearch`). */
        isLoading?: boolean;
        /** Bootstrap form-select size (`'sm' | 'lg' | ''`). */
        size?: "sm" | "lg" | "";
        /** Optional Bootstrap or BSE color variant for selected multi-select chips. */
        colorVariant?: BseBaseVariant;
        /** Placeholder text when nothing is selected. */
        placeholder?: string;
        /** Placeholder text for the dropdown search input. */
        searchPlaceholder?: string;
        /** Text shown when no options match the search query. */
        noResultsText?: string;
        /** Maximum number of selected items allowed in multi-select mode. */
        maxSelected?: number;
        /** Controls whether the dropdown opens above, below, or flips automatically. */
        openDirection?: "auto" | "above" | "below";
        /** Use `'fixed'` to escape `overflow: hidden` parent containers (e.g., cards/modals). */
        positionStrategy?: "absolute" | "fixed";
        /** Optional form field `name` (renders a hidden native `<select>` for form submission). */
        name?: string;
        /** Marks the hidden native `<select>` as required for form validation. */
        required?: boolean;
        /** Accessible label for the combobox trigger. */
        "aria-label"?: string;
        /** Element ID referencing an external `<label>`. */
        "aria-labelledby"?: string;
        /** Custom snippet for rendering each option row. */
        optionSnippet?: Snippet<[{
            option: SelectOption<T>;
            isSelected: boolean;
            isHighlighted: boolean;
        }]>;
        /** Custom snippet for rendering selected value / chips. */
        valueSnippet?: Snippet<[{
            option: SelectOption<T>;
        }]>;
        /** Custom snippet for empty/no-results state. */
        emptySnippet?: Snippet<[{
            query: string;
        }]>;
        /** Called when creating a new option via `isCreatable`. Return the new option (optionally with `group`) or value. */
        oncreate?: (query: string) => (SelectOption<T> & {
            group?: string;
        }) | T | void | Promise<(SelectOption<T> & {
            group?: string;
        }) | T | void>;
        /** Called whenever the search query changes (useful for async filtering). */
        onsearch?: (query: string) => void;
        /** Called when the bound value changes. */
        onchange?: (value: T | T[] | undefined) => void;
        /** Called when the dropdown opens. */
        onopen?: () => void;
        /** Called when the dropdown closes. */
        onclose?: () => void;
        /** Reference to the root `.bse-select` element. */
        elementRef?: HTMLDivElement | null;
    };
    exports: {};
    bindings: "value" | "elementRef";
    slots: {};
    events: {};
};
declare class __sveltets_Render<T = unknown> {
    props(): ReturnType<typeof $$render<T>>['props'];
    events(): ReturnType<typeof $$render<T>>['events'];
    slots(): ReturnType<typeof $$render<T>>['slots'];
    bindings(): "value" | "elementRef";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <T = unknown>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<T>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<T>['props']>, ReturnType<__sveltets_Render<T>['events']>, ReturnType<__sveltets_Render<T>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<T>['bindings']>;
    } & ReturnType<__sveltets_Render<T>['exports']>;
    <T = unknown>(internal: unknown, props: ReturnType<__sveltets_Render<T>['props']> & {}): ReturnType<__sveltets_Render<T>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const Select: $$IsomorphicComponent;
type Select<T = unknown> = InstanceType<typeof Select<T>>;
export default Select;
