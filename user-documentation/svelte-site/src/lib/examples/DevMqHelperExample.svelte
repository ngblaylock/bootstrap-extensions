<script lang="ts">
  let showHelper = $state(false);
</script>

<BeButton
  colorVariant={showHelper ? "danger" : "primary"}
  onclick={() => (showHelper = !showHelper)}
>
  {showHelper ? "Hide" : "Show"} Bottom-Right MQ Helper
</BeButton>

<BeDevMqHelper isShown={showHelper} />
