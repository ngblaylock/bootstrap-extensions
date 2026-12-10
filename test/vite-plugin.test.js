import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import ts from "typescript";
import {
  autoImportComponents,
  generateDeclarationContent,
  resolveOptions,
  scanBootstrapComponents,
  scanBseComponents,
  scanGlobalComponents,
  transformSvelteCode,
} from "@ngblaylock/bootstrap-extensions/vite";

const repoRoot = path.resolve(import.meta.dirname, "..");

function createMockComponents() {
  const bootstrap = scanBootstrapComponents(repoRoot);
  const extensions = new Map([
    [
      "Button",
      {
        name: "Button",
        from: "@ngblaylock/bootstrap-extensions/svelte/Button",
        typeImport:
          "typeof import('@ngblaylock/bootstrap-extensions/svelte/Button').Button",
        importKind: "named",
      },
    ],
    [
      "RichTextInput",
      {
        name: "RichTextInput",
        from: "@ngblaylock/bootstrap-extensions/svelte/RichTextInput.svelte",
        typeImport:
          "typeof import('@ngblaylock/bootstrap-extensions/svelte/RichTextInput.svelte').default",
        importKind: "default",
      },
    ],
  ]);
  const globals = new Map([
    [
      "AdminCard",
      {
        name: "AdminCard",
        from: "$lib/components/global/admin/card.svelte",
        typeImport:
          "typeof import('$lib/components/global/admin/card.svelte').default",
        importKind: "default",
        filePath: path.normalize(
          "/project/src/lib/components/global/admin/card.svelte",
        ),
      },
    ],
  ]);
  return { bootstrap, extensions, globals };
}

test("scans @winkintel/bootstrap-svelte, mock dist/svelte subpaths, and nested globals", () => {
  const bootstrap = scanBootstrapComponents(repoRoot);
  assert.ok(bootstrap.has("Button"), "expected Button in winkintel");
  assert.ok(bootstrap.has("Card"), "expected Card namespace in winkintel");
  assert.ok(
    bootstrap.has("ListGroup"),
    "expected ListGroup namespace in winkintel",
  );
  assert.ok(!bootstrap.has("ButtonRootProps"), "should skip *Props exports");
  assert.equal(
    bootstrap.get("Button")?.from,
    "@winkintel/bootstrap-svelte",
  );

  const realExtensions = scanBseComponents(repoRoot);
  assert.equal(
    realExtensions.get("Button")?.from,
    "@ngblaylock/bootstrap-extensions/svelte/Button.svelte",
  );
  assert.equal(
    realExtensions.get("Container")?.from,
    "@ngblaylock/bootstrap-extensions/svelte/Container.svelte",
  );
  assert.equal(
    realExtensions.get("ThemeSwitch")?.from,
    "@ngblaylock/bootstrap-extensions/svelte/ThemeSwitch.svelte",
  );
  assert.equal(
    realExtensions.get("DevToolbar")?.from,
    "@ngblaylock/bootstrap-extensions/svelte/DevToolbar.svelte",
  );
  assert.equal(
    realExtensions.get("DevNote")?.from,
    "@ngblaylock/bootstrap-extensions/svelte/DevNote.svelte",
  );
  assert.equal(
    realExtensions.get("DevMqHelper")?.from,
    "@ngblaylock/bootstrap-extensions/svelte/DevMqHelper.svelte",
  );
  assert.equal(
    realExtensions.get("Debug")?.from,
    "@ngblaylock/bootstrap-extensions/svelte/Debug.svelte",
  );
  assert.equal(
    realExtensions.get("Toaster")?.from,
    "@ngblaylock/bootstrap-extensions/svelte/Toaster",
  );
  assert.equal(realExtensions.get("Toaster")?.importKind, "named");

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bse-scan-test-"));
  try {
    // Mock dist/svelte with folder component, namespace export, and flat .svelte component
    const distSvelte = path.join(tmpDir, "dist/svelte");
    fs.mkdirSync(path.join(distSvelte, "Button"), { recursive: true });
    fs.writeFileSync(
      path.join(distSvelte, "Button/index.d.ts"),
      `export { default as Button } from './Button.svelte';\nexport type { BseButtonProps } from './Button.svelte';\n`,
    );
    fs.mkdirSync(path.join(distSvelte, "Toaster"), { recursive: true });
    fs.writeFileSync(
      path.join(distSvelte, "Toaster/index.d.ts"),
      `export * as Toaster from './composition.js';\n`,
    );
    fs.writeFileSync(
      path.join(distSvelte, "RichTextInput.svelte"),
      `<script></script>\n<div>editor</div>\n`,
    );
    fs.writeFileSync(
      path.join(distSvelte, "RichTextInput.svelte.d.ts"),
      `declare const RichTextInput: unknown;\nexport default RichTextInput;\n`,
    );

    const extensions = scanBseComponents(tmpDir, distSvelte);
    assert.equal(
      extensions.get("Button")?.from,
      "@ngblaylock/bootstrap-extensions/svelte/Button",
    );
    assert.equal(extensions.get("Button")?.importKind, "named");
    assert.equal(
      extensions.get("Toaster")?.from,
      "@ngblaylock/bootstrap-extensions/svelte/Toaster",
    );
    assert.equal(extensions.get("Toaster")?.importKind, "named");
    assert.equal(
      extensions.get("RichTextInput")?.from,
      "@ngblaylock/bootstrap-extensions/svelte/RichTextInput.svelte",
    );
    assert.equal(extensions.get("RichTextInput")?.importKind, "default");

    // Mock local global components
    const globalDir = path.join(tmpDir, "src/lib/components/global");
    fs.mkdirSync(path.join(globalDir, "admin/user-profile"), {
      recursive: true,
    });
    fs.writeFileSync(
      path.join(globalDir, "admin/user-profile/card-item.svelte"),
      "<div />",
    );
    const globals = scanGlobalComponents(tmpDir);
    assert.ok(
      globals.has("AdminUserProfileCardItem"),
      "expected nested kebab-case path converted to PascalCase",
    );
    assert.equal(
      globals.get("AdminUserProfileCardItem")?.from,
      "#lib/components/global/admin/user-profile/card-item.svelte",
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("transforms B.*, BE.* subpath imports, local globals, script blocks, and SCSS styles", () => {
  const components = createMockComponents();
  const options = resolveOptions();

  // 1. B.* standalone + nested compound tags, BE.* subpath rewriting, local global, SCSS + TS
  const source = `<script lang="ts">
  let label: string = 'Save';
</script>

<!-- <B.Alert>ignored inside comment</B.Alert> -->
<B.Card.Root>
  <B.Card.Body>
    <B.Button colorVariant="base-4">{label}</B.Button>
    <B.ListGroup.Item>One</B.ListGroup.Item>
    <BE.Button loading>Submit</BE.Button>
    <BE.RichTextInput />
    <AdminCard />
  </B.Card.Body>
</B.Card.Root>

<style lang="scss">
  $btn-bg: red;
  .wrap { @include foo; color: $btn-bg; }
</style>`;

  const res = transformSvelteCode(
    source,
    "/project/src/routes/+page.svelte",
    components,
    options,
  );
  assert.ok(res, "expected transform output");
  assert.match(
    res.code,
    /import \{ Button as __bse_B_Button, Card as __bse_B_Card, ListGroup as __bse_B_ListGroup \} from '@winkintel\/bootstrap-svelte';/,
  );
  assert.match(
    res.code,
    /const B = \{ Button: __bse_B_Button, Card: __bse_B_Card, ListGroup: __bse_B_ListGroup \};/,
  );
  // BE.* uses per-component subpaths, NOT the barrel
  assert.match(
    res.code,
    /import \{ Button as __bse_BE_Button \} from '@ngblaylock\/bootstrap-extensions\/svelte\/Button';/,
  );
  assert.match(
    res.code,
    /import __bse_BE_RichTextInput from '@ngblaylock\/bootstrap-extensions\/svelte\/RichTextInput\.svelte';/,
  );
  assert.doesNotMatch(
    res.code,
    /from '@ngblaylock\/bootstrap-extensions\/svelte';/,
  );
  assert.match(
    res.code,
    /const BE = \{ Button: __bse_BE_Button, RichTextInput: __bse_BE_RichTextInput \};/,
  );
  assert.match(
    res.code,
    /import AdminCard from '\$lib\/components\/global\/admin\/card\.svelte';/,
  );
  assert.doesNotMatch(res.code, /__bse_B_Alert/);

  // 2. Self-import skipping for local global component
  const selfRes = transformSvelteCode(
    "<AdminCard />",
    "/project/src/lib/components/global/admin/card.svelte",
    components,
    options,
  );
  assert.equal(selfRes, null, "should skip self-import");

  // 3. Existing manual imports / declarations are not overridden
  const manualSource = `<script lang="ts">
  import { Button, RichTextInput } from '@ngblaylock/bootstrap-extensions/svelte';
  const B = { Button };
  import AdminCard from './custom.svelte';
</script>
<B.Button />
<Button />
<RichTextInput />
<AdminCard />`;
  const manualRes = transformSvelteCode(
    manualSource,
    "/project/src/routes/manual.svelte",
    components,
    options,
  );
  assert.equal(
    manualRes,
    null,
    "should leave manual unprefixed imports and declared prefixes untouched",
  );

  // 4. <script module> and no <script> tag handling
  const moduleRes = transformSvelteCode(
    `<script module>export const x = 1;</script>\n<B.Badge>New</B.Badge>`,
    "/project/src/routes/mod.svelte",
    components,
    options,
  );
  assert.ok(moduleRes?.code.includes("<script module>\n  import { Badge"));

  const noScriptRes = transformSvelteCode(
    `<B.Badge>Plain</B.Badge>`,
    "/project/src/routes/plain.svelte",
    components,
    options,
  );
  assert.ok(noScriptRes?.code.startsWith("<script>\n  import { Badge"));
});

test("injects compile-time defaults before spread with explicit overrides and class merging", () => {
  const components = createMockComponents();
  const options = resolveOptions({
    defaults: {
      "B.Badge": { isPill: true },
      "B.Button": { size: "sm", class: "fw-semibold", value: "fallback" },
      "B.Card.Root": { class: "shadow-sm" },
      "BE.Button": { colorVariant: "secondary" },
    },
  });

  const source = `<script lang="ts">
  let rest = { disabled: false };
  let cls = "custom-btn";
  let val = $state("bound");
</script>

<B.Badge>Default</B.Badge>
<B.Badge isPill={false}>Override</B.Badge>
<B.Button {...rest}>Spread</B.Button>
<B.Button class="ms-2" bind:value={val}>Static Class</B.Button>
<B.Button class="ms-2 {cls}">Interpolated Class</B.Button>
<B.Button class={cls}>Expr Class</B.Button>
<B.Card.Root>
  <B.Card.Body>No card-root leak</B.Card.Body>
</B.Card.Root>
<BE.Button loading>BSE Default</BE.Button>`;

  const res = transformSvelteCode(
    source,
    "/project/src/routes/defaults.svelte",
    components,
    options,
  );
  assert.ok(res);

  // Scalar/boolean defaults and explicit override preservation
  assert.match(res.code, /<B\.Badge isPill=\{true\}>Default<\/B\.Badge>/);
  assert.match(res.code, /<B\.Badge isPill=\{false\}>Override<\/B\.Badge>/);

  // Defaults placed BEFORE {...rest}
  assert.match(
    res.code,
    /<B\.Button size="sm" class="fw-semibold" value="fallback" \{\.\.\.rest\}>/,
  );

  // bind:value prevents default value injection, and static class merges cleanly
  assert.match(
    res.code,
    /<B\.Button size="sm" class="fw-semibold ms-2" bind:value=\{val\}>/,
  );

  // Interpolated class merges cleanly
  assert.match(
    res.code,
    /<B\.Button size="sm" value="fallback" class="fw-semibold ms-2 \{cls\}">/,
  );

  // Expression class merges via array class syntax
  assert.match(
    res.code,
    /<B\.Button size="sm" value="fallback" class=\{\["fw-semibold", cls\]\}>/,
  );

  // Compound component specificity: B.Card.Root gets shadow-sm, B.Card.Body does not
  assert.match(res.code, /<B\.Card\.Root class="shadow-sm">/);
  assert.match(res.code, /<B\.Card\.Body>No card-root leak<\/B\.Card\.Body>/);

  // BE.* default injected alongside BE.* auto-import
  assert.match(
    res.code,
    /<BE\.Button colorVariant="secondary" loading>BSE Default<\/BE\.Button>/,
  );
});

function runDtsTypeCheck(dtsContent, validCode, invalidCode) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bse-dts-check-"));
  try {
    const tmpNodeModules = path.join(tmpDir, "node_modules");
    fs.mkdirSync(path.join(tmpNodeModules, "@ngblaylock"), { recursive: true });
    for (const entry of fs.readdirSync(path.join(repoRoot, "node_modules"))) {
      fs.symlinkSync(
        path.join(repoRoot, "node_modules", entry),
        path.join(tmpNodeModules, entry),
      );
    }
    fs.symlinkSync(
      repoRoot,
      path.join(tmpNodeModules, "@ngblaylock/bootstrap-extensions"),
    );

    const dtsFile = path.join(tmpDir, "auto-imports.d.ts");
    const validCheckFile = path.join(tmpDir, "valid.ts");
    const invalidCheckFile = path.join(tmpDir, "invalid.ts");

    fs.writeFileSync(dtsFile, dtsContent, "utf8");
    fs.writeFileSync(validCheckFile, validCode, "utf8");
    fs.writeFileSync(invalidCheckFile, invalidCode, "utf8");

    const compilerOptions = {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      strict: true,
      skipLibCheck: true,
      noEmit: true,
    };

    const validProgram = ts.createProgram(
      [dtsFile, validCheckFile],
      compilerOptions,
    );
    const validDiags = ts.getPreEmitDiagnostics(
      validProgram,
      validProgram.getSourceFile(validCheckFile),
    );
    const invalidProgram = ts.createProgram(
      [dtsFile, invalidCheckFile],
      compilerOptions,
    );
    const invalidDiags = ts.getPreEmitDiagnostics(
      invalidProgram,
      invalidProgram.getSourceFile(invalidCheckFile),
    );

    return {
      validErrors: validDiags.map((d) =>
        ts.flattenDiagnosticMessageText(d.messageText, "\n"),
      ),
      invalidErrors: invalidDiags.map((d) =>
        ts.flattenDiagnosticMessageText(d.messageText, "\n"),
      ),
    };
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

test("generated auto-imports.d.ts widens B.* color variants and validates via TypeScript compiler", () => {
  const components = {
    ...createMockComponents(),
    extensions: scanBseComponents(repoRoot),
  };
  const options = resolveOptions({
    types: {
      themeColors: {
        extend: [
          "base-1",
          "base-2",
          "base-3",
          "base-4",
          "base-i1",
          "base-i2",
          "base-i3",
          "base-i4",
          "contrast",
        ],
      },
      allowArbitrary: true,
    },
  });
  const dtsContent = generateDeclarationContent(components, options);

  assert.match(dtsContent, /type WidenBootstrapTypes<T>/);
  assert.match(dtsContent, /readonly Button: WidenBootstrapTypes</);
  assert.match(dtsContent, /readonly Card: WidenBootstrapTypes</);
  assert.match(dtsContent, /const BE: \{/);
  assert.match(dtsContent, /readonly Container: typeof import\('@ngblaylock\/bootstrap-extensions\/svelte\/Container\.svelte'\)\.default;/);
  assert.match(dtsContent, /const AdminCard:/);

  const { validErrors, invalidErrors } = runDtsTypeCheck(
    dtsContent,
    `import type { ComponentInternals, ComponentProps } from 'svelte';
import { autoImportComponents } from '@ngblaylock/bootstrap-extensions/vite';
import { toaster$ } from '@ngblaylock/bootstrap-extensions/svelte/Toaster';

declare const internals: ComponentInternals;

// Valid widened colorVariant / backgroundColorVariant / borderColorVariant across standalone, union, and compound components
B.Button(internals, { colorVariant: 'base-4' });
B.Button(internals, { colorVariant: 'outline-base-i1', href: '/about' });
B.Button(internals, { colorVariant: 'contrast', type: 'submit', value: 'Go' });
B.Button(internals, { colorVariant: 'my-custom-brand' });
B.Badge(internals, { colorVariant: 'text-bg-base-2', isPill: true });
B.ListGroup.Item(internals, { colorVariant: 'base-i2' });
B.Table.Root(internals, { colorVariant: 'base-3', borderColorVariant: 'border-brand' });
B.Table.Row(internals, { colorVariant: 'my-row-theme' });
B.Dropdown.Toggle(internals, { colorVariant: 'outline-base-3' });
B.ProgressBar(internals, { backgroundColorVariant: 'bg-brand', valueNow: 50 });

// Non-color components remain typed cleanly
type CardRootProps = ComponentProps<typeof B.Card.Root>;
const cardProps: CardRootProps = { class: 'shadow-sm' };
void cardProps;

// Real BE.Button and BE.Container types
BE.Button(internals, { colorVariant: 'base-4', icon: 'mdi:check' });
BE.Button(internals, { iconLeft: 'mdi:content-save', loading: true });
BE.Button(internals, { iconRight: 'mdi:arrow-right', loading: 'grow', href: '/about' });
BE.Button(internals, { type: 'submit', value: 'Go', colorVariant: 'outline-base-i1' });
BE.Container(internals, { maxBreakpoint: 'md', isFluid: true, breakpoint: 'lg', elementType: 'main' });

// Real core BSE components (ThemeSwitch, DevToolbar, DevNote, DevMqHelper)
BE.ThemeSwitch(internals, { order: ['dark', 'light'], colorScheme: 'light' });
BE.ThemeSwitch(internals, { colorScheme: 'auto' });
BE.DevNote(internals, { title: 'TODO', icon: 'mdi:tools', isShown: false });
BE.DevMqHelper(internals, { isShown: true });
BE.DevToolbar(internals, {
  title: 'Dev',
  isCollapsible: true,
  hasMqHelper: true,
  links: [{ label: 'Repo', href: 'https://github.com', icon: 'mdi:github' }],
});

// Shared app utilities (Debug & Toaster / toaster$)
BE.Debug(internals, {
  data: { hello: 'world' },
  title: 'Payload',
  maxHeight: '240px',
  shikiTheme: 'github-light',
  darkShikiTheme: 'material-theme',
  isShown: true,
});
BE.Toaster(internals, { placement: 'top-end', isFixed: true });
const id = toaster$.add({ message: 'Saved', colorVariant: 'success', title: 'Done', delay: 3000, isDismissible: true });
toaster$.add('Simple message');
toaster$.danger('Failed', { doAutohide: false });
toaster$.add({ message: 'Custom variant', colorVariant: 'base-4' });
toaster$.dismiss(id);
toaster$.clear();
void toaster$.toasts;

// Typed defaults config accepts widened B.* and BE.* props across compound components
autoImportComponents({
  defaults: {
    'B.Badge': { isPill: true, colorVariant: 'text-bg-base-3' },
    'B.Button': { size: 'sm', colorVariant: 'contrast' },
    'B.Card.Root': { class: 'shadow-sm' },
    'B.ListGroup.Item': { colorVariant: 'base-i2', isActive: true },
    'BE.Button': { colorVariant: 'secondary', loading: 'grow' },
    'BE.Container': { maxBreakpoint: 'lg' },
    'BE.ThemeSwitch': { colorScheme: 'light', order: ['light', 'dark'] },
    'BE.DevToolbar': { isCollapsible: false, hasMqHelper: false },
    'BE.Debug': { maxHeight: '400px', shikiTheme: 'github-light', darkShikiTheme: 'material-theme', isShown: false },
    'BE.Toaster': { placement: 'bottom-start' },
  },
});
`,
    `import type { ComponentInternals } from 'svelte';
declare const internals: ComponentInternals;
// Invalid size/loading/elementType literals should STILL fail TS check
B.Button(internals, { size: 'invalid-size' });
BE.Button(internals, { loading: 'invalid' as unknown as 'invalid' });
BE.Container(internals, { elementType: 'table' });
`,
  );

  assert.deepEqual(
    validErrors,
    [],
    "expected zero TypeScript errors on widened B.* calls and typed defaults",
  );
  assert.equal(
    invalidErrors.length,
    3,
    "expected 3 TypeScript errors for invalid B.Button/BE.Button/BE.Container props",
  );
});

test("default strict types mode keeps stock Bootstrap types and rejects opt-in BSE colors", () => {
  const components = {
    ...createMockComponents(),
    extensions: scanBseComponents(repoRoot),
  };
  const dtsContent = generateDeclarationContent(components, resolveOptions());
  assert.doesNotMatch(dtsContent, /WidenBootstrapTypes/);

  const { validErrors, invalidErrors } = runDtsTypeCheck(
    dtsContent,
    `import type { ComponentInternals } from 'svelte';
declare const internals: ComponentInternals;
B.Button(internals, { colorVariant: 'primary' });
B.Badge(internals, { colorVariant: 'text-bg-success' });
BE.Button(internals, { colorVariant: 'outline-secondary' });
B.Col(internals, { sizing: 12, offset: 2 });
`,
    `import type { ComponentInternals } from 'svelte';
declare const internals: ComponentInternals;
B.Button(internals, { colorVariant: 'base-4' });
B.Button(internals, { colorVariant: 'contrast' });
BE.Button(internals, { colorVariant: 'base-4' });
B.Button(internals, { colorVariant: 'typo-color' });
`,
  );

  assert.deepEqual(validErrors, []);
  assert.equal(invalidErrors.length, 4);
});

test("types.themeColors replace removes default Bootstrap variants and allows custom palette", () => {
  const components = {
    ...createMockComponents(),
    extensions: scanBseComponents(repoRoot),
  };
  const dtsContent = generateDeclarationContent(
    components,
    resolveOptions({
      types: {
        themeColors: { replace: ["red", "yellow", "green", "blue"] },
      },
    }),
  );

  const { validErrors, invalidErrors } = runDtsTypeCheck(
    dtsContent,
    `import type { ComponentInternals } from 'svelte';
import { toaster$ } from '@ngblaylock/bootstrap-extensions/svelte/Toaster';
declare const internals: ComponentInternals;
B.Button(internals, { colorVariant: 'yellow' });
B.Button(internals, { colorVariant: 'outline-red' });
B.Badge(internals, { colorVariant: 'text-bg-green' });
B.Table.Root(internals, { borderColorVariant: 'border-blue' });
BE.Button(internals, { colorVariant: 'blue' });
toaster$.add({ message: 'ok', colorVariant: 'green' });
`,
    `import type { ComponentInternals } from 'svelte';
declare const internals: ComponentInternals;
B.Button(internals, { colorVariant: 'primary' });
B.Badge(internals, { colorVariant: 'text-bg-primary' });
BE.Button(internals, { colorVariant: 'primary' });
B.Button(internals, { colorVariant: 'base-4' });
`,
  );

  assert.deepEqual(validErrors, []);
  assert.equal(invalidErrors.length, 4);
});

test("types.gridBreakpoints, spacers, and gridColumns customize Container, Table, and Col", () => {
  const components = {
    ...createMockComponents(),
    extensions: scanBseComponents(repoRoot),
  };
  const dtsContent = generateDeclarationContent(
    components,
    resolveOptions({
      types: {
        gridBreakpoints: { extend: ["3xl"], exclude: ["xs"] },
        spacers: { extend: [6, "auto"] },
        gridColumns: 24,
      },
    }),
  );

  const { validErrors, invalidErrors } = runDtsTypeCheck(
    dtsContent,
    `import type { ComponentInternals } from 'svelte';
declare const internals: ComponentInternals;
B.Container(internals, { breakpoint: '3xl' });
BE.Container(internals, { maxBreakpoint: '3xl' });
B.ListGroup.Root(internals, { horizontalOnBreakpoint: '3xl' });
B.Col(internals, { sizing: 24, offset: 23, order: 6 });
B.Col(internals, { sizing: { md: 18, '3xl': '*' }, order: { '3xl': 'auto' } });
`,
    `import type { ComponentInternals } from 'svelte';
declare const internals: ComponentInternals;
B.Col(internals, { sizing: 25 });
B.Col(internals, { offset: 24 });
B.Container(internals, { breakpoint: 'xs' });
`,
  );

  assert.deepEqual(validErrors, []);
  assert.equal(invalidErrors.length, 3);
});

test("autoImportComponents Vite plugin lifecycle writes auto-imports.d.ts and transforms .svelte", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bse-plugin-"));
  try {
    fs.symlinkSync(
      path.join(repoRoot, "node_modules"),
      path.join(tmpDir, "node_modules"),
    );

    const plugin = autoImportComponents({
      defaults: { "B.Badge": { isPill: true } },
    });

    assert.equal(plugin.name, "bse-auto-import-components");
    assert.equal(plugin.enforce, "pre");

    if (typeof plugin.configResolved === "function") {
      plugin.configResolved({ root: tmpDir });
    }

    const dtsPath = path.join(tmpDir, "src/auto-imports.d.ts");
    assert.ok(fs.existsSync(dtsPath), "expected src/auto-imports.d.ts written");

    if (typeof plugin.transform === "function") {
      const transformed = plugin.transform(
        `<B.Badge colorVariant="base-3">Hi</B.Badge>`,
        path.join(tmpDir, "src/App.svelte"),
      );
      assert.ok(transformed && typeof transformed === "object");
      assert.match(transformed.code, /<B\.Badge isPill=\{true\} colorVariant="base-3">/);
      assert.match(transformed.code, /Badge as __bse_B_Badge/);

      // Skips virtual style modules and ?raw imports
      assert.equal(
        plugin.transform(
          `<B.Badge />`,
          path.join(tmpDir, "src/App.svelte?svelte&type=style&lang.css"),
        ),
        undefined,
      );
      assert.equal(
        plugin.transform(`<B.Badge />`, path.join(tmpDir, "src/App.svelte?raw")),
        undefined,
      );

      // Skips non-.svelte files and node_modules
      assert.equal(
        plugin.transform(`<B.Badge />`, path.join(tmpDir, "src/app.ts")),
        undefined,
      );
      assert.equal(
        plugin.transform(
          `<B.Badge />`,
          path.join(tmpDir, "node_modules/pkg/Badge.svelte"),
        ),
        undefined,
      );
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
