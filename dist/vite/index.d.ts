import type { Plugin } from "vite";
import type { AutoImportComponentsOptions } from "./types.js";
export type { AutoImportComponentsOptions, ComponentDefaults, ComponentSource, ResolvedAutoImportOptions, ScannedComponents, TypedComponentDefaults, } from "./types.js";
export { generateDeclarationContent, writeDeclarationFile } from "./dts.js";
export { resolveOptions, scanAllComponents, scanBootstrapComponents, scanBseComponents, scanGlobalComponents, toPascalCase, } from "./scan.js";
export { isAlreadyDeclaredOrImported, transformSvelteCode } from "./transform.js";
/**
 * Vite plugin for auto-importing `@winkintel/bootstrap-svelte` (`B*`, e.g. `<BButton>`),
 * `@ngblaylock/bootstrap-extensions/svelte` (`Be*` via per-component subpaths, e.g. `<BeButton>`),
 * and local global Svelte components, with widened color variant types and
 * compile-time default prop injection.
 */
export declare function autoImportComponents(options?: AutoImportComponentsOptions): Plugin;
