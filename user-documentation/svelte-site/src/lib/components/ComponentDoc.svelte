<script lang="ts">
  import Icon from "@iconify/svelte";
  import type { Component, Snippet } from "svelte";
  import CodeBlock from "./CodeBlock.svelte";

  const exampleModules = import.meta.glob<{ default: Component }>(
    "/src/lib/examples/*.svelte",
    { eager: true },
  );
  const exampleRawSources = import.meta.glob<string>(
    "/src/lib/examples/*.svelte",
    {
      eager: true,
      query: "?raw",
      import: "default",
    },
  );

  interface Props {
    /** Filename (without `.svelte`) inside `$lib/examples/`. */
    example: string;
    /** Section heading rendered above the card. */
    title?: string;
    /** Optional description rendered above the live preview. */
    children?: Snippet;
    /** Whether the source drawer starts expanded. */
    defaultOpen?: boolean;
  }

  let {
    example,
    title,
    children,
    defaultOpen = false,
  }: Props = $props();

  let isOpen = $state(false);
  $effect(() => {
    isOpen = defaultOpen;
  });

  let modulePath = $derived(`/src/lib/examples/${example}.svelte`);
  let ExampleComponent = $derived(exampleModules[modulePath]?.default);
  let rawSource = $derived(exampleRawSources[modulePath] ?? "");
</script>

<section class="mb-4">
  {#if title}
    <h2 class="mt-4">{title}</h2>
  {/if}
  {#if children}
    <div class="mb-2">{@render children()}</div>
  {/if}

  <div class="card overflow-hidden">
    <div class="p-4 bg-base-1">
      {#if ExampleComponent}
        <ExampleComponent />
      {:else}
        <div class="alert alert-danger mb-0">
          Missing example: <code>{modulePath}</code>
        </div>
      {/if}
    </div>

    {#if rawSource}
      <div class="border-top border-base-4 bg-base-2">
        <button
          type="button"
          class="btn btn-sm w-100 d-flex align-items-center justify-content-between rounded-0 px-3 py-2 text-start border-0"
          onclick={() => (isOpen = !isOpen)}
          aria-expanded={isOpen}
        >
          <span class="d-inline-flex align-items-center gap-2 fw-medium">
            <Icon icon="mdi:code-tags" />
            Code Example
          </span>
          <Icon icon={isOpen ? "mdi:chevron-up" : "mdi:chevron-down"} />
        </button>

        {#if isOpen}
          <div class="border-top border-base-4">
            <CodeBlock code={rawSource} lang="svelte" class="rounded-0" />
          </div>
        {/if}
      </div>
    {/if}
  </div>
</section>
