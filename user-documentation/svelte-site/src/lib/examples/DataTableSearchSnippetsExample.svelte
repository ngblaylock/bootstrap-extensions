<script lang="ts">
  import Icon from "@iconify/svelte";
  import type { DataTableField } from "@ngblaylock/bootstrap-extensions/svelte";

  type Member = {
    id: number;
    name: string;
    role: string;
    status: "Active" | "Pending" | "Suspended";
  };

  const fields: DataTableField<Member>[] = [
    { key: "name", label: "Name", sortable: true },
    { key: "role", label: "Role", sortable: true },
    { key: "status", label: "Status", sortable: true, align: "center" },
  ];

  const items: Member[] = [
    { id: 1, name: "Aria Chen", role: "Maintainer", status: "Active" },
    { id: 2, name: "Marcus Vance", role: "Reviewer", status: "Pending" },
    { id: 3, name: "Elena Rostova", role: "Contributor", status: "Active" },
    { id: 4, name: "Devon Brooks", role: "Contributor", status: "Suspended" },
  ];

  let filter = $state("");
</script>

<div class="input-group input-group-sm mb-3" style="max-width: 320px;">
  <span class="input-group-text">
    <Icon icon="mdi:magnify" aria-hidden="true" />
  </span>
  <input
    type="search"
    class="form-control"
    placeholder="Search members..."
    aria-label="Search members"
    bind:value={filter}
  />
</div>

<BeDataTable {items} {fields} {filter} isHoverable size="sm">
  {#snippet cell({ field, value, formattedValue })}
    {#if field.key === "status"}
      <span
        class={[
          "badge",
          value === "Active" && "text-bg-success",
          value === "Pending" && "text-bg-warning",
          value === "Suspended" && "text-bg-secondary",
        ]}
      >
        {formattedValue}
      </span>
    {:else}
      {formattedValue}
    {/if}
  {/snippet}
</BeDataTable>
