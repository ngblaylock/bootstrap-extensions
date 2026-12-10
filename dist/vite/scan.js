import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
export function toPascalCase(str) {
    return str.replace(/(?:^|[-_])([a-z0-9])/gi, (_, c) => c.toUpperCase());
}
export function resolveOptions(options = {}) {
    return {
        bootstrapPrefix: options.bootstrapPrefix === false
            ? false
            : (options.bootstrapPrefix ?? "B"),
        extensionsPrefix: options.extensionsPrefix === false
            ? false
            : (options.extensionsPrefix ?? "BE"),
        globalDir: options.globalDir === false
            ? false
            : (options.globalDir ?? "src/lib/components/global"),
        globalImportPrefix: (options.globalImportPrefix ?? "#lib/components/global").replace(/\/+$/, ""),
        dts: options.dts === false ? false : (options.dts ?? "src/auto-imports.d.ts"),
        defaults: options.defaults ?? {},
        types: options.types ?? {},
    };
}
function resolvePackageDist(projectRoot, pkgName, subpath) {
    const localPath = path.resolve(projectRoot, "node_modules", pkgName, subpath);
    if (fs.existsSync(localPath)) {
        return localPath;
    }
    try {
        const req = createRequire(path.join(projectRoot, "package.json"));
        const pkgJsonPath = req.resolve(`${pkgName}/package.json`);
        const resolved = path.join(path.dirname(pkgJsonPath), subpath);
        if (fs.existsSync(resolved)) {
            return resolved;
        }
    }
    catch {
        // Package not installed relative to projectRoot
    }
    if (pkgName === "@ngblaylock/bootstrap-extensions") {
        const selfDist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", subpath.replace(/^dist\/?/, ""));
        if (fs.existsSync(selfDist)) {
            return selfDist;
        }
    }
    return null;
}
/**
 * Extracts PascalCase runtime component/namespace export names from a `.d.ts` file,
 * ignoring `export type ...` statements and `*Props` names.
 */
function extractExportedComponentNames(dtsContent) {
    const names = new Set();
    // Strip type-only export statements before scanning
    const runtimeContent = dtsContent
        .replace(/export\s+type\s+\{[^}]*\}[^;]*;?/g, "")
        .replace(/export\s+type\s+\w+[^;]*;?/g, "");
    // 1. export * as Name from './...'
    for (const match of runtimeContent.matchAll(/export\s+\*\s+as\s+([A-Z]\w*)\b/g)) {
        const name = match[1];
        if (name && !name.endsWith("Props")) {
            names.add(name);
        }
    }
    // 2. export { default as Name } / export { Name1, Foo as Bar, type Skip }
    for (const match of runtimeContent.matchAll(/export\s*\{([^}]+)\}/g)) {
        const parts = match[1].split(",");
        for (const rawPart of parts) {
            const part = rawPart.trim();
            if (!part || part.startsWith("type "))
                continue;
            const itemMatch = part.match(/^(?:default\s+as\s+([A-Z]\w*)|([A-Z]\w*)(?:\s+as\s+([A-Z]\w*))?)$/);
            if (!itemMatch)
                continue;
            const name = itemMatch[3] || itemMatch[1] || itemMatch[2];
            if (name && !name.endsWith("Props")) {
                names.add(name);
            }
        }
    }
    return names;
}
/**
 * Scans `@winkintel/bootstrap-svelte/dist` for all exported components and compound namespaces.
 */
export function scanBootstrapComponents(projectRoot, overrideDistDir) {
    const bootstrapMap = new Map();
    const distDir = overrideDistDir ??
        resolvePackageDist(projectRoot, "@winkintel/bootstrap-svelte", "dist");
    if (!distDir || !fs.existsSync(distDir)) {
        return bootstrapMap;
    }
    const entries = fs.readdirSync(distDir, { withFileTypes: true });
    for (const entry of entries) {
        if (!entry.isDirectory() || entry.name === "common")
            continue;
        const indexPath = path.join(distDir, entry.name, "index.d.ts");
        if (!fs.existsSync(indexPath))
            continue;
        const content = fs.readFileSync(indexPath, "utf-8");
        for (const name of extractExportedComponentNames(content)) {
            bootstrapMap.set(name, {
                name,
                from: "@winkintel/bootstrap-svelte",
                typeImport: `typeof import('@winkintel/bootstrap-svelte').${name}`,
                importKind: "named",
            });
        }
    }
    return bootstrapMap;
}
/**
 * Scans `@ngblaylock/bootstrap-extensions/dist/svelte` for BSE components
 * so each `<BE.Component>` can be rewritten to a tree-shaken per-component subpath import.
 */
export function scanBseComponents(projectRoot, overrideDistDir) {
    const bseMap = new Map();
    const distDir = overrideDistDir ??
        resolvePackageDist(projectRoot, "@ngblaylock/bootstrap-extensions", "dist/svelte");
    if (!distDir || !fs.existsSync(distDir)) {
        return bseMap;
    }
    const entries = fs.readdirSync(distDir, { withFileTypes: true });
    for (const entry of entries) {
        if (entry.isDirectory()) {
            const indexPath = path.join(distDir, entry.name, "index.d.ts");
            if (!fs.existsSync(indexPath))
                continue;
            const subpath = `@ngblaylock/bootstrap-extensions/svelte/${entry.name}`;
            const content = fs.readFileSync(indexPath, "utf-8");
            const exported = extractExportedComponentNames(content);
            for (const name of exported) {
                bseMap.set(name, {
                    name,
                    from: subpath,
                    typeImport: `typeof import('${subpath}').${name}`,
                    importKind: "named",
                });
            }
            // Check for bare `export { default }` in a folder index.d.ts
            if (exported.size === 0 &&
                /export\s*\{\s*default\s*\}/.test(content)) {
                const name = toPascalCase(entry.name);
                bseMap.set(name, {
                    name,
                    from: subpath,
                    typeImport: `typeof import('${subpath}').default`,
                    importKind: "default",
                });
            }
        }
        else if (entry.isFile() && entry.name.endsWith(".svelte")) {
            const baseName = entry.name.slice(0, -".svelte".length);
            if (baseName === "index" || baseName === "types")
                continue;
            const name = toPascalCase(baseName);
            const subpath = `@ngblaylock/bootstrap-extensions/svelte/${entry.name}`;
            bseMap.set(name, {
                name,
                from: subpath,
                typeImport: `typeof import('${subpath}').default`,
                importKind: "default",
            });
        }
    }
    return bseMap;
}
/**
 * Recursively scans local global components (default `src/lib/components/global`) for `.svelte` files.
 * Relative path segments are converted to PascalCase: e.g. `admin/card-item.svelte` -> `AdminCardItem`.
 */
export function scanGlobalComponents(projectRoot, globalDir = "src/lib/components/global", globalImportPrefix = "#lib/components/global") {
    const globalMap = new Map();
    if (globalDir === false)
        return globalMap;
    const resolvedDir = path.resolve(projectRoot, globalDir);
    if (!fs.existsSync(resolvedDir)) {
        return globalMap;
    }
    const normalizedPrefix = globalImportPrefix.replace(/\/+$/, "");
    function walk(dir, baseRel = []) {
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        for (const entry of entries) {
            if (entry.isDirectory()) {
                walk(path.join(dir, entry.name), [...baseRel, entry.name]);
            }
            else if (entry.isFile() && entry.name.endsWith(".svelte")) {
                const baseName = entry.name.slice(0, -".svelte".length);
                const segments = [...baseRel, baseName];
                const pascalName = segments.map((s) => toPascalCase(s)).join("");
                const relPosixPath = [...baseRel, entry.name].join("/");
                const importPath = `${normalizedPrefix}/${relPosixPath}`;
                globalMap.set(pascalName, {
                    name: pascalName,
                    from: importPath,
                    typeImport: `typeof import('${importPath}').default`,
                    importKind: "default",
                    filePath: path.normalize(path.join(dir, entry.name)),
                });
            }
        }
    }
    walk(resolvedDir);
    return globalMap;
}
export function scanAllComponents(projectRoot, options) {
    return {
        bootstrap: options.bootstrapPrefix
            ? scanBootstrapComponents(projectRoot)
            : new Map(),
        extensions: options.extensionsPrefix
            ? scanBseComponents(projectRoot)
            : new Map(),
        globals: scanGlobalComponents(projectRoot, options.globalDir, options.globalImportPrefix),
    };
}
