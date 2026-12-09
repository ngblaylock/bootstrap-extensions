<script lang="ts">
  let count = $state(1);

  let payload = $derived({
    app: "bootstrap-extensions",
    version: count,
    features: ["base-theme", "shiki", "toaster"],
    active: count % 2 === 1,
    notes: null,
  });
</script>

<div class="mb-3 hstack gap-2">
  <BE.Button colorVariant="primary" size="sm" onclick={() => count++}>
    Increment State ({count})
  </BE.Button>
</div>

<BE.Debug isShown title="Reactive State" data={payload} />

<BE.Debug
  isShown
  title="Custom Shiki Theme (material-theme)"
  shikiTheme="material-theme"
  data={["one", 2, true, null]}
  class="mb-0"
/>
