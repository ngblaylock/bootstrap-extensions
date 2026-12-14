<script lang="ts">
  import Icon from "@iconify/svelte";
  import type { DataTableField } from "@ngblaylock/bootstrap-extensions/svelte";

  export type PropDocRow = {
    prop: string;
    type: string;
    default?: string;
    description: string;
    isBindable?: boolean;
    isRequired?: boolean;
  };

  let {
    class: className,
    headingTag = "h2",
    props,
    title = "Props",
  }: {
    class?: string;
    headingTag?: "h2" | "h3";
    props: PropDocRow[];
    title?: string;
  } = $props();

  let filter = $state("");

  const fields: DataTableField<PropDocRow>[] = [
    { key: "prop", label: "Prop", sortable: true },
    { key: "type", label: "Type", sortable: true },
    { key: "default", label: "Default", sortable: true },
    { key: "description", label: "Description", sortable: true },
  ];

  let sortedProps = $derived(
    [...props].sort((a, b) => {
      if (a.prop.startsWith("...")) return 1;
      if (b.prop.startsWith("...")) return -1;
      return a.prop.localeCompare(b.prop, "en", { sensitivity: "base" });
    }),
  );

  function formatType(typeStr: string): string {
    if (typeStr.includes("\n")) return typeStr;
    // Break Snippet<[{ ... }]> object params onto indented lines for readability
    return typeStr.replace(/\{\s*([^}]+?)\s*\}/g, (match, inner: string) => {
      const parts = inner
        .split(/;\s*/)
        .map((p) => p.trim())
        .filter(Boolean);
      if (parts.length <= 1 && inner.length < 28) {
        return match;
      }
      const suffix = inner.trim().endsWith(";") ? ";" : "";
      return `{\n  ${parts.join(";\n  ")}${suffix}\n}`;
    });
  }
</script>

<div class={className}>
<div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
  {#if headingTag === "h3"}
    <h3 class="mb-0">{title}</h3>
  {:else}
    <h2 class="mb-0">{title}</h2>
  {/if}
  <div class="input-group input-group-sm" style="width: 100%; max-width: 260px;">
    <span class="input-group-text">
      <Icon icon="mdi:magnify" aria-hidden="true" />
    </span>
    <input
      type="search"
      class="form-control"
      placeholder="Filter props..."
      aria-label="Filter props"
      bind:value={filter}
    />
  </div>
</div>

<BeDataTable
  items={sortedProps}
  {fields}
  primaryKey="prop"
  bind:filter
  isStriped
  isHoverable
>
  {#snippet cell({ item, field })}
    {#if field.key === "prop"}
      <code>{item.prop}</code>
    {:else if field.key === "type"}
      <code class="d-inline-block" style="white-space: pre-wrap;">{formatType(item.type)}</code>{#if item.isBindable}<div class="text-body-secondary small">(bindable)</div>{/if}
    {:else if field.key === "default"}
      {#if item.isRequired}
        <em>required</em>
      {:else if item.default !== undefined && item.default !== ""}
        <code>{item.default}</code>
      {:else}
        —
      {/if}
    {:else}
      <BeSafeHtml content={item.description} />
    {/if}
  {/snippet}
</BeDataTable>
</div>
