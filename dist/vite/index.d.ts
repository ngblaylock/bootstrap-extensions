import type { Plugin } from "vite";
export interface AutoImportComponentsOptions {
    /** Global default props keyed by component name (e.g., `'B.Badge'`, `'BE.Button'`). */
    defaults?: Record<string, Record<string, unknown>>;
}
/**
 * Vite plugin for auto-importing Bootstrap Svelte (`B.*`) and Bootstrap Extensions (`BE.*`) components.
 */
export declare function autoImportComponents(_options?: AutoImportComponentsOptions): Plugin;
