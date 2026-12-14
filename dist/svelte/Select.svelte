<script lang="ts" generics="T = unknown">
  import Icon from "@iconify/svelte";
  import { tick, type Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type {
    BseBaseVariant,
    SelectOption,
    SelectOptionGroup,
    SelectOptionInput,
  } from "./types.js";

  const LIGHT_CHIP_VARIANTS = new Set(["light", "warning", "info"]);

  interface NormalizedGroup {
    type: "group";
    key: string;
    label: string;
    options: SelectOption<T>[];
    isCollapsible: boolean;
    hasSelectAll: boolean;
  }

  interface NormalizedFlatOption {
    type: "option";
    option: SelectOption<T>;
  }

  type NormalizedEntry = NormalizedGroup | NormalizedFlatOption;

  type Props = Omit<HTMLAttributes<HTMLDivElement>, "children" | "onchange"> & {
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
    optionSnippet?: Snippet<
      [{ option: SelectOption<T>; isSelected: boolean; isHighlighted: boolean }]
    >;
    /** Custom snippet for rendering selected value / chips. */
    valueSnippet?: Snippet<[{ option: SelectOption<T> }]>;
    /** Custom snippet for empty/no-results state. */
    emptySnippet?: Snippet<[{ query: string }]>;
    /** Called when creating a new option via `isCreatable`. Return the new option (optionally with `group`) or value. */
    oncreate?: (
      query: string,
    ) =>
      | (SelectOption<T> & { group?: string })
      | T
      | void
      | Promise<(SelectOption<T> & { group?: string }) | T | void>;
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

  let {
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledby,
    class: className,
    colorVariant,
    createGroup,
    elementRef = $bindable(null),
    emptySnippet,
    id,
    isClearable = false,
    isCreatable = false,
    isDisabled = false,
    isInvalid = false,
    isLoading = false,
    isMultiple = false,
    isSearchable = true,
    isValid = false,
    maxSelected,
    name,
    noResultsText = "No results found",
    onchange,
    onclose,
    oncreate,
    onopen,
    onsearch,
    openDirection = "auto",
    options = [],
    optionSnippet,
    placeholder = "Select...",
    positionStrategy = "absolute",
    required = false,
    searchPlaceholder = "Search...",
    size = "",
    style,
    value = $bindable(undefined),
    valueSnippet,
    ...restOfProps
  }: Props = $props();

  const generatedId = $props.id();
  let uid = $derived(id || `bse-select-${generatedId}`);
  let listboxId = $derived(`${uid}-listbox`);

  let isOpen = $state(false);
  let searchQuery = $state("");
  let highlightedIndex = $state(-1);
  let resolvedDirection = $state<"above" | "below">("below");
  let fixedStyles = $state<{ top?: string; bottom?: string; left: string; width: string } | null>(null);
  let collapsedGroups = $state<Record<string, boolean>>({});
  let createdOptions = $state<(SelectOption<T> & { group?: string })[]>([]);
  let typeaheadBuffer = "";
  let typeaheadTimer: ReturnType<typeof setTimeout> | undefined;

  let triggerRef = $state<HTMLButtonElement | null>(null);
  let searchInputRef = $state<HTMLInputElement | null>(null);
  let listRef = $state<HTMLDivElement | null>(null);

  function toOption(item: SelectOption<T> | string | number): SelectOption<T> {
    if (typeof item === "string" || typeof item === "number") {
      return { label: String(item), value: item as T };
    }
    return item;
  }

  function isGroup(item: SelectOptionInput<T>): item is SelectOptionGroup<T> {
    return typeof item === "object" && item !== null && "options" in item;
  }

  let hasGroups = $derived(options.some(isGroup));

  let creatableGroupLabels = $derived(
    options
      .filter((item): item is SelectOptionGroup<T> => isGroup(item) && Boolean(item.isCreatable))
      .map((g) => g.label),
  );

  let defaultCreateGroupLabel = $derived(createGroup ?? creatableGroupLabels[0]);

  let normalizedEntries = $derived.by<NormalizedEntry[]>(() => {
    const entries: NormalizedEntry[] = options.map((item, idx) => {
      if (isGroup(item)) {
        return {
          type: "group",
          key: `${item.label}-${idx}`,
          label: item.label,
          options: item.options.map(toOption),
          isCollapsible: Boolean(item.isCollapsible),
          hasSelectAll: Boolean(item.hasSelectAll),
        };
      }
      return { type: "option", option: toOption(item) };
    });

    for (const created of createdOptions) {
      const targetGroup = created.group ?? defaultCreateGroupLabel;
      if (targetGroup) {
        const groupEntry = entries.find(
          (entry): entry is NormalizedGroup =>
            entry.type === "group" && entry.label === targetGroup,
        );
        if (groupEntry) {
          groupEntry.options = [...groupEntry.options, created];
          continue;
        }
      }
      entries.push({ type: "option", option: created });
    }
    return entries;
  });

  // Initialize default collapsed state for collapsible groups with isOpen: false
  $effect(() => {
    const next: Record<string, boolean> = {};
    let changed = false;
    options.forEach((item, idx) => {
      if (isGroup(item) && item.isCollapsible && item.isOpen === false) {
        const key = `${item.label}-${idx}`;
        if (!(key in collapsedGroups)) {
          next[key] = true;
          changed = true;
        }
      }
    });
    if (changed) {
      collapsedGroups = { ...collapsedGroups, ...next };
    }
  });

  let allFlatOptions = $derived.by(() => {
    const flat: SelectOption<T>[] = [];
    for (const entry of normalizedEntries) {
      if (entry.type === "group") {
        flat.push(...entry.options);
      } else {
        flat.push(entry.option);
      }
    }
    return flat;
  });

  function valuesEqual(a: T, b: T): boolean {
    return Object.is(a, b);
  }

  let selectedValues = $derived.by<T[]>(() => {
    if (isMultiple) {
      return Array.isArray(value) ? value : [];
    }
    return value !== undefined && value !== null ? [value as T] : [];
  });

  let selectedOptions = $derived.by<SelectOption<T>[]>(() => {
    return selectedValues.map((val) => {
      const found = allFlatOptions.find((opt) => valuesEqual(opt.value, val));
      return found ?? { label: String(val), value: val };
    });
  });

  let hasSelection = $derived(selectedValues.length > 0);
  let atMaxLimit = $derived(
    isMultiple && typeof maxSelected === "number" && selectedValues.length >= maxSelected,
  );

  function matchesQuery(opt: SelectOption<T>, query: string): boolean {
    if (!query.trim()) return true;
    return opt.label.toLowerCase().includes(query.trim().toLowerCase());
  }

  let filteredEntries = $derived.by<NormalizedEntry[]>(() => {
    if (onsearch || !searchQuery.trim()) return normalizedEntries;
    const out: NormalizedEntry[] = [];
    for (const entry of normalizedEntries) {
      if (entry.type === "group") {
        const matching = entry.options.filter((opt) => matchesQuery(opt, searchQuery));
        if (matching.length > 0) {
          out.push({ ...entry, options: matching });
        }
      } else if (matchesQuery(entry.option, searchQuery)) {
        out.push(entry);
      }
    }
    return out;
  });

  // Visible navigable options (excluding collapsed groups and disabled/max-blocked options)
  let visibleOptions = $derived.by<SelectOption<T>[]>(() => {
    const out: SelectOption<T>[] = [];
    for (const entry of filteredEntries) {
      if (entry.type === "group") {
        if (!collapsedGroups[entry.key] || searchQuery.trim()) {
          out.push(...entry.options);
        }
      } else {
        out.push(entry.option);
      }
    }
    return out;
  });

  let exactMatchExists = $derived.by(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return allFlatOptions.some((opt) => opt.label.toLowerCase() === q);
  });

  let canCreate = $derived(
    isCreatable && searchQuery.trim().length > 0 && !exactMatchExists && !atMaxLimit,
  );

  function isSelected(opt: SelectOption<T>): boolean {
    return selectedValues.some((v) => valuesEqual(v, opt.value));
  }

  function isOptionDisabled(opt: SelectOption<T>): boolean {
    return Boolean(opt.disabled) || (atMaxLimit && !isSelected(opt));
  }

  function splitHighlight(label: string, query: string): { before: string; match: string; after: string } | null {
    const q = query.trim();
    if (!q) return null;
    const idx = label.toLowerCase().indexOf(q.toLowerCase());
    if (idx === -1) return null;
    return {
      before: label.slice(0, idx),
      match: label.slice(idx, idx + q.length),
      after: label.slice(idx + q.length),
    };
  }

  function updatePosition() {
    if (!triggerRef || typeof window === "undefined") return;
    const rect = triggerRef.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    if (openDirection === "above") {
      resolvedDirection = "above";
    } else if (openDirection === "below") {
      resolvedDirection = "below";
    } else {
      resolvedDirection = spaceBelow < 260 && spaceAbove > spaceBelow ? "above" : "below";
    }

    if (positionStrategy === "fixed") {
      fixedStyles =
        resolvedDirection === "below"
          ? {
              top: `${rect.bottom + 2}px`,
              left: `${rect.left}px`,
              width: `${rect.width}px`,
            }
          : {
              bottom: `${window.innerHeight - rect.top + 2}px`,
              left: `${rect.left}px`,
              width: `${rect.width}px`,
            };
    } else {
      fixedStyles = null;
    }
  }

  async function openDropdown() {
    if (isDisabled || isOpen) return;
    updatePosition();
    isOpen = true;
    onopen?.();

    const firstSelectedIdx = visibleOptions.findIndex(
      (opt) => isSelected(opt) && !isOptionDisabled(opt),
    );
    const firstEnabledIdx = visibleOptions.findIndex((opt) => !isOptionDisabled(opt));
    highlightedIndex = firstSelectedIdx !== -1 ? firstSelectedIdx : firstEnabledIdx;

    await tick();
    if (isSearchable) {
      searchInputRef?.focus();
    }
  }

  function closeDropdown(returnFocus = false) {
    if (!isOpen) return;
    isOpen = false;
    searchQuery = "";
    highlightedIndex = -1;
    onsearch?.("");
    onclose?.();
    if (returnFocus) {
      triggerRef?.focus();
    }
  }

  function toggleDropdown() {
    if (isOpen) {
      closeDropdown();
    } else {
      openDropdown();
    }
  }

  function emitChange(next: T | T[] | undefined) {
    value = next;
    onchange?.(next);
  }

  function selectOption(opt: SelectOption<T>) {
    if (isOptionDisabled(opt)) return;
    if (isMultiple) {
      const current = [...selectedValues];
      const existingIdx = current.findIndex((v) => valuesEqual(v, opt.value));
      if (existingIdx !== -1) {
        current.splice(existingIdx, 1);
      } else {
        current.push(opt.value);
      }
      emitChange(current);
      if (isSearchable) {
        searchInputRef?.focus();
      }
    } else {
      emitChange(opt.value);
      closeDropdown(true);
    }
  }

  function removeValue(val: T, event?: MouseEvent) {
    event?.stopPropagation();
    if (isDisabled) return;
    if (isMultiple) {
      emitChange(selectedValues.filter((v) => !valuesEqual(v, val)));
    } else {
      emitChange(undefined);
    }
  }

  function clearAll(event: MouseEvent) {
    event.stopPropagation();
    if (isDisabled) return;
    emitChange(isMultiple ? [] : undefined);
    triggerRef?.focus();
  }

  function toggleGroupCollapse(key: string) {
    collapsedGroups = {
      ...collapsedGroups,
      [key]: !collapsedGroups[key],
    };
  }

  function isGroupAllSelected(group: NormalizedGroup): boolean {
    const enabled = group.options.filter((opt) => !opt.disabled);
    return enabled.length > 0 && enabled.every((opt) => isSelected(opt));
  }

  function toggleGroupSelectAll(group: NormalizedGroup) {
    if (!isMultiple) return;
    const enabled = group.options.filter((opt) => !opt.disabled);
    const current = [...selectedValues];
    if (isGroupAllSelected(group)) {
      const next = current.filter(
        (val) => !enabled.some((opt) => valuesEqual(opt.value, val)),
      );
      emitChange(next);
    } else {
      for (const opt of enabled) {
        if (typeof maxSelected === "number" && current.length >= maxSelected) break;
        if (!current.some((val) => valuesEqual(val, opt.value))) {
          current.push(opt.value);
        }
      }
      emitChange(current);
    }
  }

  async function handleCreate(targetGroup?: string) {
    const query = searchQuery.trim();
    if (!canCreate) return;

    let createdOpt: SelectOption<T> & { group?: string };
    if (oncreate) {
      const res = await oncreate(query);
      if (res === undefined) {
        searchQuery = "";
        onsearch?.("");
        return;
      }
      createdOpt =
        typeof res === "object" && res !== null && "value" in res && "label" in res
          ? (res as SelectOption<T> & { group?: string })
          : { label: query, value: res as T };
    } else {
      createdOpt = { label: query, value: query as T };
    }

    if (targetGroup && !createdOpt.group) {
      createdOpt = { ...createdOpt, group: targetGroup };
    }

    if (!allFlatOptions.some((opt) => valuesEqual(opt.value, createdOpt.value))) {
      createdOptions = [...createdOptions, createdOpt];
    }
    searchQuery = "";
    onsearch?.("");
    selectOption(createdOpt);
  }

  function moveHighlight(delta: number) {
    const len = visibleOptions.length;
    if (len === 0) {
      highlightedIndex = -1;
      return;
    }
    let next = highlightedIndex;
    for (let step = 0; step < len; step++) {
      next = (next + delta + len) % len;
      if (!isOptionDisabled(visibleOptions[next])) {
        highlightedIndex = next;
        scrollHighlightedIntoView();
        return;
      }
    }
  }

  function highlightEdge(fromStart: boolean) {
    const len = visibleOptions.length;
    if (len === 0) return;
    const indices = fromStart
      ? Array.from({ length: len }, (_, i) => i)
      : Array.from({ length: len }, (_, i) => len - 1 - i);
    for (const idx of indices) {
      if (!isOptionDisabled(visibleOptions[idx])) {
        highlightedIndex = idx;
        scrollHighlightedIntoView();
        return;
      }
    }
  }

  async function scrollHighlightedIntoView() {
    await tick();
    const el = listRef?.querySelector(`[data-option-index="${highlightedIndex}"]`);
    if (el instanceof HTMLElement) {
      el.scrollIntoView({ block: "nearest" });
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (isDisabled) return;
    const target = event.target;
    const inSearch = target === searchInputRef;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!isOpen) {
          openDropdown();
        } else {
          moveHighlight(1);
        }
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!isOpen) {
          openDropdown();
        } else {
          moveHighlight(-1);
        }
        break;
      case "Home":
        if (isOpen && !inSearch) {
          event.preventDefault();
          highlightEdge(true);
        }
        break;
      case "End":
        if (isOpen && !inSearch) {
          event.preventDefault();
          highlightEdge(false);
        }
        break;
      case "Enter":
        if (!isOpen) {
          event.preventDefault();
          openDropdown();
        } else if (highlightedIndex >= 0 && highlightedIndex < visibleOptions.length) {
          event.preventDefault();
          selectOption(visibleOptions[highlightedIndex]);
        } else if (canCreate) {
          event.preventDefault();
          handleCreate();
        }
        break;
      case " ":
        if (!inSearch) {
          event.preventDefault();
          if (!isOpen) {
            openDropdown();
          } else if (highlightedIndex >= 0 && highlightedIndex < visibleOptions.length) {
            selectOption(visibleOptions[highlightedIndex]);
          }
        }
        break;
      case "Escape":
        if (isOpen) {
          event.preventDefault();
          closeDropdown(true);
        }
        break;
      case "Backspace":
        if (
          isMultiple &&
          selectedValues.length > 0 &&
          (!inSearch || searchQuery.length === 0)
        ) {
          removeValue(selectedValues[selectedValues.length - 1]);
        }
        break;
      case "Tab":
        if (isOpen) {
          closeDropdown(false);
        }
        break;
      default:
        if (
          !inSearch &&
          event.key.length === 1 &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.altKey
        ) {
          typeaheadBuffer += event.key.toLowerCase();
          clearTimeout(typeaheadTimer);
          typeaheadTimer = setTimeout(() => {
            typeaheadBuffer = "";
          }, 500);

          const matchIdx = visibleOptions.findIndex(
            (opt) =>
              !isOptionDisabled(opt) &&
              opt.label.toLowerCase().startsWith(typeaheadBuffer),
          );
          if (matchIdx !== -1) {
            if (!isOpen) {
              openDropdown();
            }
            highlightedIndex = matchIdx;
            scrollHighlightedIntoView();
          }
        }
        break;
    }
  }

  $effect(() => {
    if (!isOpen) return;
    const onDocClick = (event: MouseEvent) => {
      if (elementRef && event.target instanceof Node && !elementRef.contains(event.target)) {
        closeDropdown(false);
      }
    };
    const onViewportChange = () => {
      if (positionStrategy === "fixed" || openDirection === "auto") {
        updatePosition();
      }
    };
    document.addEventListener("mousedown", onDocClick);
    window.addEventListener("resize", onViewportChange);
    window.addEventListener("scroll", onViewportChange, true);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      window.removeEventListener("resize", onViewportChange);
      window.removeEventListener("scroll", onViewportChange, true);
    };
  });

  $effect(() => () => clearTimeout(typeaheadTimer));

  let rootStyle = $derived.by(() => {
    if (!colorVariant) return style;
    const bgVar = colorVariant.startsWith("base-")
      ? `var(--bse-${colorVariant})`
      : `var(--bs-${colorVariant})`;
    const bgRule = `--bse-select-chip-bg: ${bgVar}`;
    const colorRule = colorVariant.startsWith("base-")
      ? "--bse-select-chip-color: var(--bse-base-i1)"
      : LIGHT_CHIP_VARIANTS.has(colorVariant)
        ? "--bse-select-chip-color: #000"
        : "";
    return [bgRule, colorRule, style].filter(Boolean).join("; ") || undefined;
  });

  let dropdownInlineStyle = $derived.by(() => {
    if (!fixedStyles) return undefined;
    return [
      fixedStyles.top ? `top: ${fixedStyles.top}` : "",
      fixedStyles.bottom ? `bottom: ${fixedStyles.bottom}` : "",
      `left: ${fixedStyles.left}`,
      `width: ${fixedStyles.width}`,
    ]
      .filter(Boolean)
      .join("; ");
  });

  let activeDescendantId = $derived(
    highlightedIndex >= 0 && highlightedIndex < visibleOptions.length
      ? `${uid}-opt-${highlightedIndex}`
      : undefined,
  );
</script>

<div
  bind:this={elementRef}
  {id}
  class={["bse-select", className]}
  style={rootStyle}
  {...restOfProps}
>
  {#if name || required}
    <select
      class="visually-hidden"
      tabindex="-1"
      aria-hidden="true"
      {name}
      multiple={isMultiple}
      disabled={isDisabled}
      {required}
    >
      {#if !isMultiple && !hasSelection}
        <option value="" selected></option>
      {/if}
      {#each selectedOptions as opt, idx (`native-${idx}`)}
        <option value={opt.value} selected>{opt.label}</option>
      {/each}
    </select>
  {/if}

  <div
    class={[
      "bse-select-trigger",
      size && `form-select-${size}`,
      isOpen && "is-open",
      isValid && "is-valid",
      isInvalid && "is-invalid",
      isDisabled && "disabled",
    ]}
    aria-disabled={isDisabled || undefined}
  >
    {#if isMultiple && hasSelection}
      <div class="bse-select-values">
        {#each selectedOptions as opt, idx (`chip-${idx}`)}
          <span class="bse-select-chip">
            <span class="bse-select-chip-text">
              {#if valueSnippet}
                {@render valueSnippet({ option: opt })}
              {:else}
                {opt.label}
              {/if}
            </span>
            {#if !isDisabled}
              <button
                type="button"
                class="bse-select-chip-delete"
                aria-label="Remove {opt.label}"
                onclick={(e) => removeValue(opt.value, e)}
              >
                <Icon icon="mdi:close" width="12" height="12" aria-hidden="true" />
              </button>
            {/if}
          </span>
        {/each}
        {#if atMaxLimit}
          <span class="bse-select-max">Max {maxSelected}</span>
        {/if}
      </div>
    {/if}

    <button
      bind:this={triggerRef}
      type="button"
      role="combobox"
      disabled={isDisabled}
      class={[
        "bse-select-combobox",
        isMultiple && hasSelection && "bse-select-combobox-compact",
      ]}
      aria-expanded={isOpen}
      aria-haspopup="listbox"
      aria-controls={listboxId}
      aria-activedescendant={isOpen ? activeDescendantId : undefined}
      aria-label={ariaLabel ?? (isMultiple && hasSelection && !ariaLabelledby ? placeholder : undefined)}
      aria-labelledby={ariaLabelledby}
      onclick={toggleDropdown}
      onkeydown={handleKeydown}
    >
      {#if !hasSelection}
        <span class="bse-select-placeholder">{placeholder}</span>
      {:else if !isMultiple}
        {@const single = selectedOptions[0]}
        <span class="bse-select-single">
          {#if valueSnippet}
            {@render valueSnippet({ option: single })}
          {:else}
            {single.label}
          {/if}
        </span>
      {:else}
        <span class="visually-hidden">{selectedOptions.length} selected</span>
      {/if}
    </button>

    {#if isClearable && hasSelection && !isDisabled}
      <button
        type="button"
        class="bse-select-deselect"
        aria-label="Clear selection"
        onclick={clearAll}
      ></button>
    {/if}
  </div>

  {#if isOpen}
    <div
      class={[
        "bse-select-dropdown",
        resolvedDirection === "above" ? "bse-select-dir-above" : "bse-select-dir-below",
        positionStrategy === "fixed" && "bse-select-fixed",
      ]}
      style={dropdownInlineStyle}
    >
      {#if isSearchable}
        <div class="bse-select-search">
          <input
            bind:this={searchInputRef}
            type="search"
            value={searchQuery}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            aria-controls={listboxId}
            aria-activedescendant={activeDescendantId}
            onkeydown={handleKeydown}
            oninput={(e) => {
              searchQuery = e.currentTarget.value;
              highlightedIndex = visibleOptions.findIndex((o) => !isOptionDisabled(o));
              onsearch?.(searchQuery);
            }}
          />
          {#if canCreate}
            <button
              type="button"
              class="bse-select-add"
              title="Add {searchQuery.trim()}"
              aria-label="Add {searchQuery.trim()}"
              onclick={() => handleCreate()}
            >
              <Icon icon="mdi:plus" width="18" height="18" aria-hidden="true" />
            </button>
          {/if}
        </div>
      {/if}

      <div
        bind:this={listRef}
        id={listboxId}
        role="listbox"
        tabindex={-1}
        aria-multiselectable={isMultiple || undefined}
        class="bse-select-list"
        onkeydown={handleKeydown}
      >
        {#if isLoading}
          <div class="bse-select-empty d-flex align-items-center gap-2">
            <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
            <span>Loading...</span>
          </div>
        {:else if visibleOptions.length === 0}
          <div class="bse-select-empty">
            {#if emptySnippet}
              {@render emptySnippet({ query: searchQuery })}
            {:else if canCreate}
              <div class="d-flex flex-column gap-2">
                <span>{noResultsText}</span>
                {#if creatableGroupLabels.length > 1}
                  {#each creatableGroupLabels as groupLabel (groupLabel)}
                    <button
                      type="button"
                      class="btn btn-sm btn-outline-primary d-inline-flex align-items-center justify-content-center gap-1"
                      onclick={() => handleCreate(groupLabel)}
                    >
                      <Icon icon="mdi:plus" width="16" height="16" aria-hidden="true" />
                      <span>Add "{searchQuery.trim()}" to {groupLabel}</span>
                    </button>
                  {/each}
                {:else}
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-primary d-inline-flex align-items-center justify-content-center gap-1"
                    onclick={() => handleCreate()}
                  >
                    <Icon icon="mdi:plus" width="16" height="16" aria-hidden="true" />
                    <span>Add "{searchQuery.trim()}" (or press Enter)</span>
                  </button>
                {/if}
              </div>
            {:else}
              {noResultsText}
            {/if}
          </div>
        {:else}
          {@const optionIndexMap = new Map(visibleOptions.map((o, i) => [o, i]))}
          {#each filteredEntries as entry, entryIdx (entry.type === "group" ? entry.key : `flat-${entry.option.label}-${String(entry.option.value)}`)}
            {#if entry.type === "option" && hasGroups && entryIdx > 0 && filteredEntries[entryIdx - 1]?.type === "group"}
              <hr class="dropdown-divider my-1" />
            {/if}
            {#if entry.type === "group"}
              {@const isCollapsed = Boolean(collapsedGroups[entry.key]) && !searchQuery.trim()}
              <div class="bse-select-optgroup" role="group" aria-label={entry.label}>
                <div class="bse-select-optgroup-header">
                  {#if entry.isCollapsible}
                    <button
                      type="button"
                      class="bse-select-optgroup-toggle"
                      aria-expanded={!isCollapsed}
                      onclick={() => toggleGroupCollapse(entry.key)}
                    >
                      <Icon
                        icon={isCollapsed ? "mdi:chevron-right" : "mdi:chevron-down"}
                        width="16"
                        height="16"
                        aria-hidden="true"
                      />
                      <span>{entry.label}</span>
                    </button>
                  {:else}
                    <span>{entry.label}</span>
                  {/if}
                  {#if isMultiple && entry.hasSelectAll}
                    <button
                      type="button"
                      class="bse-select-optgroup-selectall"
                      onclick={() => toggleGroupSelectAll(entry)}
                    >
                      {isGroupAllSelected(entry) ? "Deselect all" : "Select all"}
                    </button>
                  {/if}
                </div>

                {#if !isCollapsed}
                  {#each entry.options as opt (`${entry.key}-${opt.label}-${String(opt.value)}`)}
                    {@const flatIdx = optionIndexMap.get(opt) ?? -1}
                    {@const selected = isSelected(opt)}
                    {@const disabled = isOptionDisabled(opt)}
                    {@const highlighted = flatIdx === highlightedIndex}
                    {@const parts = splitHighlight(opt.label, searchQuery)}
                    <button
                      type="button"
                      id={flatIdx >= 0 ? `${uid}-opt-${flatIdx}` : undefined}
                      data-option-index={flatIdx}
                      role="option"
                      class={[
                        "bse-select-option",
                        selected && "is-selected",
                        highlighted && "is-highlighted",
                      ]}
                      aria-selected={selected}
                      {disabled}
                      onmouseenter={() => {
                        if (!disabled) highlightedIndex = flatIdx;
                      }}
                      onclick={() => selectOption(opt)}
                    >
                      {#if optionSnippet}
                        {@render optionSnippet({
                          option: opt,
                          isSelected: selected,
                          isHighlighted: highlighted,
                        })}
                      {:else}
                        <span class="d-flex flex-column text-start">
                          <span>
                            {#if parts}
                              {parts.before}<mark class="bse-select-highlight">{parts.match}</mark>{parts.after}
                            {:else}
                              {opt.label}
                            {/if}
                          </span>
                          {#if opt.description}
                            <small class="opacity-75">{opt.description}</small>
                          {/if}
                        </span>
                      {/if}
                    </button>
                  {/each}
                {/if}
              </div>
            {:else}
              {@const opt = entry.option}
              {@const flatIdx = optionIndexMap.get(opt) ?? -1}
              {@const selected = isSelected(opt)}
              {@const disabled = isOptionDisabled(opt)}
              {@const highlighted = flatIdx === highlightedIndex}
              {@const parts = splitHighlight(opt.label, searchQuery)}
              <button
                type="button"
                id={flatIdx >= 0 ? `${uid}-opt-${flatIdx}` : undefined}
                data-option-index={flatIdx}
                role="option"
                class={[
                  "bse-select-option",
                  selected && "is-selected",
                  highlighted && "is-highlighted",
                ]}
                aria-selected={selected}
                {disabled}
                onmouseenter={() => {
                  if (!disabled) highlightedIndex = flatIdx;
                }}
                onclick={() => selectOption(opt)}
              >
                {#if optionSnippet}
                  {@render optionSnippet({
                    option: opt,
                    isSelected: selected,
                    isHighlighted: highlighted,
                  })}
                {:else}
                  <span class="d-flex flex-column text-start">
                    <span>
                      {#if parts}
                        {parts.before}<mark class="bse-select-highlight">{parts.match}</mark>{parts.after}
                      {:else}
                        {opt.label}
                      {/if}
                    </span>
                    {#if opt.description}
                      <small class="opacity-75">{opt.description}</small>
                    {/if}
                  </span>
                {/if}
              </button>
            {/if}
          {/each}
          {#if canCreate}
            {#if creatableGroupLabels.length > 1}
              {#each creatableGroupLabels as groupLabel, idx (groupLabel)}
                <button
                  type="button"
                  class={[
                    "bse-select-option text-primary fw-medium justify-content-start",
                    idx === 0 && "border-top mt-1",
                  ]}
                  onclick={() => handleCreate(groupLabel)}
                >
                  <Icon icon="mdi:plus" width="16" height="16" aria-hidden="true" />
                  <span>Add "{searchQuery.trim()}" to {groupLabel}</span>
                </button>
              {/each}
            {:else}
              <button
                type="button"
                class="bse-select-option border-top mt-1 text-primary fw-medium justify-content-start"
                onclick={() => handleCreate()}
              >
                <Icon icon="mdi:plus" width="16" height="16" aria-hidden="true" />
                <span>Add "{searchQuery.trim()}"</span>
              </button>
            {/if}
          {/if}
        {/if}
      </div>
    </div>
  {/if}
</div>
