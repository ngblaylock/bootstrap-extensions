/**
 * Vite plugin for auto-importing Bootstrap Svelte (`B.*`) and Bootstrap Extensions (`BE.*`) components.
 */
export function autoImportComponents(_options = {}) {
    return {
        name: "bse-auto-import-components",
    };
}
