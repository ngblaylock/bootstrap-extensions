<script lang="ts">
  import { Editor } from "@tiptap/core";
  import Highlight from "@tiptap/extension-highlight";
  import { Placeholder } from "@tiptap/extensions";
  import StarterKit from "@tiptap/starter-kit";
  import { onDestroy, onMount, tick } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import Button from "../Button.svelte";
  import type {
    RichTextFormat,
    RichTextInputIcons,
    TipTapJsonNode,
  } from "../types.js";

  const DEFAULT_ICONS: Required<RichTextInputIcons> = {
    bold: "mdi:format-bold",
    italic: "mdi:format-italic",
    underline: "mdi:format-underline",
    strike: "mdi:format-strikethrough",
    bulletList: "mdi:format-list-bulleted",
    orderedList: "mdi:format-list-numbered",
    blockquote: "mdi:format-quote-close",
    highlight: "mdi:format-color-highlight",
    link: "mdi:link-variant",
    undo: "mdi:undo",
    redo: "mdi:redo",
  };

  type Props = Omit<HTMLAttributes<HTMLDivElement>, "children" | "onchange"> & {
    /** Bound editor content as an HTML string (`format="html"`) or TipTap JSON (`format="json"`). */
    value?: string | TipTapJsonNode | null;
    /** Output/input format for `value` (`"html"` or `"json"`). */
    format?: RichTextFormat;
    /** Optional overrides for toolbar Iconify icons. */
    icons?: RichTextInputIcons;
    /** Placeholder text shown when the editor is empty. */
    placeholder?: string;
    /** Disables editing and toolbar controls. */
    isDisabled?: boolean;
    /** Applies Bootstrap `.is-valid` styling. */
    isValid?: boolean;
    /** Applies Bootstrap `.is-invalid` styling. */
    isInvalid?: boolean;
    /** Optional minimum height CSS length (sets `--bse-rich-text-min-height`). */
    minHeight?: string;
    /** Optional maximum height CSS length (sets `--bse-rich-text-max-height`). */
    maxHeight?: string;
    /** Optional form field `name` (renders a hidden input for form submission). */
    name?: string;
    /** Marks the hidden form input as required for native validation. */
    required?: boolean;
    /** Called when editor content changes. */
    onchange?: (value: string | TipTapJsonNode) => void;
    /** Reference to the root `.bse-rich-text-input` element. */
    elementRef?: HTMLDivElement | null;
  };

  let {
    class: className,
    elementRef = $bindable(null),
    format = "html",
    icons,
    isDisabled = false,
    isInvalid = false,
    isValid = false,
    maxHeight,
    minHeight,
    name,
    onchange,
    placeholder = "",
    required = false,
    style,
    value = $bindable(""),
    ...restOfProps
  }: Props = $props();

  const uid = $props.id();
  const linkUrlId = `bse-rti-link-${uid}`;
  const linkBlankId = `bse-rti-blank-${uid}`;

  let editorEl = $state<HTMLDivElement | null>(null);
  let editor = $state<Editor | undefined>(undefined);
  // Reactive tick counter to re-evaluate `editor.isActive(...)` on selection/transaction updates
  let editorStateTick = $state(0);

  let linkMenuOpen = $state(false);
  let linkUrl = $state("");
  let linkOpenInNewTab = $state(true);
  let linkDropdownRef = $state<HTMLDivElement | null>(null);
  let linkInputRef = $state<HTMLInputElement | null>(null);

  let lastInternalSerialized = "";

  function serializeValue(val: string | TipTapJsonNode | null | undefined): string {
    if (val === null || val === undefined) return "";
    return typeof val === "string" ? val : JSON.stringify(val);
  }

  onMount(() => {
    if (!editorEl) return;

    const initialContent = $state.snapshot(value) ?? "";
    lastInternalSerialized = serializeValue(value);

    editor = new Editor({
      element: editorEl,
      editable: !isDisabled,
      extensions: [
        StarterKit.configure({
          link: {
            openOnClick: false,
            defaultProtocol: "https",
          },
        }),
        Highlight.configure({}),
        Placeholder.configure({
          placeholder,
        }),
      ],
      content: initialContent,
      onSelectionUpdate: () => {
        editorStateTick += 1;
      },
      onUpdate: ({ editor: ed }) => {
        editorStateTick += 1;
        if (format === "json") {
          const json = ed.getJSON() as TipTapJsonNode;
          lastInternalSerialized = JSON.stringify(json);
          value = json;
          onchange?.(json);
        } else {
          const html = ed.getHTML();
          const next = html === "<p></p>" ? "" : html;
          lastInternalSerialized = next;
          if (value !== null || next !== "") {
            value = next;
          }
          onchange?.(next);
        }
      },
    });
  });

  onDestroy(() => {
    editor?.destroy();
  });

  // Sync external `value` changes into TipTap without resetting cursor on internal updates
  $effect(() => {
    if (!editor) return;
    const incoming = serializeValue(value);
    if (incoming === lastInternalSerialized) return;
    lastInternalSerialized = incoming;
    editor.commands.setContent($state.snapshot(value) ?? "", { emitUpdate: false });
  });

  // Sync `isDisabled`
  $effect(() => {
    if (!editor) return;
    const nextEditable = !isDisabled;
    if (editor.options.editable !== nextEditable) {
      editor.setEditable(nextEditable, false);
    }
  });

  // Close link dropdown on outside click or Escape
  $effect(() => {
    if (!linkMenuOpen) return;
    const onDocMouseDown = (event: MouseEvent) => {
      if (
        linkDropdownRef &&
        event.target instanceof Node &&
        !linkDropdownRef.contains(event.target)
      ) {
        linkMenuOpen = false;
      }
    };
    const onKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        linkMenuOpen = false;
        editor?.chain().focus().run();
      }
    };
    document.addEventListener("mousedown", onDocMouseDown);
    window.addEventListener("keydown", onKeydown);
    return () => {
      document.removeEventListener("mousedown", onDocMouseDown);
      window.removeEventListener("keydown", onKeydown);
    };
  });

  function changeBlockSelection(e: Event) {
    const target = e.currentTarget as HTMLSelectElement;
    const val = target.value;

    if (val === "paragraph") {
      editor?.chain().focus().setParagraph().run();
    } else {
      const level = Math.min(6, Math.max(1, Number(val) || 1)) as 1 | 2 | 3 | 4 | 5 | 6;
      editor?.chain().focus().toggleHeading({ level }).run();
    }
  }

  let currentBlock = $derived.by(() => {
    void editorStateTick;
    if (!editor) return "paragraph";
    for (const lvl of [1, 2, 3, 4, 5, 6] as const) {
      if (editor.isActive("heading", { level: lvl })) return String(lvl);
    }
    if (editor.isActive("paragraph")) return "paragraph";
    return "";
  });

  async function toggleLinkMenu() {
    if (isDisabled || !editor) return;
    if (linkMenuOpen) {
      linkMenuOpen = false;
      return;
    }

    if (editor.isActive("link")) {
      editor.chain().extendMarkRange("link").run();
    }

    const attrs = editor.getAttributes("link");
    linkUrl = typeof attrs.href === "string" ? attrs.href : "";
    linkOpenInNewTab = attrs.target ? attrs.target === "_blank" : true;
    linkMenuOpen = true;

    await tick();
    linkInputRef?.focus();
    linkInputRef?.select();
  }

  function applyLink(event?: Event) {
    event?.preventDefault();
    if (!editor) return;

    const trimmed = linkUrl.trim();
    if (!trimmed) {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      linkMenuOpen = false;
      return;
    }

    const target = linkOpenInNewTab ? "_blank" : null;
    const rel = linkOpenInNewTab ? "noopener noreferrer" : null;
    const { empty } = editor.state.selection;

    if (empty && !editor.isActive("link")) {
      editor
        .chain()
        .focus()
        .insertContent({
          type: "text",
          text: trimmed,
          marks: [{ type: "link", attrs: { href: trimmed, target, rel } }],
        })
        .run();
    } else {
      editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .setLink({ href: trimmed, target, rel })
        .run();
    }

    linkMenuOpen = false;
  }

  function removeLink() {
    if (!editor) return;
    editor.chain().focus().extendMarkRange("link").unsetLink().run();
    linkMenuOpen = false;
  }

  let plainText = $derived.by(() => {
    void editorStateTick;
    return editor?.getText() ?? "";
  });

  let serializedFormValue = $derived(
    format === "json"
      ? typeof value === "object" && value !== null
        ? JSON.stringify(value)
        : ""
      : typeof value === "string"
        ? value
        : "",
  );

  let mergedStyle = $derived.by(() => {
    const minRule = minHeight ? `--bse-rich-text-min-height: ${minHeight}` : "";
    const maxRule = maxHeight ? `--bse-rich-text-max-height: ${maxHeight}` : "";
    return [minRule, maxRule, style].filter(Boolean).join("; ") || undefined;
  });

  let resolvedIcons = $derived({ ...DEFAULT_ICONS, ...icons });

  function isActive(name: string): boolean {
    void editorStateTick;
    return Boolean(editor?.isActive(name));
  }
</script>

<div
  bind:this={elementRef}
  class={[
    "bse-rich-text-input form-control p-0",
    isValid && "is-valid",
    isInvalid && "is-invalid",
    className,
  ]}
  style={mergedStyle}
  {...restOfProps}
>
  {#if name}
    <input type="hidden" {name} value={serializedFormValue} />
  {/if}
  {#if required}
    <input
      type="text"
      value={plainText}
      required
      aria-hidden="true"
      class="visually-hidden"
      tabindex="-1"
    />
  {/if}

  <div class="bse-rich-text-toolbar">
    {#if editor}
      <div class="hstack gap-1 flex-wrap">
        <select
          aria-label="Block element"
          onchange={changeBlockSelection}
          value={currentBlock}
          disabled={isDisabled}
          class="form-select form-select-sm"
          style="max-width: 150px;"
        >
          <option value="paragraph">Paragraph</option>
          <option value="1">Heading 1</option>
          <option value="2">Heading 2</option>
          <option value="3">Heading 3</option>
          <option value="4">Heading 4</option>
          <option value="5">Heading 5</option>
          <option value="6">Heading 6</option>
        </select>

        <Button
          icon={resolvedIcons.bold}
          title="Bold"
          aria-label="Bold"
          aria-pressed={isActive("bold")}
          size="sm"
          colorVariant="link"
          class={["text-body", isActive("bold") && "active"]}
          disabled={isDisabled}
          onclick={() => editor?.chain().focus().toggleBold().run()}
        />
        <Button
          icon={resolvedIcons.italic}
          title="Italic"
          aria-label="Italic"
          aria-pressed={isActive("italic")}
          size="sm"
          colorVariant="link"
          class={["text-body", isActive("italic") && "active"]}
          disabled={isDisabled}
          onclick={() => editor?.chain().focus().toggleItalic().run()}
        />
        <Button
          icon={resolvedIcons.underline}
          title="Underline"
          aria-label="Underline"
          aria-pressed={isActive("underline")}
          size="sm"
          colorVariant="link"
          class={["text-body", isActive("underline") && "active"]}
          disabled={isDisabled}
          onclick={() => editor?.chain().focus().toggleUnderline().run()}
        />
        <Button
          icon={resolvedIcons.strike}
          title="Strikethrough"
          aria-label="Strikethrough"
          aria-pressed={isActive("strike")}
          size="sm"
          colorVariant="link"
          class={["text-body", isActive("strike") && "active"]}
          disabled={isDisabled}
          onclick={() => editor?.chain().focus().toggleStrike().run()}
        />

        <div class="vr mx-1"></div>

        <Button
          icon={resolvedIcons.bulletList}
          title="Bulleted list"
          aria-label="Bulleted list"
          aria-pressed={isActive("bulletList")}
          size="sm"
          colorVariant="link"
          class={["text-body", isActive("bulletList") && "active"]}
          disabled={isDisabled}
          onclick={() => editor?.chain().focus().toggleBulletList().run()}
        />
        <Button
          icon={resolvedIcons.orderedList}
          title="Numbered list"
          aria-label="Numbered list"
          aria-pressed={isActive("orderedList")}
          size="sm"
          colorVariant="link"
          class={["text-body", isActive("orderedList") && "active"]}
          disabled={isDisabled}
          onclick={() => editor?.chain().focus().toggleOrderedList().run()}
        />

        <div class="vr mx-1"></div>

        <Button
          icon={resolvedIcons.blockquote}
          title="Blockquote"
          aria-label="Blockquote"
          aria-pressed={isActive("blockquote")}
          size="sm"
          colorVariant="link"
          class={["text-body", isActive("blockquote") && "active"]}
          disabled={isDisabled}
          onclick={() => editor?.chain().focus().toggleBlockquote().run()}
        />
        <Button
          icon={resolvedIcons.highlight}
          title="Highlight"
          aria-label="Highlight"
          aria-pressed={isActive("highlight")}
          size="sm"
          colorVariant="link"
          class={["text-body", isActive("highlight") && "active"]}
          disabled={isDisabled}
          onclick={() => editor?.chain().focus().toggleHighlight().run()}
        />

        <div bind:this={linkDropdownRef} class="dropdown">
          <Button
            icon={resolvedIcons.link}
            title="Link"
            aria-label="Link"
            aria-expanded={linkMenuOpen}
            aria-pressed={isActive("link")}
            size="sm"
            colorVariant="link"
            class={["text-body", (isActive("link") || linkMenuOpen) && "active"]}
            disabled={isDisabled}
            onclick={toggleLinkMenu}
          />
          {#if linkMenuOpen}
            <div
              class="dropdown-menu show p-3 shadow-sm"
              style="min-width: 280px;"
            >
              <div class="mb-2">
                <label for={linkUrlId} class="form-label form-label-sm mb-1">
                  Link URL
                </label>
                <input
                  bind:this={linkInputRef}
                  id={linkUrlId}
                  type="url"
                  class="form-control form-control-sm"
                  placeholder="https://example.com"
                  bind:value={linkUrl}
                  onkeydown={(e) => {
                    if (e.key === "Enter") {
                      applyLink(e);
                    }
                  }}
                />
              </div>
              <div class="form-check mb-2">
                <input
                  id={linkBlankId}
                  type="checkbox"
                  class="form-check-input"
                  bind:checked={linkOpenInNewTab}
                />
                <label for={linkBlankId} class="form-check-label small">
                  Open in new tab
                </label>
              </div>
              <div class="d-flex align-items-center justify-content-between gap-2">
                <button
                  type="button"
                  class="btn btn-primary btn-sm"
                  onclick={applyLink}
                >
                  Apply
                </button>
                {#if isActive("link")}
                  <button
                    type="button"
                    class="btn btn-outline-danger btn-sm"
                    onclick={removeLink}
                  >
                    Remove
                  </button>
                {/if}
              </div>
            </div>
          {/if}
        </div>

        <div class="vr mx-1"></div>

        <Button
          icon={resolvedIcons.undo}
          title="Undo"
          aria-label="Undo"
          size="sm"
          colorVariant="link"
          class="text-body"
          disabled={isDisabled || !editor.can().undo()}
          onclick={() => editor?.commands.undo()}
        />
        <Button
          icon={resolvedIcons.redo}
          title="Redo"
          aria-label="Redo"
          size="sm"
          colorVariant="link"
          class="text-body"
          disabled={isDisabled || !editor.can().redo()}
          onclick={() => editor?.commands.redo()}
        />
      </div>
    {/if}
  </div>

  <div bind:this={editorEl}></div>
</div>
