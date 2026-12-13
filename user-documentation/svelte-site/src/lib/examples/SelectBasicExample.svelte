<script lang="ts">
  const cars = ["Toyota", "Honda", "Ford", "Chevrolet", "Kia", "Subaru"];

  let selected = $state<string | undefined>("Honda");
</script>

<div>
  <div class="mb-3">
    <BeSelect
      options={cars}
      bind:value={selected}
      positionStrategy="fixed"
      aria-label="Select a car"
    />
  </div>
  <BeDebug data={selected} isShown />
</div>
