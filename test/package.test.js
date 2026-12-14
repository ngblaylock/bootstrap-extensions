import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

test("package exports resolve expected ESM, CJS, SCSS, CSS, and metadata subpaths", async () => {
  const mainMod = await import("@ngblaylock/bootstrap-extensions");
  assert.ok(mainMod.themeSwitcher, "main export should expose themeSwitcher");
  assert.equal(typeof mainMod.themeSwitcher.initTheme, "function");
  assert.ok(mainMod.appNav, "main export should expose appNav");
  assert.equal(typeof mainMod.appNav.toggleAppNav, "function");

  const tsMod = await import("@ngblaylock/bootstrap-extensions/theme-switcher");
  for (const fn of ["initTheme", "getStoredTheme", "toggleTheme", "setTheme"]) {
    assert.equal(typeof tsMod[fn], "function", `theme-switcher missing ${fn}`);
  }

  const appNavMod = await import("@ngblaylock/bootstrap-extensions/app-nav");
  for (const fn of ["toggleAppNav", "initAppNav"]) {
    assert.equal(typeof appNavMod[fn], "function", `app-nav missing ${fn}`);
  }

  const subpaths = [
    "@ngblaylock/bootstrap-extensions",
    "@ngblaylock/bootstrap-extensions/app-nav",
    "@ngblaylock/bootstrap-extensions/theme-switcher",
    "@ngblaylock/bootstrap-extensions/svelte",
    "@ngblaylock/bootstrap-extensions/svelte/types",
    "@ngblaylock/bootstrap-extensions/svelte/AppNav.svelte",
    "@ngblaylock/bootstrap-extensions/svelte/Avatar.svelte",
    "@ngblaylock/bootstrap-extensions/svelte/Button.svelte",
    "@ngblaylock/bootstrap-extensions/svelte/Container.svelte",
    "@ngblaylock/bootstrap-extensions/svelte/DataTable",
    "@ngblaylock/bootstrap-extensions/svelte/Debug.svelte",
    "@ngblaylock/bootstrap-extensions/svelte/DevMqHelper.svelte",
    "@ngblaylock/bootstrap-extensions/svelte/DevNote.svelte",
    "@ngblaylock/bootstrap-extensions/svelte/DevToolbar.svelte",
    "@ngblaylock/bootstrap-extensions/svelte/RichTextInput",
    "@ngblaylock/bootstrap-extensions/svelte/SafeHtml.svelte",
    "@ngblaylock/bootstrap-extensions/svelte/SegmentedControl.svelte",
    "@ngblaylock/bootstrap-extensions/svelte/Select.svelte",
    "@ngblaylock/bootstrap-extensions/svelte/SideNav.svelte",
    "@ngblaylock/bootstrap-extensions/svelte/SortableCards",
    "@ngblaylock/bootstrap-extensions/svelte/ThemeSwitch.svelte",
    "@ngblaylock/bootstrap-extensions/svelte/Toaster",
    "@ngblaylock/bootstrap-extensions/vite",
    "@ngblaylock/bootstrap-extensions/scss",
    "@ngblaylock/bootstrap-extensions/scss/_app-nav",
    "@ngblaylock/bootstrap-extensions/scss/_avatar",
    "@ngblaylock/bootstrap-extensions/scss/_data-table",
    "@ngblaylock/bootstrap-extensions/scss/_icon-buttons",
    "@ngblaylock/bootstrap-extensions/scss/_rich-text-input",
    "@ngblaylock/bootstrap-extensions/scss/_segmented-control",
    "@ngblaylock/bootstrap-extensions/scss/_select",
    "@ngblaylock/bootstrap-extensions/scss/_side-nav",
    "@ngblaylock/bootstrap-extensions/scss/_sortable-cards",
    "@ngblaylock/bootstrap-extensions/src/scss/bootstrap-extensions.scss",
    "@ngblaylock/bootstrap-extensions/src/scss/_icon-buttons.scss",
    "@ngblaylock/bootstrap-extensions/css",
    "@ngblaylock/bootstrap-extensions/css/app-nav.min.css",
    "@ngblaylock/bootstrap-extensions/css/avatar.min.css",
    "@ngblaylock/bootstrap-extensions/css/data-table.min.css",
    "@ngblaylock/bootstrap-extensions/css/icon-buttons.min.css",
    "@ngblaylock/bootstrap-extensions/css/rich-text-input.min.css",
    "@ngblaylock/bootstrap-extensions/css/segmented-control.min.css",
    "@ngblaylock/bootstrap-extensions/css/select.min.css",
    "@ngblaylock/bootstrap-extensions/css/side-nav.min.css",
    "@ngblaylock/bootstrap-extensions/css/sortable-cards.min.css",
    "@ngblaylock/bootstrap-extensions/dist/css/bootstrap-extensions.min.css",
    "@ngblaylock/bootstrap-extensions/dist/js/bootstrap-extensions.min.js",
    "@ngblaylock/bootstrap-extensions/llms.txt",
    "@ngblaylock/bootstrap-extensions/package.json",
  ];

  for (const sp of subpaths) {
    assert.ok(require.resolve(sp), `failed to resolve ${sp}`);
  }

  const viteMod = await import("@ngblaylock/bootstrap-extensions/vite");
  assert.equal(
    typeof viteMod.autoImportComponents,
    "function",
    "vite export should expose autoImportComponents",
  );
  assert.equal(
    viteMod.autoImportComponents().name,
    "bse-auto-import-components",
  );

  for (const dtsPath of [
    "../dist/svelte/index.d.ts",
    "../dist/svelte/types.d.ts",
    "../dist/svelte/AppNav.svelte.d.ts",
    "../dist/svelte/Avatar.svelte.d.ts",
    "../dist/svelte/Button.svelte.d.ts",
    "../dist/svelte/Container.svelte.d.ts",
    "../dist/svelte/DataTable/index.d.ts",
    "../dist/svelte/DataTable/DataTable.svelte.d.ts",
    "../dist/svelte/Debug.svelte.d.ts",
    "../dist/svelte/DevMqHelper.svelte.d.ts",
    "../dist/svelte/DevNote.svelte.d.ts",
    "../dist/svelte/DevToolbar.svelte.d.ts",
    "../dist/svelte/RichTextInput/index.d.ts",
    "../dist/svelte/RichTextInput/RichTextInput.svelte.d.ts",
    "../dist/svelte/SafeHtml.svelte.d.ts",
    "../dist/svelte/SegmentedControl.svelte.d.ts",
    "../dist/svelte/Select.svelte.d.ts",
    "../dist/svelte/SideNav.svelte.d.ts",
    "../dist/svelte/SortableCards/index.d.ts",
    "../dist/svelte/SortableCards/SortableCards.svelte.d.ts",
    "../dist/svelte/ThemeSwitch.svelte.d.ts",
    "../dist/svelte/Toaster/index.d.ts",
    "../dist/svelte/Toaster/Toaster.svelte.d.ts",
    "../dist/svelte/Toaster/toast-store.svelte.d.ts",
    "../dist/vite/index.d.ts",
  ]) {
    assert.ok(
      fs.existsSync(new URL(dtsPath, import.meta.url)),
      `expected declaration file ${dtsPath}`,
    );
  }
});

test("compiled CSS files in dist/css are non-empty and have no leaked Sass syntax", () => {
  const cssDir = new URL("../dist/css/", import.meta.url);
  const cssFiles = fs.readdirSync(cssDir).filter((f) => f.endsWith(".css"));
  assert.ok(cssFiles.length > 0, "expected compiled CSS files in dist/css");

  for (const file of cssFiles) {
    const css = fs.readFileSync(new URL(file, cssDir), "utf8");
    assert.ok(css.trim().length > 0, `${file} should not be empty`);
    assert.doesNotMatch(css, /\$[a-zA-Z_-]+/, `${file} leaked a Sass variable`);
    assert.doesNotMatch(
      css,
      /\b(?:to-rgb|shade-color|tint-color|color-contrast)\(/,
      `${file} leaked an uncompiled Sass function`
    );
  }
});

test("theme-switcher is idempotent, handles system mode, and reacts to OS changes", async () => {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  };

  class Element {}
  class HTMLInputElement extends Element {
    constructor(attrValue = "") {
      super();
      this.checked = false;
      this.indeterminate = false;
      this._attrValue = attrValue;
    }
    closest(sel) {
      return sel === "[data-bse-theme-switch]" ? this : null;
    }
    getAttribute(name) {
      return name === "data-bse-theme-switch" ? this._attrValue : null;
    }
  }
  globalThis.Element = Element;
  globalThis.HTMLInputElement = HTMLInputElement;

  const switchEl = new HTMLInputElement("");
  const docListeners = [];
  const mqlListeners = [];
  let osDark = false;
  const attrs = new Map();

  globalThis.document = {
    readyState: "complete",
    documentElement: {
      setAttribute: (k, v) => attrs.set(k, v),
      getAttribute: (k) => attrs.get(k),
    },
    querySelectorAll: () => [switchEl],
    addEventListener: (type, fn) => docListeners.push({ type, fn }),
  };

  globalThis.window = {
    matchMedia: () => ({
      get matches() {
        return osDark;
      },
      addEventListener: (type, fn) => mqlListeners.push({ type, fn }),
    }),
  };

  const { themeSwitcher } = await import("@ngblaylock/bootstrap-extensions");

  // 1. Repeated initTheme() calls do not duplicate listeners
  themeSwitcher.initTheme();
  themeSwitcher.initTheme();
  assert.equal(
    docListeners.filter((l) => l.type === "click").length,
    1,
    "click listener count"
  );
  assert.equal(
    mqlListeners.filter((l) => l.type === "change").length,
    1,
    "matchMedia listener count"
  );

  // 2. toggleTheme(['light', 'dark', 'system']) cycles light -> dark -> null -> light
  themeSwitcher.toggleTheme(["light", "dark", "system"]);
  assert.equal(themeSwitcher.getStoredTheme(), "light");
  assert.equal(attrs.get("data-bs-theme"), "light");
  assert.equal(switchEl.checked, false);
  assert.equal(switchEl.indeterminate, false);

  themeSwitcher.toggleTheme(["light", "dark", "system"]);
  assert.equal(themeSwitcher.getStoredTheme(), "dark");
  assert.equal(attrs.get("data-bs-theme"), "dark");
  assert.equal(switchEl.checked, true);
  assert.equal(switchEl.indeterminate, false);

  themeSwitcher.toggleTheme(["light", "dark", "system"]);
  assert.equal(themeSwitcher.getStoredTheme(), null);
  assert.equal(attrs.get("data-bs-theme"), "light");
  assert.equal(switchEl.checked, true);
  assert.equal(switchEl.indeterminate, true);

  themeSwitcher.toggleTheme(["light", "dark", "system"]);
  assert.equal(themeSwitcher.getStoredTheme(), "light");

  // 3. setTheme('system') clears localStorage and uses OS preference
  osDark = true;
  themeSwitcher.setTheme("system");
  assert.equal(themeSwitcher.getStoredTheme(), null);
  assert.equal(attrs.get("data-bs-theme"), "dark");
  assert.equal(switchEl.indeterminate, true);

  // 4. matchMedia change updates data-bs-theme in system mode only
  const onSchemeChange = mqlListeners[0].fn;
  onSchemeChange({ matches: false });
  assert.equal(attrs.get("data-bs-theme"), "light");
  onSchemeChange({ matches: true });
  assert.equal(attrs.get("data-bs-theme"), "dark");

  themeSwitcher.setTheme("light");
  onSchemeChange({ matches: true });
  assert.equal(attrs.get("data-bs-theme"), "light");

  // 5. Clicking switch element toggles once per click
  const onClick = docListeners.find((l) => l.type === "click").fn;
  onClick({ target: switchEl });
  assert.equal(themeSwitcher.getStoredTheme(), "dark");
  onClick({ target: switchEl });
  assert.equal(themeSwitcher.getStoredTheme(), null);
});

test("app-nav toggles expanded state and syncs internal and external triggers", async () => {
  const docListeners = [];
  let expandedState = false;
  const makeTrigger = (targetSelector = null) => {
    const attrs = new Map();
    if (targetSelector) attrs.set("data-bse-target", targetSelector);
    return {
      attrs,
      getAttribute: (name) => attrs.get(name) ?? null,
      setAttribute: (name, val) => attrs.set(name, String(val)),
      closest: (sel) => (sel === '[data-bse-toggle="app-nav"]' ? undefined : null),
    };
  };

  const internalTrigger = makeTrigger();
  const externalTriggerA = makeTrigger("#main-app-nav");
  const externalTriggerB = makeTrigger("#main-app-nav");

  const container = {
    classList: {
      toggle: (_cls, force) => {
        expandedState = typeof force === "boolean" ? force : !expandedState;
        return expandedState;
      },
    },
    querySelectorAll: (sel) =>
      sel === '[data-bse-toggle="app-nav"]' ? [internalTrigger] : [],
  };

  for (const trig of [internalTrigger, externalTriggerA, externalTriggerB]) {
    trig.closest = (sel) => {
      if (sel === '[data-bse-toggle="app-nav"]') return trig;
      if (sel === ".app-nav-container" && trig === internalTrigger) return container;
      return null;
    };
  }

  class MockElement {}
  Object.setPrototypeOf(internalTrigger, MockElement.prototype);
  Object.setPrototypeOf(externalTriggerA, MockElement.prototype);
  Object.setPrototypeOf(externalTriggerB, MockElement.prototype);

  globalThis.Element = MockElement;
  globalThis.document = {
    addEventListener: (type, fn) => docListeners.push({ type, fn }),
    querySelector: (sel) => (sel === "#main-app-nav" ? container : null),
    querySelectorAll: (sel) =>
      sel === '[data-bse-toggle="app-nav"][data-bse-target]'
        ? [externalTriggerA, externalTriggerB]
        : [],
  };

  const appNav = await import(`../src/js/app-nav.js?t=${Date.now()}`);
  appNav.initAppNav();
  assert.equal(
    docListeners.filter((l) => l.type === "click").length,
    1,
    "initAppNav should register click listener once",
  );

  // Explicit force=true syncs internal and all external triggers
  assert.equal(appNav.toggleAppNav(container, true), true);
  assert.equal(internalTrigger.getAttribute("aria-expanded"), "true");
  assert.equal(externalTriggerA.getAttribute("aria-expanded"), "true");
  assert.equal(externalTriggerB.getAttribute("aria-expanded"), "true");

  // Delegated click on externalTriggerA collapses and syncs all triggers
  const onClick = docListeners.find((l) => l.type === "click").fn;
  onClick({ target: externalTriggerA });
  assert.equal(expandedState, false);
  assert.equal(internalTrigger.getAttribute("aria-expanded"), "false");
  assert.equal(externalTriggerA.getAttribute("aria-expanded"), "false");
  assert.equal(externalTriggerB.getAttribute("aria-expanded"), "false");
});

test("src/svelte avoids SvelteKit $app/env and $app/environment imports", () => {
  const svelteDir = new URL("../src/svelte/", import.meta.url);
  const files = fs.readdirSync(svelteDir, {
    recursive: true,
    withFileTypes: true,
  });

  for (const entry of files) {
    if (!entry.isFile()) continue;
    const filePath = `${entry.parentPath ?? svelteDir.pathname}/${entry.name}`;
    const content = fs.readFileSync(filePath, "utf8");
    assert.doesNotMatch(
      content,
      /\$app\/env(?:ironment)?/,
      `${entry.name} should use import.meta.env.DEV instead of $app/env or $app/environment`,
    );
  }
});

test("theme-switcher degrades gracefully when localStorage throws", async () => {
  const attrs = new Map();
  globalThis.localStorage = {
    getItem() {
      throw new Error("SecurityError");
    },
    setItem() {
      throw new Error("QuotaExceededError");
    },
    removeItem() {
      throw new Error("SecurityError");
    },
  };
  globalThis.window = {
    matchMedia: () => ({
      matches: true,
      addEventListener: () => {},
    }),
  };
  globalThis.document = {
    readyState: "complete",
    documentElement: {
      setAttribute: (name, val) => attrs.set(name, String(val)),
    },
    addEventListener: () => {},
    querySelectorAll: () => [],
  };

  const themeSwitcher = await import(`../src/js/theme-switcher.js?t=${Date.now()}`);
  assert.doesNotThrow(() => themeSwitcher.initTheme());
  assert.equal(themeSwitcher.getStoredTheme(), null);
  assert.equal(attrs.get("data-bs-theme"), "dark");

  assert.doesNotThrow(() => themeSwitcher.setTheme("light"));
  assert.equal(attrs.get("data-bs-theme"), "light");

  assert.doesNotThrow(() => themeSwitcher.setTheme("system"));
  assert.equal(attrs.get("data-bs-theme"), "dark");
});
