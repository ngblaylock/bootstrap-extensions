<script lang="ts">
  import Icon from "@iconify/svelte";
  import { codeToHtml, type BundledLanguage } from "shiki";

  interface Props {
    code: string;
    lang?: BundledLanguage | "text";
    class?: string;
    copyable?: boolean;
  }

  let {
    code,
    lang = "svelte",
    class: className,
    copyable = true,
  }: Props = $props();

  let trimmed = $derived(code.trim());
  let highlightedHtml = $state<string | null>(null);
  let copied = $state(false);

  $effect(() => {
    let cancelled = false;
    const source = trimmed;
    const language = lang;

    codeToHtml(source, {
      lang: language,
      theme: "material-theme",
    })
      .then((html) => {
        if (!cancelled) {
          highlightedHtml = html;
        }
      })
      .catch(() => {
        if (!cancelled) {
          highlightedHtml = null;
        }
      });

    return () => {
      cancelled = true;
    };
  });

  async function copyCode() {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(trimmed);
      copied = true;
      setTimeout(() => {
        copied = false;
      }, 1500);
    } catch {
      // Clipboard blocked or unavailable
    }
  }
</script>

<div class={["position-relative bse-code-block", className]}>
  {#if copyable}
    <button
      type="button"
      class="btn btn-sm btn-outline-secondary position-absolute top-0 end-0 m-2 d-inline-flex align-items-center gap-1"
      onclick={copyCode}
      aria-label="Copy code"
    >
      <Icon icon={copied ? "mdi:check" : "mdi:content-copy"} />
      <span>{copied ? "Copied" : "Copy"}</span>
    </button>
  {/if}

  {#if highlightedHtml}
    {@html highlightedHtml}
  {:else}
    <pre class="m-0 p-3 overflow-auto"><code>{trimmed}</code></pre>
  {/if}
</div>

<style>
  .bse-code-block :global(pre) {
    margin: 0;
    padding: 1rem;
    overflow: auto;
    border-radius: var(--bs-border-radius, 0.375rem);
    font-size: 0.875rem;
    background-color: var(--bse-base-i1);
    color: var(--bse-base-1);
  }

  .bse-code-block.rounded-0 :global(pre) {
    border-radius: 0;
  }

  .bse-code-block :global(.shiki) {
    background-color: var(--bse-base-i1) !important;
  }

  :global([data-bs-theme="dark"]) .bse-code-block :global(pre) {
    background-color: rgba(0, 0, 0, 0.2);
    color: var(--bse-base-i1);
  }

  :global([data-bs-theme="dark"]) .bse-code-block :global(.shiki) {
    background-color: rgba(0, 0, 0, 0.2) !important;
  }
</style>
