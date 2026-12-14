<script lang="ts">
  import type {
    RichTextInputIcons,
    TipTapJsonNode,
  } from "@ngblaylock/bootstrap-extensions/svelte";

  const lucideIcons: RichTextInputIcons = {
    bold: "lucide:bold",
    italic: "lucide:italic",
    underline: "lucide:underline",
    strike: "lucide:strikethrough",
    bulletList: "lucide:list",
    orderedList: "lucide:list-ordered",
    blockquote: "lucide:quote",
    highlight: "lucide:highlighter",
    link: "lucide:link",
    undo: "lucide:undo-2",
    redo: "lucide:redo-2",
  };

  let jsonContent = $state<TipTapJsonNode>({
    type: "doc",
    content: [
      {
        type: "paragraph",
        content: [
          { type: "text", text: "Saved as " },
          {
            type: "text",
            text: "TipTap JSON",
            marks: [{ type: "bold" }],
          },
          { type: "text", text: " and rendered safely without " },
          {
            type: "text",
            text: "@html",
            marks: [{ type: "code" }],
          },
          { type: "text", text: "." },
        ],
      },
    ],
  });
</script>

<div>
  <div class="mb-3">
    <BeRichTextInput
      bind:value={jsonContent}
      format="json"
      icons={lucideIcons}
      placeholder="Write JSON-backed rich text..."
    />
  </div>

  <div class="card mb-3">
    <div class="card-header small fw-semibold">Rendered with BeSafeHtml (JSON)</div>
    <div class="card-body">
      <BeSafeHtml content={jsonContent} />
    </div>
  </div>

  <BeDebug data={jsonContent} isShown />
</div>
