<script lang="ts">
  const ICONS = {
    light: "circum:brightness-up",
    dark: "circum:dark",
    system: "circum:desktop",
  } as const;
</script>

<div class="hstack gap-3 flex-wrap">
  <BeThemeSwitch icons={ICONS} />

  <BeThemeSwitch>
    {#snippet children({ theme, toggle })}
      <BeButton
        colorVariant="outline-base-i2"
        iconLeft={ICONS[theme ?? "system"]}
        onclick={toggle}
      >
        Theme: {theme ?? "system"}
      </BeButton>
    {/snippet}
  </BeThemeSwitch>
</div>
