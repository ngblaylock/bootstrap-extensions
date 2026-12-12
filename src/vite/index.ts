import path from "node:path";
import type { Plugin } from "vite";
import { writeDeclarationFile } from "./dts.js";
import { resolveOptions, scanAllComponents } from "./scan.js";
import { transformSvelteCode } from "./transform.js";
import type {
  AutoImportComponentsOptions,
  ResolvedAutoImportOptions,
  ScannedComponents,
} from "./types.js";

export type {
  AutoImportComponentsOptions,
  ComponentDefaults,
  ComponentSource,
  ResolvedAutoImportOptions,
  ScannedComponents,
  TypedComponentDefaults,
} from "./types.js";

export { generateDeclarationContent, writeDeclarationFile } from "./dts.js";
export {
  resolveOptions,
  scanAllComponents,
  scanBootstrapComponents,
  scanBseComponents,
  scanGlobalComponents,
  toPascalCase,
} from "./scan.js";
export { isAlreadyDeclaredOrImported, transformSvelteCode } from "./transform.js";

/**
 * Vite plugin for auto-importing `@winkintel/bootstrap-svelte` (`B*`, e.g. `<BButton>`),
 * `@ngblaylock/bootstrap-extensions/svelte` (`Be*` via per-component subpaths, e.g. `<BeButton>`),
 * and local global Svelte components, with widened color variant types and
 * compile-time default prop injection.
 */
export function autoImportComponents(
  options: AutoImportComponentsOptions = {},
): Plugin {
  const resolved: ResolvedAutoImportOptions = resolveOptions(options);
  let projectRoot = process.cwd();
  let components: ScannedComponents = {
    bootstrap: new Map(),
    extensions: new Map(),
    globals: new Map(),
  };

  return {
    name: "bse-auto-import-components",
    enforce: "pre",

    configResolved(config) {
      projectRoot = config.root;
      components = scanAllComponents(projectRoot, resolved);
      writeDeclarationFile(projectRoot, components, resolved);
    },

    configureServer(server) {
      if (resolved.globalDir === false) return;
      const globalDirPath = path.normalize(
        path.resolve(projectRoot, resolved.globalDir),
      );

      const refreshOnGlobalChange = (file: string) => {
        const normalized = path.normalize(file);
        if (
          (normalized.startsWith(globalDirPath + path.sep) ||
            normalized === globalDirPath) &&
          normalized.endsWith(".svelte")
        ) {
          components = scanAllComponents(projectRoot, resolved);
          writeDeclarationFile(projectRoot, components, resolved);
        }
      };

      server.watcher.on("add", refreshOnGlobalChange);
      server.watcher.on("unlink", refreshOnGlobalChange);
    },

    transform(code, id) {
      const [cleanId, rawQuery] = id.split("?");
      if (!cleanId.endsWith(".svelte") || cleanId.includes("node_modules")) {
        return;
      }
      // Skip virtual modules (style blocks, ?raw, ?url, ?inline, ?worker) — not Svelte templates
      if (
        rawQuery &&
        /(?:^|&)(?:raw|url|inline|worker|sharedworker|svelte)(?:=|&|$)/.test(
          rawQuery,
        )
      ) {
        return;
      }

      return transformSvelteCode(code, cleanId, components, resolved);
    },
  };
}
