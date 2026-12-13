import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { BseBaseVariant, DataTableField, DataTableSortDirection, DataTableSortItem, DataTableSortState } from "../types.js";
declare function $$render<T extends Record<string, any> = Record<string, any>>(): {
    props: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
        /** Array of row data objects to display. */
        items?: T[];
        /** Optional column definitions; auto-derived from item keys when omitted. */
        fields?: (DataTableField<T> | string)[];
        /** Property name used as the unique key for each row (defaults to `"id"` if present, else row index). */
        primaryKey?: string;
        /** Currently sorted column key (`$bindable`). */
        sortBy?: string | null;
        /** Current sort direction (`$bindable`). */
        sortDirection?: DataTableSortDirection;
        /** Enable simultaneous sorting across multiple columns. */
        isMultiSort?: boolean;
        /** Active sort list when `isMultiSort` is enabled (`$bindable`). */
        multiSortBy?: DataTableSortItem[];
        /** Default sortable state for columns that do not specify `field.sortable`. */
        isSortable?: boolean;
        /** Prevent clearing sort back to unsorted when cycling (`asc -> desc -> asc`). */
        isMustSort?: boolean;
        /** Disable client-side sorting (useful for server-side sorting with `onsort`). */
        isNoLocalSorting?: boolean;
        /** Table-level ascending sort comparator fallback. */
        sortCompare?: (a: T, b: T, key: string) => number;
        /** Fired when sort column or direction changes. */
        onsort?: (state: DataTableSortState) => void;
        /** Search/filter query string (`$bindable`). */
        filter?: string;
        /** Restrict default text filtering to specific field keys. */
        filterIncludedFields?: string[];
        /** Custom filter predicate `(item, filter) => boolean`. */
        filterFunction?: (item: T, filter: string) => boolean;
        /** Render a built-in search input above the table. */
        hasSearch?: boolean;
        /** Placeholder text for the built-in search input. */
        searchPlaceholder?: string;
        /** Scroll container max-height (e.g. `400` or `"60vh"`). */
        height?: string | number;
        /** Enable sticky `<thead>` inside scrollable table containers. */
        isStickyHeader?: boolean;
        /** Bootstrap `.table-striped` styling. */
        isStriped?: boolean;
        /** Bootstrap `.table-hover` styling. */
        isHoverable?: boolean;
        /** Bootstrap `.table-bordered` styling. */
        isBordered?: boolean;
        /** Bootstrap `.table-borderless` styling. */
        isBorderless?: boolean;
        /** Bootstrap `.table-striped-columns` styling. */
        isStripedColumns?: boolean;
        /** Bootstrap table size (`"sm"` applies `.table-sm`). */
        size?: "sm";
        /** Vertical alignment for table cells (`"top" | "middle" | "bottom"`). */
        verticalAlign?: "top" | "middle" | "bottom";
        /** Wrap table in `.table-responsive` (or `.table-responsive-{bp}`). */
        isResponsive?: boolean | "sm" | "md" | "lg" | "xl" | "xxl";
        /** Optional Bootstrap / BSE table color variant. */
        colorVariant?: BseBaseVariant;
        /** Optional header color scheme (`"light"` or `"dark"`). */
        theadColorScheme?: "light" | "dark";
        /** Show loading state (`aria-busy="true"`). */
        isLoading?: boolean;
        /** Text shown when `items` is empty. */
        emptyText?: string;
        /** Text shown when `filter` matches zero rows. */
        emptyFilteredText?: string;
        /** Fired when a data row is clicked. */
        onrowclick?: (item: T, index: number, event: MouseEvent) => void;
        /** Custom cell rendering snippet. */
        cell?: Snippet<[{
            item: T;
            field: DataTableField<T>;
            value: unknown;
            formattedValue: string;
            index: number;
        }]>;
        /** Custom header label snippet. */
        header?: Snippet<[{
            field: DataTableField<T>;
            sortDirection: DataTableSortDirection | null;
        }]>;
        /** Custom empty state snippet. */
        empty?: Snippet<[{
            filter: string;
        }]>;
        /** Custom loading/busy state snippet. */
        loading?: Snippet;
        /** Extra CSS classes applied directly to the `<table>` element. */
        tableClass?: string;
        /** Reference to the root `.bse-datatable` element. */
        elementRef?: HTMLDivElement | null;
    };
    exports: {};
    bindings: "elementRef" | "filter" | "multiSortBy" | "sortBy" | "sortDirection";
    slots: {};
    events: {};
};
declare class __sveltets_Render<T extends Record<string, any> = Record<string, any>> {
    props(): ReturnType<typeof $$render<T>>['props'];
    events(): ReturnType<typeof $$render<T>>['events'];
    slots(): ReturnType<typeof $$render<T>>['slots'];
    bindings(): "elementRef" | "filter" | "multiSortBy" | "sortBy" | "sortDirection";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <T extends Record<string, any> = Record<string, any>>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<T>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<T>['props']>, ReturnType<__sveltets_Render<T>['events']>, ReturnType<__sveltets_Render<T>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<T>['bindings']>;
    } & ReturnType<__sveltets_Render<T>['exports']>;
    <T extends Record<string, any> = Record<string, any>>(internal: unknown, props: ReturnType<__sveltets_Render<T>['props']> & {}): ReturnType<__sveltets_Render<T>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const DataTable: $$IsomorphicComponent;
type DataTable<T extends Record<string, any> = Record<string, any>> = InstanceType<typeof DataTable<T>>;
export default DataTable;
