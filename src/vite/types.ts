import type { Component } from "svelte";
import type { BseBaseScale } from "@ngblaylock/bootstrap-extensions/svelte/types";

export interface ComponentSource {
  name: string;
  from: string;
  typeImport: string;
  importKind: "named" | "default" | "namespace";
  filePath?: string;
}

export interface ScannedComponents {
  bootstrap: Map<string, ComponentSource>;
  extensions: Map<string, ComponentSource>;
  globals: Map<string, ComponentSource>;
}

type ColorVariantPropKeys =
  | "colorVariant"
  | "backgroundColorVariant"
  | "borderColorVariant"
  | "textColorVariant";

type ExtraBseColors =
  | BseBaseScale
  | `outline-${BseBaseScale}`
  | "contrast"
  | "outline-contrast"
  | (string & {});

type HasColorVariantKey<P> = P extends unknown
  ? Extract<keyof P, ColorVariantPropKeys> extends never
    ? never
    : true
  : never;

type WidenPropsDistributive<P> = P extends unknown
  ? [Extract<keyof P, ColorVariantPropKeys>] extends [never]
    ? P
    : {
        [K in keyof P]: K extends ColorVariantPropKeys
          ? P[K] | ExtraBseColors
          : P[K];
      }
  : never;

type ExtractSvelteProps<T> = T extends (
  internals: Parameters<Component>[0],
  props: infer P,
) => unknown
  ? [HasColorVariantKey<P>] extends [never]
    ? Partial<P>
    : Partial<WidenPropsDistributive<P>>
  : never;

type UnionToIntersection<U> = (
  U extends unknown ? (arg: U) => void : never
) extends (arg: infer I) => void
  ? I
  : never;

type NestedComponentDefaults<Prefix extends string, T> = [
  keyof T & string,
] extends [never]
  ? unknown
  : UnionToIntersection<
      {
        [K in keyof T & string]: [ExtractSvelteProps<T[K]>] extends [never]
          ? FlattenComponentDefaults<`${Prefix}${K}`, T[K], 1>
          : unknown;
      }[keyof T & string]
    >;

type FlattenComponentDefaults<Prefix extends string, T, Depth extends number = 0> = [
  keyof T & string,
] extends [never]
  ? unknown
  : {
      [K in keyof T & string as [ExtractSvelteProps<T[K]>] extends [never]
        ? never
        : Depth extends 0
          ? `${Prefix}${K}`
          : `${Prefix}.${K}`]?: ExtractSvelteProps<T[K]>;
    } & (Depth extends 0 ? NestedComponentDefaults<Prefix, T> : unknown);

type BootstrapModule = typeof import("@winkintel/bootstrap-svelte");
type ExtensionsModule = typeof import("@ngblaylock/bootstrap-extensions/svelte");

export type TypedComponentDefaults =
  FlattenComponentDefaults<"B", BootstrapModule> &
    FlattenComponentDefaults<"Be", ExtensionsModule>;

export type ComponentDefaults = TypedComponentDefaults &
  Record<string, Record<string, unknown> | undefined>;

export type TypeConfigList<T extends string | number = string> =
  | readonly T[]
  | {
      /** Extra values added to Bootstrap's defaults. */
      extend?: readonly T[];
      /** Replace Bootstrap's defaults completely (or combine with `exclude`). */
      replace?: readonly T[];
      /** Default values to remove (matching Sass `map.remove(...)`). */
      exclude?: readonly T[];
    };

export interface AutoImportTypesOptions {
  /**
   * Custom Bootstrap `$theme-colors` entries (extend, replace, or exclude defaults).
   */
  themeColors?: TypeConfigList<string>;

  /**
   * Custom Bootstrap `$grid-breakpoints` entries (extend, replace, or exclude defaults).
   */
  gridBreakpoints?: TypeConfigList<string>;

  /**
   * Custom Bootstrap `$spacers` keys (extend, replace, or exclude defaults).
   */
  spacers?: TypeConfigList<number | string>;

  /**
   * Custom Bootstrap `$grid-columns` count (e.g., `24`) or `{ extend, replace, exclude }`.
   */
  gridColumns?: number | TypeConfigList<number>;

  /**
   * Allow arbitrary strings/numbers (`(string & {})`) in widened props.
   * Set `false` (default) for strict checking that catches typos.
   * @default false
   */
  allowArbitrary?: boolean;
}

export interface AutoImportComponentsOptions {
  /**
   * Prefix for `@winkintel/bootstrap-svelte` components (e.g., `<BButton>`, `<BNavbar.Root>`).
   * Set to `false` to disable `B*` auto-importing.
   * @default "B"
   */
  bootstrapPrefix?: string | false;

  /**
   * Prefix for `@ngblaylock/bootstrap-extensions/svelte` components (e.g., `<BeButton>`).
   * Set to `false` to disable `Be*` auto-importing.
   * @default "Be"
   */
  extensionsPrefix?: string | false;

  /**
   * Directory (relative to Vite root) containing local auto-imported `.svelte` components.
   * Set to `false` to disable local global component scanning.
   * @default "src/lib/components/global"
   */
  globalDir?: string | false;

  /**
   * Import path prefix used when generating imports for local global components.
   * @default "#lib/components/global"
   */
  globalImportPrefix?: string;

  /**
   * Output path (relative to Vite root) for the generated TypeScript ambient declarations file.
   * Set to `false` to disable `.d.ts` generation.
   * @default "src/auto-imports.d.ts"
   */
  dts?: string | false;

  /**
   * App-wide compile-time default props injected into matching `<B*>` / `<Be*>` tags.
   */
  defaults?: ComponentDefaults;

  /**
   * Opt-in Bootstrap & BSE type configuration for `B*` and `Be*` in `src/auto-imports.d.ts`.
   */
  types?: AutoImportTypesOptions;
}

export interface ResolvedAutoImportOptions {
  bootstrapPrefix: string | false;
  extensionsPrefix: string | false;
  globalDir: string | false;
  globalImportPrefix: string;
  dts: string | false;
  defaults: Record<string, Record<string, unknown> | undefined>;
  types: AutoImportTypesOptions;
}
