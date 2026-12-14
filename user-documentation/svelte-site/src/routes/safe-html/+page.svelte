<script lang="ts">
  import PropsTable, { type PropDocRow } from "#lib/components/PropsTable.svelte";
  import ComponentDoc from "#lib/components/ComponentDoc.svelte";

  const props: PropDocRow[] = [
    {
      "prop": "allowedTags",
      "type": "string[]",
      "default": "safe defaults",
      "description": "Optional allowlist override of permitted HTML tag names for string input."
    },
    {
      "prop": "content",
      "type": "string | TipTapJsonNode | null",
      "default": "\"\"",
      "description": "HTML string (sanitized) or TipTap JSON document (rendered via Svelte templates)."
    },
    {
      "prop": "elementRef",
      "type": "HTMLDivElement | null",
      "default": "null",
      "isBindable": true,
      "description": "Reference to the root <code>.bse-safe-html</code> element."
    }
  ];
</script>

<svelte:head>
  <title>SafeHtml — Bootstrap Extensions (Svelte 5)</title>
</svelte:head>

<h1>SafeHtml</h1>

<p>
  <code>BeSafeHtml</code> safely renders either client-provided HTML strings
  (allowlist-sanitized, stripping scripts, event handlers, and unsafe link
  protocols) or <code>TipTapJsonNode</code> documents using native Svelte
  templates—without requiring TipTap on read-only pages.
</p>

<ComponentDoc title="Sanitizing Untrusted HTML" example="SafeHtmlExample" />

<PropsTable {props} />
