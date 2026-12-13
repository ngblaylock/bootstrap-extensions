<script lang="ts">
  import type { SelectOptionInput } from "@ngblaylock/bootstrap-extensions/svelte";

  const options: SelectOptionInput<string>[] = [
    {
      label: "Categories",
      hasSelectAll: true,
      isCreatable: true,
      options: [
        { label: "Frontend", value: "frontend" },
        { label: "Backend", value: "backend" },
        { label: "Design", value: "design" },
      ],
    },
    {
      label: "Priority",
      options: [
        { label: "Low", value: "low" },
        { label: "Medium", value: "medium" },
        { label: "High", value: "high" },
      ],
    },
  ];

  let tags = $state<string[]>(["frontend", "medium"]);
</script>

<div>
  <div class="mb-3">
    <BeSelect
      {options}
      bind:value={tags}
      isMultiple
      isClearable
      isCreatable
      placeholder="Add tags..."
      positionStrategy="fixed"
      aria-label="Select tags"
    />
  </div>
  <BeDebug data={tags} isShown />
</div>
