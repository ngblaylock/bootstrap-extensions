import path from "node:path";
import { parse } from "svelte/compiler";
/**
 * Replaces the inner contents of `<style ...>...</style>` blocks with spaces
 * so SCSS/LESS styles don't fail Svelte's built-in CSS parser while keeping byte offsets intact.
 */
function maskStyleBlocks(code) {
    return code.replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi, (_, open, body, close) => `${open}${" ".repeat(body.length)}${close}`);
}
/**
 * Replaces the inner contents of `<script ...>...</script>` blocks with spaces
 * as a fallback only if `parse()` rejects non-standard script syntax, preserving byte offsets.
 */
function maskScriptBlocks(code) {
    return code.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi, (_, open, body, close) => `${open}${" ".repeat(body.length)}${close}`);
}
function parseTemplateAst(code) {
    const styleMasked = maskStyleBlocks(code);
    try {
        return parse(styleMasked, { modern: true });
    }
    catch {
        const fullyMasked = maskScriptBlocks(styleMasked);
        return parse(fullyMasked, { modern: true });
    }
}
function walkAst(node, visit) {
    if (!node || typeof node !== "object")
        return;
    const astNode = node;
    if (typeof astNode.type === "string") {
        visit(astNode);
    }
    for (const value of Object.values(astNode)) {
        if (Array.isArray(value)) {
            for (const item of value) {
                walkAst(item, visit);
            }
        }
        else if (value &&
            typeof value === "object" &&
            typeof value.type === "string") {
            walkAst(value, visit);
        }
    }
}
function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function stripJsComments(source) {
    return source.replace(/("(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`)|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (match, literal) => (literal ?? ""));
}
/**
 * Checks whether an identifier is already imported or declared in any `<script>` block.
 */
export function isAlreadyDeclaredOrImported(code, name) {
    const escaped = escapeRegExp(name);
    const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
    let match;
    while ((match = scriptRegex.exec(code)) !== null) {
        const scriptBody = stripJsComments(match[1]);
        const importRegex = new RegExp(`import\\s+(?:type\\s+)?(?:\\*\\s+as\\s+${escaped}\\b|\\{[^}]*\\b${escaped}\\b[^}]*\\}|${escaped}\\b(?:\\s*,\\s*(?:\\{[^}]*\\}|\\*\\s+as\\s+\\w+))?)\\s+from\\b`);
        if (importRegex.test(scriptBody))
            return true;
        const declRegex = new RegExp(`(?:const|let|var|function|class|type|interface)\\s+${escaped}\\b`);
        if (declRegex.test(scriptBody))
            return true;
    }
    return false;
}
function formatPropValue(value) {
    if (value === undefined)
        return null;
    if (typeof value === "string")
        return JSON.stringify(value);
    return `{${JSON.stringify(value)}}`;
}
function collectDefaultPropEdits(code, node, defaults) {
    if (!defaults || !node.name)
        return [];
    const attrs = node.attributes ?? [];
    const explicitNames = new Set();
    let existingClassAttr;
    for (const attr of attrs) {
        if ((attr.type === "Attribute" || attr.type === "BindDirective") &&
            typeof attr.name === "string") {
            explicitNames.add(attr.name);
            if (attr.type === "Attribute" && attr.name === "class") {
                existingClassAttr = attr;
            }
        }
    }
    const edits = [];
    const propStrings = [];
    for (const [key, value] of Object.entries(defaults)) {
        if (value === undefined)
            continue;
        if (key === "class" && existingClassAttr) {
            if (typeof value === "string" && value.trim().length > 0) {
                const defaultClass = value.trim();
                const attrVal = existingClassAttr.value;
                if (Array.isArray(attrVal) && attrVal.length > 0) {
                    const allText = attrVal.every((part) => part && typeof part === "object" && part.type === "Text");
                    if (allText) {
                        const rawText = attrVal
                            .map((part) => String(part.raw ?? part.data ?? ""))
                            .join("");
                        edits.push({
                            start: existingClassAttr.start,
                            end: existingClassAttr.end,
                            text: `class=${JSON.stringify(`${defaultClass} ${rawText}`.trim())}`,
                        });
                    }
                    else {
                        const firstPart = attrVal[0];
                        edits.push({
                            start: firstPart.start,
                            end: firstPart.start,
                            text: `${defaultClass} `,
                        });
                    }
                }
                else if (attrVal &&
                    typeof attrVal === "object" &&
                    attrVal.type === "ExpressionTag" &&
                    attrVal.expression) {
                    const expr = attrVal.expression;
                    const exprSource = code.slice(expr.start, expr.end).trim();
                    edits.push({
                        start: existingClassAttr.start,
                        end: existingClassAttr.end,
                        text: `class={[${JSON.stringify(defaultClass)}, ${exprSource}]}`,
                    });
                }
            }
            continue;
        }
        if (explicitNames.has(key))
            continue;
        const formatted = formatPropValue(value);
        if (formatted !== null) {
            propStrings.push(`${key}=${formatted}`);
        }
    }
    if (propStrings.length > 0) {
        const tagNameEnd = node.start + 1 + node.name.length;
        edits.push({
            start: tagNameEnd,
            end: tagNameEnd,
            text: ` ${propStrings.join(" ")}`,
        });
    }
    return edits;
}
function buildExtensionImportLine(comp, alias) {
    switch (comp.importKind) {
        case "default":
            return `import ${alias} from '${comp.from}';`;
        case "namespace":
            return `import * as ${alias} from '${comp.from}';`;
        case "named":
            return `import { ${comp.name} as ${alias} } from '${comp.from}';`;
    }
}
/**
 * Transforms a `.svelte` file by:
 * 1. Injecting default props configured in `options.defaults` (compile-time AST edits).
 * 2. Auto-importing `B*` (`@winkintel/bootstrap-svelte`), `Be*` (per-component subpath imports),
 *    and local global components.
 */
export function transformSvelteCode(code, id, components, options) {
    const cleanId = path.normalize(id.split("?")[0]);
    const ast = parseTemplateAst(code);
    const edits = [];
    const neededBootstrap = new Map();
    const neededExtensions = new Map();
    const neededGlobals = new Map();
    const bPrefix = options.bootstrapPrefix;
    const bePrefix = options.extensionsPrefix;
    const registerName = (tagName) => {
        const root = tagName.split(".")[0];
        if (bePrefix !== false && root.startsWith(bePrefix) && root.length > bePrefix.length) {
            const compName = root.slice(bePrefix.length);
            const comp = components.extensions.get(compName);
            if (comp) {
                if (!isAlreadyDeclaredOrImported(code, root)) {
                    neededExtensions.set(comp.name, comp);
                }
                return;
            }
        }
        if (bPrefix !== false && root.startsWith(bPrefix) && root.length > bPrefix.length) {
            const compName = root.slice(bPrefix.length);
            const comp = components.bootstrap.get(compName);
            if (comp) {
                if (!isAlreadyDeclaredOrImported(code, root)) {
                    neededBootstrap.set(comp.name, comp);
                }
                return;
            }
        }
        const globalComp = components.globals.get(root);
        if (globalComp) {
            if (globalComp.filePath &&
                path.normalize(globalComp.filePath) === cleanId) {
                return;
            }
            if (!isAlreadyDeclaredOrImported(code, root)) {
                neededGlobals.set(globalComp.name, globalComp);
            }
        }
    };
    walkAst(ast.fragment, (node) => {
        if (node.type !== "Component" || !node.name)
            return;
        registerName(node.name);
        const defaults = options.defaults[node.name];
        if (defaults) {
            edits.push(...collectDefaultPropEdits(code, node, defaults));
        }
    });
    // Also scan non-comment expressions/scripts for `BFoo` / `BeFoo` (e.g. <svelte:component this={BButton} />)
    const codeWithoutComments = code
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi, (_, open, body, close) => `${open}${stripJsComments(body)}${close}`);
    if (bPrefix !== false) {
        const bRegex = new RegExp(`\\b${escapeRegExp(bPrefix)}([A-Z]\\w*)\\b`, "g");
        for (const match of codeWithoutComments.matchAll(bRegex)) {
            const comp = components.bootstrap.get(match[1]);
            if (comp && !isAlreadyDeclaredOrImported(code, match[0])) {
                neededBootstrap.set(comp.name, comp);
            }
        }
    }
    if (bePrefix !== false) {
        const beRegex = new RegExp(`\\b${escapeRegExp(bePrefix)}([A-Z]\\w*)\\b`, "g");
        for (const match of codeWithoutComments.matchAll(beRegex)) {
            const comp = components.extensions.get(match[1]);
            if (comp && !isAlreadyDeclaredOrImported(code, match[0])) {
                neededExtensions.set(comp.name, comp);
            }
        }
    }
    const importLines = [];
    if (neededBootstrap.size > 0 && bPrefix !== false) {
        const sorted = Array.from(neededBootstrap.values()).sort((a, b) => a.name.localeCompare(b.name));
        const specifiers = sorted
            .map((c) => `${c.name} as ${bPrefix}${c.name}`)
            .join(", ");
        importLines.push(`import { ${specifiers} } from '@winkintel/bootstrap-svelte';`);
    }
    if (neededExtensions.size > 0 && bePrefix !== false) {
        const sorted = Array.from(neededExtensions.values()).sort((a, b) => a.name.localeCompare(b.name));
        for (const comp of sorted) {
            const alias = `${bePrefix}${comp.name}`;
            importLines.push(buildExtensionImportLine(comp, alias));
        }
    }
    if (neededGlobals.size > 0) {
        const sorted = Array.from(neededGlobals.values()).sort((a, b) => a.name.localeCompare(b.name));
        for (const comp of sorted) {
            importLines.push(`import ${comp.name} from '${comp.from}';`);
        }
    }
    if (importLines.length > 0) {
        const injection = importLines.join("\n  ");
        if (ast.instance?.content) {
            edits.push({
                start: ast.instance.content.start,
                end: ast.instance.content.start,
                text: `\n  ${injection}\n`,
            });
        }
        else if (ast.module?.content) {
            edits.push({
                start: ast.module.content.start,
                end: ast.module.content.start,
                text: `\n  ${injection}\n`,
            });
        }
        else {
            edits.push({
                start: 0,
                end: 0,
                text: `<script>\n  ${injection}\n</script>\n\n`,
            });
        }
    }
    if (edits.length === 0)
        return null;
    // Apply edits back-to-front so earlier offsets remain valid
    edits.sort((a, b) => b.start - a.start || b.end - a.end);
    let transformed = code;
    for (const edit of edits) {
        transformed =
            transformed.slice(0, edit.start) +
                edit.text +
                transformed.slice(edit.end);
    }
    return { code: transformed, map: null };
}
