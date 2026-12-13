<script lang="ts">
  import PropsTable, { type PropDocRow } from "#lib/components/PropsTable.svelte";
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";

  const props: PropDocRow[] = [
    {
      "prop": "cell",
      "type": "Snippet<[{ item: T; field: DataTableField<T>; value: unknown; formattedValue: string; index: number }]>",
      "description": "Custom table cell snippet. Exposes: <code>item</code> (<code>T</code>) row object, <code>field</code> (<code>DataTableField&lt;T&gt;</code>) column config, <code>value</code> (<code>unknown</code>) raw cell value, <code>formattedValue</code> (<code>string</code>) formatted text, and <code>index</code> (<code>number</code>) zero-based row index."
    },
    {
      "prop": "colorVariant",
      "type": "BseBaseVariant",
      "description": "Optional Bootstrap or BSE table color variant."
    },
    {
      "prop": "empty",
      "type": "Snippet<[{ filter: string }]>",
      "description": "Custom empty state snippet. Exposes: <code>filter</code> (<code>string</code>) current search query."
    },
    {
      "prop": "fields",
      "type": "(DataTableField<T> | string)[]",
      "default": "auto-derived",
      "description": "Column configs (<code>key</code>, <code>label</code>, <code>sortable</code>, <code>formatter</code>, <code>sortCompare</code>, <code>width</code>, <code>align</code>, <code>thClass</code>, <code>tdClass</code>, <code>searchable</code>)."
    },
    {
      "prop": "filter",
      "type": "string",
      "default": "\"\"",
      "isBindable": true,
      "description": "Search/filter query string."
    },
    {
      "prop": "filterFunction",
      "type": "(item: T, filter: string) => boolean",
      "description": "Custom row filter predicate."
    },
    {
      "prop": "filterIncludedFields",
      "type": "string[]",
      "description": "Restrict default text filtering to specific field keys."
    },
    {
      "prop": "hasSearch",
      "type": "boolean",
      "default": "false",
      "description": "Render a built-in search input above the table."
    },
    {
      "prop": "header",
      "type": "Snippet<[{ field: DataTableField<T>; sortDirection: DataTableSortDirection | null }]>",
      "description": "Custom column header label snippet. Exposes: <code>field</code> (<code>DataTableField&lt;T&gt;</code>) column config and <code>sortDirection</code> (<code>'asc' | 'desc' | null</code>) active sort direction for the column."
    },
    {
      "prop": "height",
      "type": "string | number",
      "description": "Scroll container max-height (e.g. <code>400</code> or <code>\"60vh\"</code>)."
    },
    {
      "prop": "isBordered",
      "type": "boolean",
      "default": "false",
      "description": "Bootstrap <code>.table-bordered</code> styling."
    },
    {
      "prop": "isBorderless",
      "type": "boolean",
      "default": "false",
      "description": "Bootstrap <code>.table-borderless</code> styling."
    },
    {
      "prop": "isHoverable",
      "type": "boolean",
      "default": "false",
      "description": "Bootstrap <code>.table-hover</code> styling."
    },
    {
      "prop": "isLoading",
      "type": "boolean",
      "default": "false",
      "description": "Displays the loading state and sets <code>aria-busy=\"true\"</code>."
    },
    {
      "prop": "isMultiSort",
      "type": "boolean",
      "default": "false",
      "description": "Enable simultaneous sorting across multiple columns with priority badges."
    },
    {
      "prop": "isMustSort",
      "type": "boolean",
      "default": "false",
      "description": "Cycle <code>asc -> desc -> asc</code> instead of clearing back to unsorted."
    },
    {
      "prop": "isNoLocalSorting",
      "type": "boolean",
      "default": "false",
      "description": "Disable client-side sorting (pair with <code>onsort</code> for server-side sorting)."
    },
    {
      "prop": "isResponsive",
      "type": "boolean | \"sm\" | \"md\" | \"lg\" | \"xl\" | \"xxl\"",
      "default": "true",
      "description": "Wraps the table in <code>.table-responsive</code> (or breakpoint variant)."
    },
    {
      "prop": "isSortable",
      "type": "boolean",
      "default": "false",
      "description": "Default sortable state for columns that omit <code>field.sortable</code>."
    },
    {
      "prop": "isStickyHeader",
      "type": "boolean",
      "default": "false",
      "description": "Stick <code><thead></code> to the top of scrollable tables."
    },
    {
      "prop": "isStriped",
      "type": "boolean",
      "default": "false",
      "description": "Bootstrap <code>.table-striped</code> styling."
    },
    {
      "prop": "isStripedColumns",
      "type": "boolean",
      "default": "false",
      "description": "Bootstrap <code>.table-striped-columns</code> styling."
    },
    {
      "prop": "items",
      "type": "T[]",
      "default": "[]",
      "description": "Array of row data objects to display."
    },
    {
      "prop": "loading",
      "type": "Snippet",
      "description": "Svelte 5 snippet for custom loading state rendering."
    },
    {
      "prop": "multiSortBy",
      "type": "DataTableSortItem[]",
      "default": "[]",
      "isBindable": true,
      "description": "Ordered array of active sorts (<code>{ key, direction }</code>) when <code>isMultiSort</code> is enabled."
    },
    {
      "prop": "primaryKey",
      "type": "string",
      "default": "\"id\" fallback",
      "description": "Property name used as unique row key (falls back to <code>item.id</code>, then index)."
    },
    {
      "prop": "size",
      "type": "\"sm\"",
      "description": "Compact table padding (<code>.table-sm</code>)."
    },
    {
      "prop": "sortBy",
      "type": "string | null",
      "default": "null",
      "isBindable": true,
      "description": "Currently sorted column key."
    },
    {
      "prop": "sortDirection",
      "type": "\"asc\" | \"desc\"",
      "default": "\"asc\"",
      "isBindable": true,
      "description": "Active sort direction."
    },
    {
      "prop": "theadColorScheme",
      "type": "\"light\" | \"dark\"",
      "description": "Optional <code>.table-light</code> or <code>.table-dark</code> on <code><thead></code>."
    },
    {
      "prop": "verticalAlign",
      "type": "\"top\" | \"middle\" | \"bottom\"",
      "description": "Vertical alignment for table cells."
    }
  ];
</script>

<svelte:head>
  <title>DataTable — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>DataTable</h1>

<p>
  <code>BeDataTable</code> is a Bootstrap 5 data table for Svelte 5 inspired by
  BootstrapVue's <code>&lt;b-table&gt;</code> and Vuetify's
  <code>v-data-table</code>. It supports auto-derived or declarative columns,
  per-column sorting with stacked caret indicators, built-in or custom filtering,
  and Svelte 5 cell/header/empty/loading snippets.
</p>

<ComponentDoc title="Basic & Sortable DataTable" example="DataTableExample" />

<ComponentDoc
  title="Search & Custom Cell Snippets"
  example="DataTableSearchSnippetsExample"
/>

<ComponentDoc
  title="Multi-Column Sorting"
  example="DataTableMultiSortExample"
/>

<PropsTable {props} />
