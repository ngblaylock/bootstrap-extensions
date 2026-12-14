<script lang="ts">
</script>

<div class="vstack gap-3">
  <BContainer
    class="container-max-md bg-base-2 border border-base-4 rounded p-3"
  >
    <strong>BContainer</strong> with <code>class="container-max-md"</code>
    (caps max-width at 720px on md+ viewports)
  </BContainer>

  <BeContainer
    maxBreakpoint="md"
    class="bg-base-3 border border-base-4 rounded p-3"
  >
    <strong>BeContainer</strong> with <code>maxBreakpoint="md"</code>
  </BeContainer>

  <BeContainer
    maxBreakpoint="sm"
    class="bg-base-4 border border-base-4 rounded p-3"
  >
    <strong>BeContainer</strong> with <code>maxBreakpoint="sm"</code> (540px max)
  </BeContainer>
</div>
