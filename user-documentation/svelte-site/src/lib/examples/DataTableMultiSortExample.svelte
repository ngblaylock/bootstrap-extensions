<script lang="ts">
  import type {
    DataTableField,
    DataTableSortItem,
  } from "@ngblaylock/bootstrap-extensions/svelte";

  type Employee = {
    department: string;
    role: string;
    name: string;
    tenureYears: number;
  };

  const fields: DataTableField<Employee>[] = [
    { key: "department", label: "Department", sortable: true },
    { key: "role", label: "Role", sortable: true },
    { key: "name", label: "Name", sortable: true },
    { key: "tenureYears", label: "Tenure (yrs)", sortable: true, align: "end" },
  ];

  const items: Employee[] = [
    { department: "Engineering", role: "Frontend", name: "Alice Johnson", tenureYears: 4 },
    { department: "Engineering", role: "Backend", name: "Bob Wilson", tenureYears: 6 },
    { department: "Engineering", role: "Frontend", name: "Carlos Diaz", tenureYears: 2 },
    { department: "Design", role: "Product", name: "Jane Smith", tenureYears: 5 },
    { department: "Design", role: "Brand", name: "John Doe", tenureYears: 3 },
    { department: "Product", role: "PM", name: "Maya Patel", tenureYears: 4 },
  ];

  let multiSortBy = $state<DataTableSortItem[]>([
    { key: "department", direction: "asc" },
    { key: "tenureYears", direction: "desc" },
  ]);
</script>

<div>
  <div class="mb-3">
    <BeDataTable {items} {fields} isMultiSort bind:multiSortBy isStriped isHoverable />
  </div>
  <BeDebug data={multiSortBy} isShown />
</div>
