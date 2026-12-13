<script lang="ts">
  let data = $state(["Banana", "Apple", "Orange", "Grapes"]);
</script>

<div>
  <div class="mb-3">
    <BeSortableCards bind:items={data} />
  </div>
  <BeDebug {data} isShown />
</div>
