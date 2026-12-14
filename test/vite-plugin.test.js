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

test("transforms B*, Be* subpath imports, local globals, script blocks, and SCSS styles", () => {
  const components = createMockComponents();
  const options = resolveOptions();

  // 1. B* standalone + nested compound tags, Be* subpath rewriting, local global, SCSS + TS
  const source = `<script lang="ts">
  let label: string = 'Save';
</script>

<!-- <BAlert>ignored inside comment</BAlert> -->
<BCard.Root>
  <BCard.Body>
    <BButton colorVariant="base-4">{label}</BButton>
    <BListGroup.Item>One</BListGroup.Item>
    <BeButton loading>Submit</BeButton>
    <BeRichTextInput />
    <AdminCard />
  </BCard.Body>
</BCard.Root>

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
    /import \{ Button as BButton, Card as BCard, ListGroup as BListGroup \} from '@winkintel\/bootstrap-svelte';/,
  );
  // Be* uses per-component subpaths, NOT the barrel
  assert.match(
    res.code,
    /import \{ Button as BeButton \} from '@ngblaylock\/bootstrap-extensions\/svelte\/Button';/,
  );
  assert.match(
    res.code,
    /import BeRichTextInput from '@ngblaylock\/bootstrap-extensions\/svelte\/RichTextInput\.svelte';/,
  );
  assert.doesNotMatch(
    res.code,
    /from '@ngblaylock\/bootstrap-extensions\/svelte';/,
  );
  assert.match(
    res.code,
    /import AdminCard from '\$lib\/components\/global\/admin\/card\.svelte';/,
  );
  assert.doesNotMatch(res.code, /Alert as BAlert/);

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
  const BButton = Button;
  import AdminCard from './custom.svelte';
</script>
<BButton />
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
    `<script module>export const x = 1;</script>\n<BBadge>New</BBadge>`,
    "/project/src/routes/mod.svelte",
    components,
    options,
  );
  assert.ok(moduleRes?.code.includes("<script module>\n  import { Badge as BBadge }"));

  const noScriptRes = transformSvelteCode(
    `<BBadge>Plain</BBadge>`,
    "/project/src/routes/plain.svelte",
    components,
    options,
  );
  assert.ok(noScriptRes?.code.startsWith("<script>\n  import { Badge as BBadge }"));

  // 5. Commented-out imports/identifiers in <script> are ignored
  const jsCommentSource = `<script lang="ts">
  // import { BButton } from '@winkintel/bootstrap-svelte';
  /* <BeButton /> BAlert */
  const note = "literal";
</script>
<BButton>Active</BButton>`;
  const jsCommentRes = transformSvelteCode(
    jsCommentSource,
    "/project/src/routes/comments.svelte",
    components,
    options,
  );
  assert.ok(jsCommentRes, "should still auto-import <BButton> when import is commented out");
  assert.match(jsCommentRes.code, /import \{ Button as BButton \} from '@winkintel\/bootstrap-svelte';/);
  assert.doesNotMatch(jsCommentRes.code, /Alert as BAlert/);
  assert.doesNotMatch(jsCommentRes.code, /Button as BeButton/);
});

test("injects compile-time defaults before spread with explicit overrides and class merging", () => {
  const components = createMockComponents();
  const options = resolveOptions({
    defaults: {
      BBadge: { isPill: true },
      BButton: { size: "sm", class: "fw-semibold", value: "fallback" },
      "BCard.Root": { class: "shadow-sm" },
      BeButton: { colorVariant: "secondary" },
    },
  });

  const source = `<script lang="ts">
  let rest = { disabled: false };
  let cls = "custom-btn";
  let val = $state("bound");
</script>

<BBadge>Default</BBadge>
<BBadge isPill={false}>Override</BBadge>
<BButton {...rest}>Spread</BButton>
<BButton class="ms-2" bind:value={val}>Static Class</BButton>
<BButton class="ms-2 {cls}">Interpolated Class</BButton>
<BButton class={cls}>Expr Class</BButton>
<BCard.Root>
  <BCard.Body>No card-root leak</BCard.Body>
</BCard.Root>
<BeButton loading>BSE Default</BeButton>`;

  const res = transformSvelteCode(
    source,
    "/project/src/routes/defaults.svelte",
    components,
    options,
  );
  assert.ok(res);

  // Scalar/boolean defaults and explicit override preservation
  assert.match(res.code, /<BBadge isPill=\{true\}>Default<\/BBadge>/);
  assert.match(res.code, /<BBadge isPill=\{false\}>Override<\/BBadge>/);

  // Defaults placed BEFORE {...rest}
  assert.match(
    res.code,
    /<BButton size="sm" class="fw-semibold" value="fallback" \{\.\.\.rest\}>/,
  );

  // bind:value prevents default value injection, and static class merges cleanly
  assert.match(
    res.code,
    /<BButton size="sm" class="fw-semibold ms-2" bind:value=\{val\}>/,
  );

  // Interpolated class merges cleanly
  assert.match(
    res.code,
    /<BButton size="sm" value="fallback" class="fw-semibold ms-2 \{cls\}">/,
  );

  // Expression class merges via array class syntax
  assert.match(
    res.code,
    /<BButton size="sm" value="fallback" class=\{\["fw-semibold", cls\]\}>/,
  );

  // Compound component specificity: BCard.Root gets shadow-sm, BCard.Body does not
  assert.match(res.code, /<BCard\.Root class="shadow-sm">/);
  assert.match(res.code, /<BCard\.Body>No card-root leak<\/BCard\.Body>/);

  // Be* default injected alongside Be* auto-import
  assert.match(
    res.code,
    /<BeButton colorVariant="secondary" loading>BSE Default<\/BeButton>/,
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

test("generated auto-imports.d.ts widens B* color variants and validates via TypeScript compiler", () => {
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
  assert.match(dtsContent, /const BButton: WidenBootstrapTypes</);
  assert.match(dtsContent, /const BCard: WidenBootstrapTypes</);
  assert.match(dtsContent, /const BeContainer: typeof import\('@ngblaylock\/bootstrap-extensions\/svelte\/Container\.svelte'\)\.default;/);
  assert.match(dtsContent, /const AdminCard:/);

  const { validErrors, invalidErrors } = runDtsTypeCheck(
    dtsContent,
    `import type { ComponentInternals, ComponentProps } from 'svelte';
import { autoImportComponents } from '@ngblaylock/bootstrap-extensions/vite';
import { toaster$ } from '@ngblaylock/bootstrap-extensions/svelte/Toaster';

declare const internals: ComponentInternals;

// Valid widened colorVariant / backgroundColorVariant / borderColorVariant across standalone, union, and compound components
BButton(internals, { colorVariant: 'base-4' });
BButton(internals, { colorVariant: 'outline-base-i1', href: '/about' });
BButton(internals, { colorVariant: 'contrast', type: 'submit', value: 'Go' });
BButton(internals, { colorVariant: 'my-custom-brand' });
BBadge(internals, { colorVariant: 'text-bg-base-2', isPill: true });
BListGroup.Item(internals, { colorVariant: 'base-i2' });
BTable.Root(internals, { colorVariant: 'base-3', borderColorVariant: 'border-brand' });
BTable.Row(internals, { colorVariant: 'my-row-theme' });
BDropdown.Toggle(internals, { colorVariant: 'outline-base-3' });
BProgressBar(internals, { backgroundColorVariant: 'bg-brand', valueNow: 50 });

// Non-color components remain typed cleanly
type CardRootProps = ComponentProps<typeof BCard.Root>;
const cardProps: CardRootProps = { class: 'shadow-sm' };
void cardProps;

// Real BeButton and BeContainer types
BeButton(internals, { colorVariant: 'base-4', icon: 'mdi:check' });
BeButton(internals, { iconLeft: 'mdi:content-save', loading: true });
BeButton(internals, { iconRight: 'mdi:arrow-right', loading: 'grow', href: '/about' });
BeButton(internals, { type: 'submit', value: 'Go', colorVariant: 'outline-base-i1' });
BeContainer(internals, { maxBreakpoint: 'md', isFluid: true, breakpoint: 'lg', elementType: 'main' });

// Real core BSE components (ThemeSwitch, DevToolbar, DevNote, DevMqHelper)
BeThemeSwitch(internals, { order: ['dark', 'light'], colorScheme: 'light' });
BeThemeSwitch(internals, { colorScheme: 'auto' });
BeDevNote(internals, { title: 'TODO', icon: 'mdi:tools', isShown: false });
BeDevMqHelper(internals, { isShown: true });
BeDevToolbar(internals, {
  title: 'Dev',
  isCollapsible: true,
  hasMqHelper: true,
  links: [{ label: 'Repo', href: 'https://github.com', icon: 'mdi:github' }],
});

// Shared app utilities (Debug & Toaster / toaster$)
BeDebug(internals, {
  data: { hello: 'world' },
  title: 'Payload',
  maxHeight: '240px',
  shikiTheme: 'github-light',
  darkShikiTheme: 'material-theme',
  isShown: true,
});
BeToaster(internals, { placement: 'top-end', isFixed: true });
const id = toaster$.add({ message: 'Saved', colorVariant: 'success', title: 'Done', delay: 3000, isDismissible: true });
toaster$.add('Simple message');
toaster$.danger('Failed', { doAutohide: false });
toaster$.add({ message: 'Custom variant', colorVariant: 'base-4' });
toaster$.dismiss(id);
toaster$.clear();
void toaster$.toasts;

// Typed defaults config accepts widened B* and Be* props across compound components
autoImportComponents({
  defaults: {
    BBadge: { isPill: true, colorVariant: 'text-bg-base-3' },
    BButton: { size: 'sm', colorVariant: 'contrast' },
    'BCard.Root': { class: 'shadow-sm' },
    'BListGroup.Item': { colorVariant: 'base-i2', isActive: true },
    BeButton: { colorVariant: 'secondary', loading: 'grow' },
    BeContainer: { maxBreakpoint: 'lg' },
    BeThemeSwitch: { colorScheme: 'light', order: ['light', 'dark'] },
    BeDevToolbar: { isCollapsible: false, hasMqHelper: false },
    BeDebug: { maxHeight: '400px', shikiTheme: 'github-light', darkShikiTheme: 'material-theme', isShown: false },
    BeToaster: { placement: 'bottom-start' },
  },
});
`,
    `import type { ComponentInternals } from 'svelte';
declare const internals: ComponentInternals;
// Invalid size/loading/elementType literals should STILL fail TS check
BButton(internals, { size: 'invalid-size' });
BeButton(internals, { loading: 'invalid' as unknown as 'invalid' });
BeContainer(internals, { elementType: 'table' });
`,
  );

  assert.deepEqual(
    validErrors,
    [],
    "expected zero TypeScript errors on widened B* calls and typed defaults",
  );
  assert.equal(
    invalidErrors.length,
    3,
    "expected 3 TypeScript errors for invalid BButton/BeButton/BeContainer props",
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
BButton(internals, { colorVariant: 'primary' });
BBadge(internals, { colorVariant: 'text-bg-success' });
BeButton(internals, { colorVariant: 'outline-secondary' });
BCol(internals, { sizing: 12, offset: 2 });
`,
    `import type { ComponentInternals } from 'svelte';
declare const internals: ComponentInternals;
BButton(internals, { colorVariant: 'base-4' });
BButton(internals, { colorVariant: 'contrast' });
BeButton(internals, { colorVariant: 'base-4' });
BButton(internals, { colorVariant: 'typo-color' });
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
BButton(internals, { colorVariant: 'yellow' });
BButton(internals, { colorVariant: 'outline-red' });
BBadge(internals, { colorVariant: 'text-bg-green' });
BTable.Root(internals, { borderColorVariant: 'border-blue' });
BeButton(internals, { colorVariant: 'blue' });
toaster$.add({ message: 'ok', colorVariant: 'green' });
`,
    `import type { ComponentInternals } from 'svelte';
declare const internals: ComponentInternals;
BButton(internals, { colorVariant: 'primary' });
BBadge(internals, { colorVariant: 'text-bg-primary' });
BeButton(internals, { colorVariant: 'primary' });
BButton(internals, { colorVariant: 'base-4' });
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
BContainer(internals, { breakpoint: '3xl' });
BeContainer(internals, { maxBreakpoint: '3xl' });
BListGroup.Root(internals, { horizontalOnBreakpoint: '3xl' });
BCol(internals, { sizing: 24, offset: 23, order: 6 });
BCol(internals, { sizing: { md: 18, '3xl': '*' }, order: { '3xl': 'auto' } });
`,
    `import type { ComponentInternals } from 'svelte';
declare const internals: ComponentInternals;
BCol(internals, { sizing: 25 });
BCol(internals, { offset: 24 });
BContainer(internals, { breakpoint: 'xs' });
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
      defaults: { BBadge: { isPill: true } },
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
        `<BBadge colorVariant="base-3">Hi</BBadge>`,
        path.join(tmpDir, "src/App.svelte"),
      );
      assert.ok(transformed && typeof transformed === "object");
      assert.match(transformed.code, /<BBadge isPill=\{true\} colorVariant="base-3">/);
      assert.match(transformed.code, /Badge as BBadge/);

      // Skips virtual style modules and ?raw imports
      assert.equal(
        plugin.transform(
          `<BBadge />`,
          path.join(tmpDir, "src/App.svelte?svelte&type=style&lang.css"),
        ),
        undefined,
      );
      assert.equal(
        plugin.transform(`<BBadge />`, path.join(tmpDir, "src/App.svelte?raw")),
        undefined,
      );

      // Skips non-.svelte files and node_modules
      assert.equal(
        plugin.transform(`<BBadge />`, path.join(tmpDir, "src/app.ts")),
        undefined,
      );
      assert.equal(
        plugin.transform(
          `<BBadge />`,
          path.join(tmpDir, "node_modules/pkg/Badge.svelte"),
        ),
        undefined,
      );
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
