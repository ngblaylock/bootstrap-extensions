<script lang="ts">
  import { toast$ } from "@ngblaylock/bootstrap-extensions/svelte/Toaster";
</script>

<div class="hstack gap-2 flex-wrap">
  <BE.Button
    colorVariant="success"
    onclick={() => toast$.success("Changes saved successfully.")}
  >
    Success Toast
  </BE.Button>
  <BE.Button
    colorVariant="warning"
    onclick={() => toast$.warning("Unsaved draft expires soon.")}
  >
    Warning Toast
  </BE.Button>
  <BE.Button
    colorVariant="danger"
    onclick={() => toast$.danger("Could not reach the server.")}
  >
    Error Toast
  </BE.Button>
  <BE.Button
    colorVariant="info"
    onclick={() => toast$.info("Sync completed in 42ms.")}
  >
    Info Toast
  </BE.Button>
  <BE.Button
    colorVariant="base-i1"
    onclick={() =>
      toast$.show("base-i1", "Uses Bootstrap Extensions base-i1 variant.", {
        title: "Custom Variant",
      })}
  >
    Base Variant
  </BE.Button>
  <BE.Button colorVariant="outline-contrast" onclick={() => toast$.clear()}>
    Clear All
  </BE.Button>
</div>
