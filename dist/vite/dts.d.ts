import type { ResolvedAutoImportOptions, ScannedComponents } from "./types.js";
/**
 * Generates the contents of the ambient declaration file (e.g. `src/auto-imports.d.ts`)
 * with configurable Bootstrap type widening on `B.*`, synced `BseTypeOverrides` on `BE.*`,
 * and top-level declarations for local global components.
 */
export declare function generateDeclarationContent(components: ScannedComponents, options: ResolvedAutoImportOptions): string;
/**
 * Writes the ambient declaration file to disk if `options.dts` is enabled and content changed.
 */
export declare function writeDeclarationFile(projectRoot: string, components: ScannedComponents, options: ResolvedAutoImportOptions): void;
