import fs from "node:fs";
import path from "node:path";
import type {
  AutoImportTypesOptions,
  ResolvedAutoImportOptions,
  ScannedComponents,
  TypeConfigList,
} from "./types.js";

const DEFAULT_THEME_COLORS = [
  "primary",
  "secondary",
  "success",
  "danger",
  "warning",
  "info",
  "light",
  "dark",
] as const;

const DEFAULT_GRID_BREAKPOINTS = ["xs", "sm", "md", "lg", "xl", "xxl"] as const;
const DEFAULT_SPACERS: readonly (number | string)[] = [0, 1, 2, 3, 4, 5];
const DEFAULT_GRID_COLUMNS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

interface ResolvedTypeList<T extends string | number> {
  added: T[];
  excluded: T[];
  finalValues: T[];
  hasChanges: boolean;
}

function unique<T>(items: readonly T[]): T[] {
  return Array.from(new Set(items));
}

function resolveTypeList<T extends string | number>(
  defaults: readonly T[],
  config?: TypeConfigList<T>,
): ResolvedTypeList<T> {
  if (!config) {
    return {
      added: [],
      excluded: [],
      finalValues: [...defaults],
      hasChanges: false,
    };
  }

  let base: readonly T[] = defaults;
  let extend: readonly T[] = [];
  let exclude: readonly T[] = [];

  if (Array.isArray(config)) {
    extend = config;
  } else if (config && typeof config === "object") {
    const listConfig = config as {
      extend?: readonly T[];
      replace?: readonly T[];
      exclude?: readonly T[];
    };
    if (listConfig.replace !== undefined) {
      base = listConfig.replace;
    }
    extend = listConfig.extend ?? [];
    exclude = listConfig.exclude ?? [];
  }

  const excludeSet = new Set<T>(exclude);
  const defaultSet = new Set<T>(defaults);

  const finalValues = unique([...base, ...extend]).filter(
    (item) => !excludeSet.has(item),
  );
  const finalSet = new Set<T>(finalValues);

  const added = finalValues.filter((item) => !defaultSet.has(item));
  const excluded = defaults.filter((item) => !finalSet.has(item));

  return {
    added,
    excluded,
    finalValues,
    hasChanges: added.length > 0 || excluded.length > 0,
  };
}

function resolveGridColumns(
  config?: number | TypeConfigList<number>,
): ResolvedTypeList<number> {
  if (typeof config === "number") {
    const count = Math.max(1, Math.floor(config));
    const replace = Array.from({ length: count }, (_, i) => i + 1);
    return resolveTypeList(DEFAULT_GRID_COLUMNS, { replace });
  }
  return resolveTypeList(DEFAULT_GRID_COLUMNS, config);
}

function formatLiteral(value: string | number): string {
  return typeof value === "number" ? String(value) : `'${value.replace(/'/g, "\\'")}'`;
}

function formatUnion(
  items: readonly string[],
  fallback = "never",
): string {
  return items.length === 0 ? fallback : items.join(" | ");
}

function formatLiteralUnion(
  values: readonly (string | number)[],
  fallback = "never",
): string {
  return formatUnion(values.map(formatLiteral), fallback);
}

interface ResolvedTypesSummary {
  allowArbitrary: boolean;
  colors: ResolvedTypeList<string>;
  breakpoints: ResolvedTypeList<string>;
  spacers: ResolvedTypeList<number | string>;
  gridColumns: ResolvedTypeList<number>;
  offsets: number[];
  hasAnyBootstrapChanges: boolean;
}

function resolveTypesSummary(
  types: AutoImportTypesOptions = {},
): ResolvedTypesSummary {
  const colors = resolveTypeList<string>(
    DEFAULT_THEME_COLORS,
    types.themeColors,
  );
  const breakpoints = resolveTypeList<string>(
    DEFAULT_GRID_BREAKPOINTS,
    types.gridBreakpoints,
  );
  const spacers = resolveTypeList<number | string>(
    DEFAULT_SPACERS,
    types.spacers,
  );
  const gridColumns = resolveGridColumns(types.gridColumns);

  const maxCol =
    gridColumns.finalValues.length > 0
      ? Math.max(...gridColumns.finalValues)
      : 12;
  const offsets = Array.from({ length: Math.max(1, maxCol) }, (_, i) => i);

  const allowArbitrary = Boolean(types.allowArbitrary);
  const hasAnyBootstrapChanges =
    allowArbitrary ||
    colors.hasChanges ||
    breakpoints.hasChanges ||
    spacers.hasChanges ||
    gridColumns.hasChanges;

  return {
    allowArbitrary,
    colors,
    breakpoints,
    spacers,
    gridColumns,
    offsets,
    hasAnyBootstrapChanges,
  };
}

function sortEntries<T extends { name: string }>(map: Map<string, T>): T[] {
  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
}

function pushBootstrapTypeHelpers(
  lines: string[],
  summary: ResolvedTypesSummary,
): void {
  const { allowArbitrary, colors, breakpoints, spacers, gridColumns, offsets } =
    summary;

  lines.push("import type { Component as __BseSvelteComponent } from 'svelte';", "");

  const hasColorTransform = allowArbitrary || colors.hasChanges;
  const hasBreakpointTransform = allowArbitrary || breakpoints.hasChanges;
  const hasColTransform =
    breakpoints.hasChanges || spacers.hasChanges || gridColumns.hasChanges;

  if (hasColorTransform) {
    const badgeAdded = [
      ...colors.added.flatMap((c) => [`'text-bg-${c}'`, `'bg-${c}-subtle'`]),
      ...(allowArbitrary
        ? ["`text-bg-${string}`", "`bg-${string}-subtle`", "(string & {})"]
        : []),
    ];
    const badgeRemoved = colors.excluded.flatMap((c) => [
      `'text-bg-${c}'`,
      `'bg-${c}-subtle'`,
    ]);

    const buttonAdded = [
      ...colors.added.flatMap((c) => [`'${c}'`, `'outline-${c}'`]),
      ...(allowArbitrary ? ["(string & {})"] : []),
    ];
    const buttonRemoved = colors.excluded.flatMap((c) => [
      `'${c}'`,
      `'outline-${c}'`,
    ]);

    const bareAdded = [
      ...colors.added.map(formatLiteral),
      ...(allowArbitrary ? ["(string & {})"] : []),
    ];
    const bareRemoved = colors.excluded.map(formatLiteral);

    const bgAdded = [
      ...colors.added.map((c) => `'bg-${c}'`),
      ...(allowArbitrary ? ["`bg-${string}`", "(string & {})"] : []),
    ];
    const bgRemoved = colors.excluded.map((c) => `'bg-${c}'`);

    const borderAdded = [
      ...colors.added.flatMap((c) => [`'border-${c}'`, `'border-${c}-subtle'`]),
      ...(allowArbitrary
        ? ["`border-${string}`", "`border-${string}-subtle`", "(string & {})"]
        : []),
    ];
    const borderRemoved = colors.excluded.flatMap((c) => [
      `'border-${c}'`,
      `'border-${c}-subtle'`,
    ]);

    const textAdded = [
      ...colors.added.map((c) => `'text-${c}'`),
      ...(allowArbitrary ? ["`text-${string}`", "(string & {})"] : []),
    ];
    const textRemoved = colors.excluded.map((c) => `'text-${c}'`);

    lines.push(
      `type __BseTransformColorVariant<T> = 'text-bg-primary' extends NonNullable<T>`,
      `  ? Exclude<T, ${formatUnion(badgeRemoved)}> | ${formatUnion(badgeAdded)}`,
      `  : 'outline-primary' extends NonNullable<T>`,
      `    ? Exclude<T, ${formatUnion(buttonRemoved)}> | ${formatUnion(buttonAdded)}`,
      `    : Exclude<T, ${formatUnion(bareRemoved)}> | ${formatUnion(bareAdded)};`,
      "",
      `type __BseTransformBgVariant<T> = Exclude<T, ${formatUnion(bgRemoved)}> | ${formatUnion(bgAdded)};`,
      `type __BseTransformBorderVariant<T> = Exclude<T, ${formatUnion(borderRemoved)}> | ${formatUnion(borderAdded)};`,
      `type __BseTransformTextVariant<T> = Exclude<T, ${formatUnion(textRemoved)}> | ${formatUnion(textAdded)};`,
      "",
    );
  }

  if (hasBreakpointTransform) {
    const bpAdded = [
      ...breakpoints.added.map(formatLiteral),
      ...(allowArbitrary ? ["(string & {})"] : []),
    ];
    const bpRemoved = breakpoints.excluded.map(formatLiteral);
    const bpDownAdded = [
      ...breakpoints.added.map((b) => `'${b}-down'`),
      ...(allowArbitrary ? ["`${string}-down`"] : []),
    ];
    const bpDownRemoved = breakpoints.excluded.map((b) => `'${b}-down'`);

    lines.push(
      `type __BseTransformBreakpoint<T> = 'md' extends NonNullable<T>`,
      `  ? Exclude<T, ${formatUnion(bpRemoved)}> | ${formatUnion(bpAdded)}`,
      `  : 'md-down' extends NonNullable<T>`,
      `    ? Exclude<T, ${formatUnion(bpDownRemoved)}> | ${formatUnion(bpDownAdded)}`,
      `    : T;`,
      "",
    );
  }

  if (hasColTransform) {
    const bpUnion = formatLiteralUnion(breakpoints.finalValues);
    const sizingUnion = formatLiteralUnion(gridColumns.finalValues);
    const offsetUnion = formatLiteralUnion(offsets);
    const orderUnion = formatLiteralUnion(spacers.finalValues);

    lines.push(
      `type __BseColBreakpoints = ${bpUnion};`,
      `type __BseColSizingValue = ${sizingUnion} | 'auto';`,
      `type __BseColOffsetValue = ${offsetUnion};`,
      `type __BseColOrderValue = ${orderUnion} | 'first' | 'last';`,
      "",
      "type __BseTransformColProp<K, T> =",
      "  K extends 'sizing' ? 'auto' extends NonNullable<T> ? __BseColSizingValue | Partial<Record<__BseColBreakpoints, __BseColSizingValue | '*'>> | undefined : T",
      "  : K extends 'offset' ? 11 extends NonNullable<T> ? __BseColOffsetValue | Partial<Record<__BseColBreakpoints, __BseColOffsetValue>> | undefined : T",
      "  : K extends 'order' ? 'first' extends NonNullable<T> ? __BseColOrderValue | Partial<Record<__BseColBreakpoints, __BseColOrderValue>> | undefined : T",
      "  : T;",
      "",
    );
  }

  // Transform a single prop field K: P[K] across enabled features
  const transformExprParts: string[] = ["P[K]"];
  if (hasColorTransform) {
    lines.push(
      "type __BseApplyColorProp<K, T> =",
      "  K extends 'colorVariant' ? __BseTransformColorVariant<T>",
      "  : K extends 'backgroundColorVariant' ? __BseTransformBgVariant<T>",
      "  : K extends 'borderColorVariant' ? __BseTransformBorderVariant<T>",
      "  : K extends 'textColorVariant' ? __BseTransformTextVariant<T>",
      "  : T;",
      "",
    );
    transformExprParts[0] = `__BseApplyColorProp<K, ${transformExprParts[0]}>`;
  }
  if (hasBreakpointTransform) {
    transformExprParts[0] = `__BseTransformBreakpoint<${transformExprParts[0]}>`;
  }
  if (hasColTransform) {
    transformExprParts[0] = `__BseTransformColProp<K, ${transformExprParts[0]}>`;
  }

  lines.push(
    "type __BseWidenProps<P> = P extends unknown",
    "  ? {",
    `      [K in keyof P]: ${transformExprParts[0]};`,
    "    }",
    "  : never;",
    "",
    "type WidenBootstrapTypes<T> = T extends (",
    "  this: void,",
    "  internals: Parameters<__BseSvelteComponent>[0],",
    "  props: infer P,",
    ") => infer R",
    "  ? {",
    "      (this: void, internals: Parameters<__BseSvelteComponent>[0], props: __BseWidenProps<P>): Omit<R, '$set'> & {",
    "        $set?(props: Partial<__BseWidenProps<P>>): void;",
    "      };",
    "    } & Omit<T, '$set'>",
    "  : T extends Record<string, unknown>",
    "    ? { readonly [K in keyof T]: WidenBootstrapTypes<T[K]> }",
    "    : T;",
    "",
  );
}

/**
 * Generates the contents of the ambient declaration file (e.g. `src/auto-imports.d.ts`)
 * with configurable Bootstrap type widening on `B.*`, synced `BseTypeOverrides` on `BE.*`,
 * and top-level declarations for local global components.
 */
export function generateDeclarationContent(
  components: ScannedComponents,
  options: ResolvedAutoImportOptions,
): string {
  const lines: string[] = [
    "// Auto-generated by @ngblaylock/bootstrap-extensions/vite — do not edit manually.",
    "",
  ];

  const summary = resolveTypesSummary(options.types);
  const hasBootstrap =
    Boolean(options.bootstrapPrefix) && components.bootstrap.size > 0;
  const hasExtensions = Boolean(options.extensionsPrefix);

  if (hasBootstrap && summary.hasAnyBootstrapChanges) {
    pushBootstrapTypeHelpers(lines, summary);
  }

  if (hasBootstrap || hasExtensions) {
    const baseVariantItems = [
      ...summary.colors.finalValues.map(formatLiteral),
      ...(summary.allowArbitrary ? ["(string & {})"] : []),
    ];
    const buttonVariantItems = [
      ...summary.colors.finalValues.flatMap((c) => [`'${c}'`, `'outline-${c}'`]),
      "'link'",
      ...(summary.allowArbitrary ? ["(string & {})"] : []),
    ];
    const maxBreakpointValues = summary.breakpoints.finalValues.filter(
      (bp) => bp !== "xs",
    );
    const maxBreakpointItems = [
      ...maxBreakpointValues.map(formatLiteral),
      ...(summary.allowArbitrary ? ["(string & {})"] : []),
    ];

    lines.push(
      "declare module '@ngblaylock/bootstrap-extensions/svelte/types' {",
      "  interface BseTypeOverrides {",
      `    baseVariant: ${formatUnion(baseVariantItems)};`,
      `    buttonVariant: ${formatUnion(buttonVariantItems)};`,
      `    maxBreakpoint: ${formatUnion(maxBreakpointItems)};`,
      "  }",
      "}",
      "",
    );
  }

  lines.push("declare global {");

  if (options.bootstrapPrefix) {
    lines.push("  // @winkintel/bootstrap-svelte");
    if (components.bootstrap.size > 0) {
      lines.push(`  const ${options.bootstrapPrefix}: {`);
      for (const comp of sortEntries(components.bootstrap)) {
        const typeExpr = summary.hasAnyBootstrapChanges
          ? `WidenBootstrapTypes<${comp.typeImport}>`
          : comp.typeImport;
        lines.push(`    readonly ${comp.name}: ${typeExpr};`);
      }
      lines.push("  };");
    } else {
      lines.push(`  const ${options.bootstrapPrefix}: Record<string, never>;`);
    }
    lines.push("");
  }

  if (options.extensionsPrefix) {
    lines.push("  // @ngblaylock/bootstrap-extensions/svelte");
    if (components.extensions.size > 0) {
      lines.push(`  const ${options.extensionsPrefix}: {`);
      for (const comp of sortEntries(components.extensions)) {
        lines.push(`    readonly ${comp.name}: ${comp.typeImport};`);
      }
      lines.push("  };");
    } else {
      lines.push(`  const ${options.extensionsPrefix}: Record<string, never>;`);
    }
    lines.push("");
  }

  if (components.globals.size > 0) {
    lines.push(`  // Local global components (${options.globalImportPrefix})`);
    for (const comp of sortEntries(components.globals)) {
      lines.push(`  const ${comp.name}: ${comp.typeImport};`);
    }
    lines.push("");
  }

  lines.push("}", "", "export {};", "");
  return lines.join("\n");
}

/**
 * Writes the ambient declaration file to disk if `options.dts` is enabled and content changed.
 */
export function writeDeclarationFile(
  projectRoot: string,
  components: ScannedComponents,
  options: ResolvedAutoImportOptions,
): void {
  if (options.dts === false) return;

  const dtsPath = path.resolve(projectRoot, options.dts);
  const content = generateDeclarationContent(components, options);

  if (fs.existsSync(dtsPath)) {
    const existing = fs.readFileSync(dtsPath, "utf-8");
    if (existing === content) return;
  }

  fs.mkdirSync(path.dirname(dtsPath), { recursive: true });
  fs.writeFileSync(dtsPath, content, "utf8");
}
