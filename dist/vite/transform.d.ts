import type { ResolvedAutoImportOptions, ScannedComponents } from "./types.js";
/**
 * Checks whether an identifier is already imported or declared in any `<script>` block.
 */
export declare function isAlreadyDeclaredOrImported(code: string, name: string): boolean;
/**
 * Transforms a `.svelte` file by:
 * 1. Injecting default props configured in `options.defaults` (compile-time AST edits).
 * 2. Auto-importing `B.*` (`@winkintel/bootstrap-svelte`), `BE.*` (per-component subpath imports),
 *    and local global components.
 */
export declare function transformSvelteCode(code: string, id: string, components: ScannedComponents, options: ResolvedAutoImportOptions): {
    code: string;
    map: null;
} | null;
