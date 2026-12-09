<script lang="ts">
  let showHelper = $state(false);
</script>

<BE.Button
  colorVariant={showHelper ? "danger" : "primary"}
  onclick={() => (showHelper = !showHelper)}
>
  {showHelper ? "Hide" : "Show"} Bottom-Right MQ Helper
</BE.Button>

<BE.DevMqHelper isShown={showHelper} />
