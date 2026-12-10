<script lang="ts">
  const ICONS = {
    light: "circum:brightness-up",
    dark: "circum:dark",
    system: "circum:desktop",
  } as const;
</script>

<div class="hstack gap-3 flex-wrap">
  <BE.ThemeSwitch icons={ICONS} />

  <BE.ThemeSwitch>
    {#snippet children({ theme, toggle })}
      <BE.Button
        colorVariant="outline-base-i2"
        iconLeft={ICONS[theme ?? "system"]}
        onclick={toggle}
      >
        Theme: {theme ?? "system"}
      </BE.Button>
    {/snippet}
  </BE.ThemeSwitch>
</div>
