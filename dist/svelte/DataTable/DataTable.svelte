<script lang="ts" generics="T extends Record<string, any> = Record<string, any>">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type {
    BseBaseVariant,
    DataTableField,
    DataTableSortDirection,
    DataTableSortItem,
    DataTableSortState,
  } from "../types.js";

  type CellSnippetContext = {
    item: T;
    field: DataTableField<T>;
    value: unknown;
    formattedValue: string;
    index: number;
  };

  type HeaderSnippetContext = {
    field: DataTableField<T>;
    sortDirection: DataTableSortDirection | null;
  };

  type Props = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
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
    cell?: Snippet<[CellSnippetContext]>;
    /** Custom header label snippet. */
    header?: Snippet<[HeaderSnippetContext]>;
    /** Custom empty state snippet. */
    empty?: Snippet<[{ filter: string }]>;
    /** Custom loading/busy state snippet. */
    loading?: Snippet;
    /** Extra CSS classes applied directly to the `<table>` element. */
    tableClass?: string;
    /** Reference to the root `.bse-datatable` element. */
    elementRef?: HTMLDivElement | null;
  };

  let {
    cell,
    class: className,
    colorVariant,
    elementRef = $bindable(null),
    empty,
    emptyFilteredText = "No matching records found",
    emptyText = "No records to display",
    fields,
    filter = $bindable(""),
    filterFunction,
    filterIncludedFields,
    hasSearch = false,
    header,
    height,
    isBordered = false,
    isBorderless = false,
    isHoverable = false,
    isLoading = false,
    isMultiSort = false,
    isMustSort = false,
    isNoLocalSorting = false,
    isResponsive = true,
    isSortable = false,
    isStickyHeader = false,
    isStriped = false,
    isStripedColumns = false,
    items = [],
    loading,
    multiSortBy = $bindable<DataTableSortItem[]>([]),
    onrowclick,
    onsort,
    primaryKey,
    searchPlaceholder = "Search...",
    size,
    sortBy = $bindable(null),
    sortCompare,
    sortDirection = $bindable<DataTableSortDirection>("asc"),
    tableClass,
    theadColorScheme,
    verticalAlign,
    ...restOfProps
  }: Props = $props();

  function humanizeKey(key: string): string {
    const segment = key.includes(".") ? key.split(".").pop() ?? key : key;
    return segment
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      .replace(/[_-]+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .trim();
  }

  function getFieldValue(item: T, key: string): unknown {
    if (!key.includes(".")) {
      return item?.[key];
    }
    let current: unknown = item;
    for (const part of key.split(".")) {
      if (current == null || typeof current !== "object") {
        return undefined;
      }
      current = (current as Record<string, unknown>)[part];
    }
    return current;
  }

  function formatCellValue(value: unknown): string {
    if (value === null || value === undefined) return "";
    if (value instanceof Date) return value.toLocaleDateString();
    if (typeof value === "object") return JSON.stringify(value);
    return String(value);
  }

  function defaultCompare(a: unknown, b: unknown): number {
    if (a == null && b == null) return 0;
    if (a == null) return 1;
    if (b == null) return -1;
    if (typeof a === "number" && typeof b === "number") {
      if (Number.isNaN(a) && Number.isNaN(b)) return 0;
      if (Number.isNaN(a)) return 1;
      if (Number.isNaN(b)) return -1;
      return a - b;
    }
    if (a instanceof Date && b instanceof Date) {
      return a.getTime() - b.getTime();
    }
    if (typeof a === "boolean" && typeof b === "boolean") {
      return Number(a) - Number(b);
    }
    return String(a).localeCompare(String(b), undefined, {
      numeric: true,
      sensitivity: "base",
    });
  }

  let normalizedFields = $derived.by<DataTableField<T>[]>(() => {
    if (fields && fields.length > 0) {
      return fields.map((f) =>
        typeof f === "string"
          ? { key: f, label: humanizeKey(f) }
          : { ...f, label: f.label ?? humanizeKey(f.key) },
      );
    }
    if (items.length === 0) return [];
    return Object.keys(items[0]).map((key) => ({
      key,
      label: humanizeKey(key),
    }));
  });

  let filteredItems = $derived.by<T[]>(() => {
    const q = filter.trim();
    if (!q) return items;
    if (filterFunction) {
      return items.filter((item) => filterFunction(item, q));
    }
    const lowerQ = q.toLowerCase();
    const searchFields =
      filterIncludedFields && filterIncludedFields.length > 0
        ? normalizedFields.filter((f) => filterIncludedFields.includes(f.key))
        : normalizedFields.filter((f) => f.searchable !== false);

    return items.filter((item) =>
      searchFields.some((field) => {
        const raw = getFieldValue(item, field.key);
        const text = field.formatter
          ? field.formatter(raw, field.key, item)
          : formatCellValue(raw);
        return text.toLowerCase().includes(lowerQ);
      }),
    );
  });

  let activeSorts = $derived.by<DataTableSortItem[]>(() => {
    if (isMultiSort) return multiSortBy;
    return sortBy ? [{ key: sortBy, direction: sortDirection }] : [];
  });

  let sortedItems = $derived.by<T[]>(() => {
    if (isNoLocalSorting || activeSorts.length === 0) return filteredItems;

    return [...filteredItems].sort((a, b) => {
      for (const sort of activeSorts) {
        const field = normalizedFields.find((f) => f.key === sort.key);
        const comparator = field?.sortCompare ?? sortCompare;
        const dir = sort.direction === "desc" ? -1 : 1;
        const cmp = comparator
          ? comparator(a, b, sort.key)
          : defaultCompare(
              getFieldValue(a, sort.key),
              getFieldValue(b, sort.key),
            );
        if (cmp !== 0) {
          return cmp * dir;
        }
      }
      return 0;
    });
  });

  let effectiveHeight = $derived.by<string | undefined>(() => {
    if (height !== undefined && height !== "") {
      return typeof height === "number" || !isNaN(+height)
        ? `${height}px`
        : String(height);
    }
    return undefined;
  });

  let hasScrollContainer = $derived(Boolean(effectiveHeight));

  function isColumnSortable(field: DataTableField<T>): boolean {
    return field.sortable ?? isSortable;
  }

  function getColumnSortInfo(key: string): {
    direction: DataTableSortDirection | null;
    order: number | null;
  } {
    const idx = activeSorts.findIndex((s) => s.key === key);
    if (idx === -1) return { direction: null, order: null };
    return {
      direction: activeSorts[idx].direction,
      order: isMultiSort && activeSorts.length > 1 ? idx + 1 : null,
    };
  }

  function handleSort(field: DataTableField<T>) {
    if (!isColumnSortable(field)) return;

    if (isMultiSort) {
      const idx = multiSortBy.findIndex((s) => s.key === field.key);
      if (idx === -1) {
        multiSortBy = [...multiSortBy, { key: field.key, direction: "asc" }];
      } else if (multiSortBy[idx].direction === "asc") {
        multiSortBy = multiSortBy.map((s, i) =>
          i === idx ? { ...s, direction: "desc" } : s,
        );
      } else if (isMustSort && multiSortBy.length === 1) {
        multiSortBy = [{ key: field.key, direction: "asc" }];
      } else {
        multiSortBy = multiSortBy.filter((_, i) => i !== idx);
      }
      sortBy = multiSortBy[0]?.key ?? null;
      sortDirection = multiSortBy[0]?.direction ?? "asc";
      onsort?.({ sortBy, sortDirection, multiSortBy });
      return;
    }

    if (sortBy !== field.key) {
      sortBy = field.key;
      sortDirection = "asc";
    } else if (sortDirection === "asc") {
      sortDirection = "desc";
    } else if (isMustSort) {
      sortDirection = "asc";
    } else {
      sortBy = null;
      sortDirection = "asc";
    }
    const nextMulti: DataTableSortItem[] = sortBy
      ? [{ key: sortBy, direction: sortDirection }]
      : [];
    onsort?.({ sortBy, sortDirection, multiSortBy: nextMulti });
  }

  function getRowKey(item: T, index: number): unknown {
    if (primaryKey) {
      const val = getFieldValue(item, primaryKey);
      if (val !== undefined && val !== null) return val;
    }
    if (item && "id" in item && item.id !== undefined && item.id !== null) {
      return item.id;
    }
    return index;
  }

  function getAlignClass(align?: "start" | "center" | "end"): string | undefined {
    if (align === "center") return "text-center";
    if (align === "end") return "text-end";
    return undefined;
  }

  let responsiveClass = $derived(
    isResponsive === true
      ? "table-responsive"
      : isResponsive
        ? `table-responsive-${isResponsive}`
        : undefined,
  );

  let tableClasses = $derived([
    "table",
    "mb-0",
    isStriped && "table-striped",
    isStripedColumns && "table-striped-columns",
    isHoverable && "table-hover",
    isBordered && "table-bordered",
    isBorderless && "table-borderless",
    size === "sm" && "table-sm",
    verticalAlign && `align-${verticalAlign}`,
    colorVariant && `table-${colorVariant}`,
    tableClass,
  ]);
</script>

<div
  bind:this={elementRef}
  class={["bse-datatable", className]}
  {...restOfProps}
>
  {#if hasSearch}
    <div class="bse-datatable-toolbar">
      <div class="bse-datatable-search">
        <input
          type="search"
          class="form-control form-control-sm"
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          bind:value={filter}
        />
      </div>
    </div>
  {/if}

  <div
    class={[
      responsiveClass,
      hasScrollContainer && "bse-datatable-scroll",
      isStickyHeader && "bse-datatable-sticky-header",
    ]}
    style:max-height={effectiveHeight}
  >
    <table class={tableClasses} aria-busy={isLoading || undefined}>
      {#if normalizedFields.length > 0}
        <thead class={theadColorScheme ? `table-${theadColorScheme}` : undefined}>
          <tr>
            {#each normalizedFields as field (field.key)}
              {@const sortable = isColumnSortable(field)}
              {@const sortInfo = getColumnSortInfo(field.key)}
              {@const activeDir = sortInfo.direction}
              <th
                scope="col"
                class={[getAlignClass(field.align), field.thClass]}
                style:width={field.width}
                aria-sort={sortable
                  ? activeDir === "asc"
                    ? "ascending"
                    : activeDir === "desc"
                      ? "descending"
                      : "none"
                  : undefined}
              >
                {#if sortable}
                  <button
                    type="button"
                    class="bse-datatable-sort-btn"
                    onclick={() => handleSort(field)}
                  >
                    <span>
                      {#if header}
                        {@render header({ field, sortDirection: activeDir })}
                      {:else}
                        {field.label}
                      {/if}
                    </span>
                    <span class="bse-datatable-sort-icons" aria-hidden="true">
                      <svg
                        width="10"
                        height="12"
                        viewBox="0 0 10 12"
                        fill="currentColor"
                      >
                        <polygon
                          class={[
                            "bse-datatable-sort-caret",
                            activeDir === "asc" && "is-active",
                          ]}
                          points="5,1 9,5 1,5"
                        />
                        <polygon
                          class={[
                            "bse-datatable-sort-caret",
                            activeDir === "desc" && "is-active",
                          ]}
                          points="1,7 9,7 5,11"
                        />
                      </svg>
                    </span>
                    {#if sortInfo.order !== null}
                      <span class="bse-datatable-sort-order">{sortInfo.order}</span>
                    {/if}
                  </button>
                {:else if header}
                  {@render header({ field, sortDirection: null })}
                {:else}
                  {field.label}
                {/if}
              </th>
            {/each}
          </tr>
        </thead>
      {/if}

      <tbody>
        {#if isLoading}
          <tr>
            <td
              colspan={Math.max(1, normalizedFields.length)}
              class="text-center py-4 text-body-secondary"
            >
              {#if loading}
                {@render loading()}
              {:else}
                <div
                  class="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                ></div>
                <span>Loading...</span>
              {/if}
            </td>
          </tr>
        {:else if sortedItems.length === 0}
          <tr>
            <td
              colspan={Math.max(1, normalizedFields.length)}
              class="text-center py-4 text-body-secondary"
            >
              {#if empty}
                {@render empty({ filter })}
              {:else}
                {filter.trim() ? emptyFilteredText : emptyText}
              {/if}
            </td>
          </tr>
        {:else}
          {#each sortedItems as item, rowIndex (getRowKey(item, rowIndex))}
            <tr
              class={onrowclick ? "bse-datatable-clickable-row" : undefined}
              onclick={onrowclick
                ? (e) => onrowclick(item, rowIndex, e)
                : undefined}
            >
              {#each normalizedFields as field (field.key)}
                {@const rawValue = getFieldValue(item, field.key)}
                {@const formatted = field.formatter
                  ? field.formatter(rawValue, field.key, item)
                  : formatCellValue(rawValue)}
                <td class={[getAlignClass(field.align), field.tdClass]}>
                  {#if cell}
                    {@render cell({
                      item,
                      field,
                      value: rawValue,
                      formattedValue: formatted,
                      index: rowIndex,
                    })}
                  {:else}
                    {formatted}
                  {/if}
                </td>
              {/each}
            </tr>
          {/each}
        {/if}
      </tbody>
    </table>
  </div>
</div>
