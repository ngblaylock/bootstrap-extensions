<script lang="ts">
  import type { DataTableField } from "@ngblaylock/bootstrap-extensions/svelte";

  type Person = {
    firstName: string;
    lastName: string;
    age: number;
  };

  const fields: DataTableField<Person>[] = [
    { key: "firstName", label: "First Name", sortable: true },
    { key: "lastName", label: "Last Name", sortable: true },
    { key: "age", label: "Age", sortable: true },
  ];

  const items: Person[] = [
    { firstName: "John", lastName: "Doe", age: 42 },
    { firstName: "Jane", lastName: "Smith", age: 36 },
    { firstName: "Bob", lastName: "Wilson", age: 55 },
    { firstName: "Alice", lastName: "Johnson", age: 28 },
  ];
</script>

<BeDataTable {items} {fields} isStriped />
