<script lang="ts">
  import type { SelectOptionInput } from "@ngblaylock/bootstrap-extensions/svelte";

  const options: SelectOptionInput<string>[] = [
    {
      label: "Frameworks",
      isCollapsible: true,
      options: [
        { label: "Svelte 5", value: "svelte", description: "Runes & compiled reactivity" },
        { label: "Bootstrap 5", value: "bootstrap", description: "CSS & components" },
        { label: "Eleventy", value: "11ty", disabled: true },
      ],
    },
    {
      label: "Tooling",
      options: [
        { label: "Vite", value: "vite" },
        { label: "Rollup", value: "rollup" },
      ],
    },
  ];

  let selected = $state<string | undefined>("svelte");
</script>

<div>
  <div class="mb-3">
    <BeSelect
      {options}
      bind:value={selected}
      isClearable
      positionStrategy="fixed"
      aria-label="Select technology"
    />
  </div>
  <BeDebug data={selected} isShown />
</div>
