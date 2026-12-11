import type { AutoImportComponentsOptions, ComponentSource, ResolvedAutoImportOptions, ScannedComponents } from "./types.js";
export declare function toPascalCase(str: string): string;
export declare function resolveOptions(options?: AutoImportComponentsOptions): ResolvedAutoImportOptions;
/**
 * Scans `@winkintel/bootstrap-svelte/dist` for all exported components and compound namespaces.
 */
export declare function scanBootstrapComponents(projectRoot: string, overrideDistDir?: string): Map<string, ComponentSource>;
/**
 * Scans `@ngblaylock/bootstrap-extensions/dist/svelte` for BSE components
 * so each `<BE.Component>` can be rewritten to a tree-shaken per-component subpath import.
 */
export declare function scanBseComponents(projectRoot: string, overrideDistDir?: string): Map<string, ComponentSource>;
/**
 * Recursively scans local global components (default `src/lib/components/global`) for `.svelte` files.
 * Relative path segments are converted to PascalCase: e.g. `admin/card-item.svelte` -> `AdminCardItem`.
 */
export declare function scanGlobalComponents(projectRoot: string, globalDir?: string | false, globalImportPrefix?: string): Map<string, ComponentSource>;
export declare function scanAllComponents(projectRoot: string, options: ResolvedAutoImportOptions): ScannedComponents;
