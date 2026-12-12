<script lang="ts">
  import { toaster$ } from "@ngblaylock/bootstrap-extensions/svelte/Toaster";
</script>

<div class="hstack gap-2 flex-wrap">
  <BeButton
    colorVariant="info"
    onclick={() => toaster$.add("Simple default message.")}
  >
    Default Toast
  </BeButton>
  <BeButton
    colorVariant="success"
    onclick={() =>
      toaster$.add({
        message: "Changes saved successfully.",
        colorVariant: "success",
      })}
  >
    Success Toast
  </BeButton>
  <BeButton
    colorVariant="warning"
    onclick={() => toaster$.warning("Unsaved draft expires soon.")}
  >
    Warning Toast
  </BeButton>
  <BeButton
    colorVariant="danger"
    onclick={() => toaster$.danger("Could not reach the server.")}
  >
    Error Toast
  </BeButton>
  <BeButton
    colorVariant="base-i1"
    onclick={() =>
      toaster$.add({
        message: "Uses Bootstrap Extensions base-i1 variant.",
        colorVariant: "base-i1",
        title: "Custom Variant",
      })}
  >
    Base Variant
  </BeButton>
  <BeButton colorVariant="outline-contrast" onclick={() => toaster$.clear()}>
    Clear All
  </BeButton>
</div>
