<script lang="ts">
</script>

<div class="hstack gap-4 flex-wrap align-items-center">
  <div class="d-flex align-items-center gap-3">
    <BeThemeSwitch id="demo-switch-default" />
    <label for="demo-switch-default">Default (light → dark → system)</label>
  </div>

  <div class="d-flex align-items-center gap-3">
    <BeThemeSwitch id="demo-switch-custom" order={["dark", "light"]} />
    <label for="demo-switch-custom">No system (dark ↔ light)</label>
  </div>
</div>
