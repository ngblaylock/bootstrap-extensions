<script lang="ts">
  import { resolve } from "$app/paths";
  let isOpen = $state(false);
</script>

<div class="border rounded overflow-hidden">
  <BeSideNav header="Section Menu" bind:isOpen style="min-height: 320px">
    {#snippet tools()}
      <BeButton
        colorVariant="secondary"
        size="sm"
        icon="mdi:plus"
        title="Add item"
        aria-label="Add item"
      />
    {/snippet}

    {#snippet navContent()}
      <ul class="nav flex-column px-3">
        <li class="nav-item">
          <a class="nav-link active" href={resolve("/side-nav")}>Overview</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href={resolve("/app-nav")}>AppNav</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href={resolve("/configuration")}>Configuration</a>
        </li>
      </ul>
    {/snippet}

    <div class="p-4">
      <h5 class="mb-2">Main Content</h5>
      <p class="mb-0 text-body-secondary">
        On mobile (&lt; lg), <code>BeSideNav</code> collapses into a toolbar with
        an offcanvas drawer. On desktop (lg+), it renders as a sticky sidebar.
      </p>
    </div>
  </BeSideNav>
</div>
