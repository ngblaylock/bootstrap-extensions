<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import type { TipTapJsonMark, TipTapJsonNode } from "./types.js";

  const DEFAULT_ALLOWED_TAGS = new Set([
    "p",
    "br",
    "hr",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "strong",
    "b",
    "em",
    "i",
    "u",
    "s",
    "del",
    "mark",
    "code",
    "pre",
    "blockquote",
    "ul",
    "ol",
    "li",
    "a",
    "span",
    "div",
  ]);

  const DROP_WITH_CONTENT_TAGS = new Set([
    "script",
    "style",
    "iframe",
    "object",
    "embed",
    "svg",
    "math",
    "template",
    "noscript",
  ]);

  const ALLOWED_ATTRS_BY_TAG: Record<string, Set<string>> = {
    a: new Set(["href", "target", "rel", "title"]),
    ol: new Set(["start"]),
  };

  type Props = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    /** HTML string or TipTap JSON document to render safely. */
    content?: string | TipTapJsonNode | null;
    /** Optional override for allowed HTML tag names when `content` is an HTML string. */
    allowedTags?: string[];
    /** Reference to the root `.bse-safe-html` element. */
    elementRef?: HTMLDivElement | null;
  };

  let {
    allowedTags,
    class: className,
    content = "",
    elementRef = $bindable(null),
    ...restOfProps
  }: Props = $props();

  let allowedTagSet = $derived(
    allowedTags
      ? new Set(allowedTags.map((t) => t.toLowerCase()))
      : DEFAULT_ALLOWED_TAGS,
  );

  function isSafeUrl(raw: unknown): string | undefined {
    if (typeof raw !== "string") return undefined;
    const trimmed = raw.trim();
    if (!trimmed) return undefined;

    // Allow relative URLs and hash links
    if (
      trimmed.startsWith("/") ||
      trimmed.startsWith("#") ||
      trimmed.startsWith("./") ||
      trimmed.startsWith("../")
    ) {
      return trimmed;
    }

    // Strip control/whitespace characters before checking protocol
    const normalized = trimmed.replace(/[\u0000-\u0020]+/g, "").toLowerCase();
    if (
      normalized.startsWith("http:") ||
      normalized.startsWith("https:") ||
      normalized.startsWith("mailto:") ||
      normalized.startsWith("tel:")
    ) {
      return trimmed;
    }

    return undefined;
  }

  function escapeHtml(text: string): string {
    return text
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function sanitizeElement(node: Node, tags: Set<string>): string {
    if (node.nodeType === 3) {
      return escapeHtml(node.textContent ?? "");
    }
    if (node.nodeType !== 1) return "";

    const el = node as Element;
    const tag = el.tagName.toLowerCase();

    if (DROP_WITH_CONTENT_TAGS.has(tag)) {
      return "";
    }

    const childrenHtml = Array.from(el.childNodes)
      .map((child) => sanitizeElement(child, tags))
      .join("");

    if (!tags.has(tag)) {
      return childrenHtml;
    }

    const allowedAttrs = ALLOWED_ATTRS_BY_TAG[tag];
    const attrParts: string[] = [];

    if (allowedAttrs) {
      const hasBlankTarget =
        tag === "a" && el.getAttribute("target") === "_blank";
      for (const attr of Array.from(el.attributes)) {
        const name = attr.name.toLowerCase();
        if (!allowedAttrs.has(name)) continue;

        if (name === "href") {
          const safeHref = isSafeUrl(attr.value);
          if (safeHref) {
            attrParts.push(`href="${escapeHtml(safeHref)}"`);
          }
        } else if (name === "target") {
          if (attr.value === "_blank" || attr.value === "_self") {
            attrParts.push(`target="${attr.value}"`);
          }
        } else if (name === "rel") {
          if (!hasBlankTarget) {
            attrParts.push(`rel="${escapeHtml(attr.value)}"`);
          }
        } else if (name === "start") {
          const num = Number.parseInt(attr.value, 10);
          if (!Number.isNaN(num)) {
            attrParts.push(`start="${num}"`);
          }
        } else {
          attrParts.push(`${name}="${escapeHtml(attr.value)}"`);
        }
      }

      if (hasBlankTarget) {
        attrParts.push('rel="noopener noreferrer"');
      }
    }

    const attrString = attrParts.length > 0 ? ` ${attrParts.join(" ")}` : "";
    if (tag === "br" || tag === "hr") {
      return `<${tag}${attrString}>`;
    }
    return `<${tag}${attrString}>${childrenHtml}</${tag}>`;
  }

  function findTagEnd(html: string, start: number): number {
    let quote: '"' | "'" | null = null;
    for (let i = start + 1; i < html.length; i++) {
      const ch = html[i];
      if (quote) {
        if (ch === quote) quote = null;
      } else if (ch === '"' || ch === "'") {
        quote = ch;
      } else if (ch === ">") {
        return i;
      }
    }
    return -1;
  }

  function sanitizeSsrAttrs(tag: string, rawAttrs: string): string {
    const allowedAttrs = ALLOWED_ATTRS_BY_TAG[tag];
    if (!allowedAttrs || !rawAttrs.trim()) return "";

    const attrParts: string[] = [];
    let hasBlankTarget = false;
    let rawRel: string | undefined;
    const attrRegex = /([a-zA-Z0-9-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g;
    for (const m of rawAttrs.matchAll(attrRegex)) {
      const name = m[1].toLowerCase();
      const val = m[2] ?? m[3] ?? m[4] ?? "";
      if (!allowedAttrs.has(name)) continue;

      if (name === "href") {
        const safeHref = isSafeUrl(val);
        if (safeHref) attrParts.push(`href="${escapeHtml(safeHref)}"`);
      } else if (name === "target") {
        if (val === "_blank" || val === "_self") {
          attrParts.push(`target="${val}"`);
          if (val === "_blank") hasBlankTarget = true;
        }
      } else if (name === "rel") {
        rawRel = val;
      } else if (name === "start") {
        const num = Number.parseInt(val, 10);
        if (!Number.isNaN(num)) attrParts.push(`start="${num}"`);
      } else {
        attrParts.push(`${name}="${escapeHtml(val)}"`);
      }
    }

    if (tag === "a" && hasBlankTarget) {
      attrParts.push('rel="noopener noreferrer"');
    } else if (rawRel !== undefined) {
      attrParts.push(`rel="${escapeHtml(rawRel)}"`);
    }

    return attrParts.length > 0 ? ` ${attrParts.join(" ")}` : "";
  }

  function sanitizeHtmlSsr(raw: string, tags: Set<string>): string {
    const out: string[] = [];
    const dropStack: string[] = [];
    let i = 0;

    while (i < raw.length) {
      const lt = raw.indexOf("<", i);
      if (lt === -1) {
        if (dropStack.length === 0) out.push(raw.slice(i));
        break;
      }

      if (lt > i && dropStack.length === 0) {
        out.push(raw.slice(i, lt));
      }

      // Skip HTML comments
      if (raw.startsWith("<!--", lt)) {
        const commentEnd = raw.indexOf("-->", lt + 4);
        i = commentEnd === -1 ? raw.length : commentEnd + 3;
        continue;
      }

      const gt = findTagEnd(raw, lt);
      if (gt === -1) {
        if (dropStack.length === 0) out.push("&lt;");
        i = lt + 1;
        continue;
      }

      const token = raw.slice(lt + 1, gt);
      const tagMatch = token.match(/^(\/?)([a-zA-Z0-9-]+)([\s\S]*)$/);
      i = gt + 1;

      if (!tagMatch) {
        if (dropStack.length === 0) out.push(escapeHtml(`<${token}>`));
        continue;
      }

      const isClosing = tagMatch[1] === "/";
      const tag = tagMatch[2].toLowerCase();
      const rawAttrs = tagMatch[3];
      const isSelfClosing = rawAttrs.trimEnd().endsWith("/");

      if (dropStack.length > 0) {
        if (isClosing && dropStack[dropStack.length - 1] === tag) {
          dropStack.pop();
        } else if (!isClosing && !isSelfClosing && DROP_WITH_CONTENT_TAGS.has(tag)) {
          dropStack.push(tag);
        }
        continue;
      }

      if (DROP_WITH_CONTENT_TAGS.has(tag)) {
        if (!isClosing && !isSelfClosing) {
          dropStack.push(tag);
        }
        continue;
      }

      if (!tags.has(tag)) continue;

      if (isClosing) {
        if (tag !== "br" && tag !== "hr") {
          out.push(`</${tag}>`);
        }
        continue;
      }

      out.push(`<${tag}${sanitizeSsrAttrs(tag, rawAttrs)}>`);
    }

    return out.join("");
  }

  function sanitizeHtml(raw: string, tags: Set<string>): string {
    if (!raw) return "";
    if (typeof DOMParser !== "undefined") {
      const doc = new DOMParser().parseFromString(raw, "text/html");
      return Array.from(doc.body.childNodes)
        .map((child) => sanitizeElement(child, tags))
        .join("");
    }
    return sanitizeHtmlSsr(raw, tags);
  }

  let isJsonContent = $derived(
    typeof content === "object" && content !== null && "type" in content,
  );

  let sanitizedHtml = $derived(
    typeof content === "string" ? sanitizeHtml(content, allowedTagSet) : "",
  );

  function getMark(marks: TipTapJsonMark[] | undefined, type: string): TipTapJsonMark | undefined {
    return marks?.find((m) => m.type === type);
  }

  function headingLevel(node: TipTapJsonNode): 1 | 2 | 3 | 4 | 5 | 6 {
    const lvl = Number(node.attrs?.level);
    if (lvl >= 1 && lvl <= 6) return lvl as 1 | 2 | 3 | 4 | 5 | 6;
    return 1;
  }
</script>

{#snippet renderMarks(text: string, marks: TipTapJsonMark[], idx: number)}
  {#if idx >= marks.length}
    {text}
  {:else}
    {@const mark = marks[idx]}
    {#if mark.type === "bold"}
      <strong>{@render renderMarks(text, marks, idx + 1)}</strong>
    {:else if mark.type === "italic"}
      <em>{@render renderMarks(text, marks, idx + 1)}</em>
    {:else if mark.type === "underline"}
      <u>{@render renderMarks(text, marks, idx + 1)}</u>
    {:else if mark.type === "strike"}
      <s>{@render renderMarks(text, marks, idx + 1)}</s>
    {:else if mark.type === "code"}
      <code>{@render renderMarks(text, marks, idx + 1)}</code>
    {:else if mark.type === "highlight"}
      <mark>{@render renderMarks(text, marks, idx + 1)}</mark>
    {:else if mark.type === "link"}
      {@const safeHref = isSafeUrl(mark.attrs?.href)}
      {@const target = mark.attrs?.target === "_blank" ? "_blank" : undefined}
      {#if safeHref}
        <a
          href={safeHref}
          {target}
          rel={target === "_blank" ? "noopener noreferrer" : undefined}
        >
          {@render renderMarks(text, marks, idx + 1)}
        </a>
      {:else}
        {@render renderMarks(text, marks, idx + 1)}
      {/if}
    {:else}
      {@render renderMarks(text, marks, idx + 1)}
    {/if}
  {/if}
{/snippet}

{#snippet renderNode(node: TipTapJsonNode)}
  {#if node.type === "doc"}
    {#each node.content ?? [] as child}
      {@render renderNode(child)}
    {/each}
  {:else if node.type === "paragraph"}
    <p>
      {#each node.content ?? [] as child}
        {@render renderNode(child)}
      {/each}
    </p>
  {:else if node.type === "heading"}
    {@const level = headingLevel(node)}
    {#if level === 1}
      <h1>{#each node.content ?? [] as child}{@render renderNode(child)}{/each}</h1>
    {:else if level === 2}
      <h2>{#each node.content ?? [] as child}{@render renderNode(child)}{/each}</h2>
    {:else if level === 3}
      <h3>{#each node.content ?? [] as child}{@render renderNode(child)}{/each}</h3>
    {:else if level === 4}
      <h4>{#each node.content ?? [] as child}{@render renderNode(child)}{/each}</h4>
    {:else if level === 5}
      <h5>{#each node.content ?? [] as child}{@render renderNode(child)}{/each}</h5>
    {:else}
      <h6>{#each node.content ?? [] as child}{@render renderNode(child)}{/each}</h6>
    {/if}
  {:else if node.type === "bulletList"}
    <ul>
      {#each node.content ?? [] as child}
        {@render renderNode(child)}
      {/each}
    </ul>
  {:else if node.type === "orderedList"}
    <ol start={typeof node.attrs?.start === "number" ? node.attrs.start : undefined}>
      {#each node.content ?? [] as child}
        {@render renderNode(child)}
      {/each}
    </ol>
  {:else if node.type === "listItem"}
    <li>
      {#each node.content ?? [] as child}
        {@render renderNode(child)}
      {/each}
    </li>
  {:else if node.type === "blockquote"}
    <blockquote>
      {#each node.content ?? [] as child}
        {@render renderNode(child)}
      {/each}
    </blockquote>
  {:else if node.type === "codeBlock"}
    <pre><code>{#each node.content ?? [] as child}{@render renderNode(child)}{/each}</code></pre>
  {:else if node.type === "hardBreak"}
    <br />
  {:else if node.type === "horizontalRule"}
    <hr />
  {:else if node.type === "text"}
    {@const txt = node.text ?? ""}
    {#if node.marks && node.marks.length > 0}
      {@render renderMarks(txt, node.marks, 0)}
    {:else}
      {txt}
    {/if}
  {/if}
{/snippet}

<div
  bind:this={elementRef}
  class={["bse-safe-html", className]}
  {...restOfProps}
>
  {#if isJsonContent && content && typeof content === "object"}
    {@render renderNode(content)}
  {:else if sanitizedHtml}
    {@html sanitizedHtml}
  {/if}
</div>
