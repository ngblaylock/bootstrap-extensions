<script lang="ts">
  let { partials }: { partials: string[] } = $props();
</script>

<h2 class="mt-4">Styles</h2>
<p>
  If you are not importing the full <code>@ngblaylock/bootstrap-extensions/scss</code>
  or <code>@ngblaylock/bootstrap-extensions/css</code> bundle, import
  {partials.length === 1 ? "this component's stylesheet" : "these stylesheets"}:
</p>
<ul>
  <li>
    <strong>Sass:</strong>
    {#each partials as name, i (name)}
      {#if i > 0}, {/if}<code>@import "@ngblaylock/bootstrap-extensions/scss/_{name}";</code>
    {/each}
  </li>
  <li>
    <strong>Prebuilt CSS:</strong>
    {#each partials as name, i (name)}
      {#if i > 0}, {/if}<code>import "@ngblaylock/bootstrap-extensions/css/{name}.min.css";</code>
    {/each}
  </li>
</ul>
