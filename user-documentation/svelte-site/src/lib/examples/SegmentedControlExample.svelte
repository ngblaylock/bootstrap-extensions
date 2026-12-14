<script lang="ts">
  const items = [
    {
      label: "Toyota",
      value: { id: 1, models: ["Camry", "Sienna", "Rav4"] },
    },
    {
      label: "Honda",
      value: { id: 2, models: ["Accord", "Odyssey"] },
    },
    {
      label: "Kia",
      value: { id: 3, models: ["EV6", "Soul", "Carnival", "EV9"] },
    },
  ];

  let selected = $state(items[1].value);
</script>

<div>
  <div class="mb-3">
    <BeSegmentedControl {items} bind:value={selected} aria-label="Vehicle make" />
  </div>
  <BeDebug data={selected} isShown />
</div>
