<script lang="ts">
  import type { SegmentedControlItem } from "@ngblaylock/bootstrap-extensions/svelte";

  const items: SegmentedControlItem<string>[] = [
    {
      label: "List View",
      value: "list",
      icon: "mdi:format-list-bulleted",
    },
    {
      label: "Grid View",
      value: "grid",
      icon: "mdi:view-grid",
    },
    {
      label: "Chart View",
      value: "chart",
      icon: "mdi:chart-line",
    },
  ];

  let viewMode = $state("grid");
</script>

<div>
  <div class="mb-3">
    <BeSegmentedControl
      {items}
      bind:value={viewMode}
      aria-label="View mode"
    />
  </div>
  <BeDebug data={viewMode} isShown />
</div>
