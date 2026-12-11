<script lang="ts">
  import { toaster$ } from "@ngblaylock/bootstrap-extensions/svelte/Toaster";
</script>

<div class="hstack gap-2 flex-wrap">
  <BE.Button
    colorVariant="info"
    onclick={() => toaster$.add("Simple default message.")}
  >
    Default Toast
  </BE.Button>
  <BE.Button
    colorVariant="success"
    onclick={() =>
      toaster$.add({
        message: "Changes saved successfully.",
        colorVariant: "success",
      })}
  >
    Success Toast
  </BE.Button>
  <BE.Button
    colorVariant="warning"
    onclick={() => toaster$.warning("Unsaved draft expires soon.")}
  >
    Warning Toast
  </BE.Button>
  <BE.Button
    colorVariant="danger"
    onclick={() => toaster$.danger("Could not reach the server.")}
  >
    Error Toast
  </BE.Button>
  <BE.Button
    colorVariant="base-i1"
    onclick={() =>
      toaster$.add({
        message: "Uses Bootstrap Extensions base-i1 variant.",
        colorVariant: "base-i1",
        title: "Custom Variant",
      })}
  >
    Base Variant
  </BE.Button>
  <BE.Button colorVariant="outline-contrast" onclick={() => toaster$.clear()}>
    Clear All
  </BE.Button>
</div>
