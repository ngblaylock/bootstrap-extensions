<script lang="ts">
  import Icon from "@iconify/svelte";
  import type { DataTableField } from "@ngblaylock/bootstrap-extensions/svelte";

  export type VariableDocRow = {
    name: string;
    kind: "Sass" | "CSS";
    default?: string;
    description: string;
  };

  let {
    class: className,
    headingLevel = "h2",
    title = "Sass & CSS Variables",
    variables,
  }: {
    class?: string;
    headingLevel?: "h2" | "h3";
    title?: string;
    variables: VariableDocRow[];
  } = $props();

  let filter = $state("");

  const fields: DataTableField<VariableDocRow>[] = [
    { key: "name", label: "Variable", sortable: true },
    { key: "kind", label: "Kind", sortable: true, width: "90px" },
    { key: "default", label: "Default", sortable: true },
    { key: "description", label: "Description", sortable: true },
  ];

  let sortedVariables = $derived(
    [...variables].sort((a, b) => {
      if (a.kind !== b.kind) return a.kind === "Sass" ? -1 : 1;
      return a.name.localeCompare(b.name, "en", { sensitivity: "base" });
    }),
  );
</script>

<div class={["mt-5", className]}>
  <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
    {#if headingLevel === "h3"}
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
        placeholder="Filter variables..."
        aria-label="Filter variables"
        bind:value={filter}
      />
    </div>
  </div>

  <BeDataTable
    items={sortedVariables}
    {fields}
    primaryKey="name"
    bind:filter
    isStriped
    isHoverable
  >
    {#snippet cell({ item, field })}
      {#if field.key === "name"}
        <code>{item.name}</code>
      {:else if field.key === "kind"}
        <span
          class={[
            "badge",
            item.kind === "Sass" ? "text-bg-secondary" : "text-bg-primary",
          ]}
        >
          {item.kind}
        </span>
      {:else if field.key === "default"}
        {#if item.default !== undefined && item.default !== ""}
          <code style="white-space: pre-wrap;">{item.default}</code>
        {:else}
          —
        {/if}
      {:else}
        <BeSafeHtml content={item.description} />
      {/if}
    {/snippet}
  </BeDataTable>
</div>
