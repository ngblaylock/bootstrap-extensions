<script lang="ts">
  let borderLoading = $state(false);
  let growLoading = $state(false);

  function preview(which: "border" | "grow") {
    if (which === "border") {
      borderLoading = true;
      setTimeout(() => (borderLoading = false), 2000);
    } else {
      growLoading = true;
      setTimeout(() => (growLoading = false), 2000);
    }
  }
</script>

<div class="hstack gap-2 flex-wrap">
  <BE.Button
    colorVariant="success"
    loading={borderLoading}
    onclick={() => preview("border")}
  >
    Preview Border (2s)
  </BE.Button>
  <BE.Button
    colorVariant="success"
    loading={growLoading ? "grow" : false}
    onclick={() => preview("grow")}
  >
    Preview Grow (2s)
  </BE.Button>
</div>
