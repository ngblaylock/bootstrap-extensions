<script lang="ts">
</script>

<div class="vstack gap-2">
  <BeDevNote isShown>
    Default dev note guarded by <code>import.meta.env.DEV</code> (forced visible here with <code>isShown</code>).
  </BeDevNote>

  <BeDevNote isShown title="API Todo" icon="mdi:alert-circle-outline">
    Custom title and icon rendered in the dev note header.
  </BeDevNote>

  <BeDevNote isShown title="Plain Header" icon={false} class="mb-0">
    Pass <code>icon=&#123;false&#125;</code> to omit the icon cleanly.
  </BeDevNote>
</div>
