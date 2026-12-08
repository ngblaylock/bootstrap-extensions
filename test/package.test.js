import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

test("package exports resolve expected ESM, CJS, SCSS, CSS, and metadata subpaths", async () => {
  const mainMod = await import("@ngblaylock/bootstrap-extensions");
  assert.ok(mainMod.themeSwitcher, "main export should expose themeSwitcher");
  assert.equal(typeof mainMod.themeSwitcher.initTheme, "function");

  const tsMod = await import("@ngblaylock/bootstrap-extensions/theme-switcher");
  for (const fn of ["initTheme", "getStoredTheme", "toggleTheme", "setTheme"]) {
    assert.equal(typeof tsMod[fn], "function", `theme-switcher missing ${fn}`);
  }

  const subpaths = [
    "@ngblaylock/bootstrap-extensions",
    "@ngblaylock/bootstrap-extensions/theme-switcher",
    "@ngblaylock/bootstrap-extensions/scss",
    "@ngblaylock/bootstrap-extensions/scss/_icon-buttons",
    "@ngblaylock/bootstrap-extensions/src/scss/bootstrap-extensions.scss",
    "@ngblaylock/bootstrap-extensions/src/scss/_icon-buttons.scss",
    "@ngblaylock/bootstrap-extensions/css",
    "@ngblaylock/bootstrap-extensions/css/icon-buttons.min.css",
    "@ngblaylock/bootstrap-extensions/dist/css/bootstrap-extensions.min.css",
    "@ngblaylock/bootstrap-extensions/dist/js/bootstrap-extensions.min.js",
    "@ngblaylock/bootstrap-extensions/llms.txt",
    "@ngblaylock/bootstrap-extensions/package.json",
  ];

  for (const sp of subpaths) {
    assert.ok(require.resolve(sp), `failed to resolve ${sp}`);
  }
});

test("compiled CSS files have valid interpolated variables and icon sizing", () => {
  const devToolsCss = fs.readFileSync(
    new URL("../dist/css/dev-tools.css", import.meta.url),
    "utf8"
  );
  assert.doesNotMatch(devToolsCss, /\$dev/);
  assert.doesNotMatch(devToolsCss, /to-rgb\(/);
  assert.match(devToolsCss, /--bse-dev:\s*#/);
  assert.equal(
    (devToolsCss.match(/content:\s*"xs";/g) ?? []).length,
    1,
    "dev-mq-helper xs rule should appear once"
  );

  const iconButtonsCss = fs.readFileSync(
    new URL("../dist/css/icon-buttons.css", import.meta.url),
    "utf8"
  );
  assert.match(
    iconButtonsCss,
    /\.btn\.btn-inner-icon svg\s*\{[^}]*width:\s*1\.5em;[^}]*height:\s*1\.5em;/s
  );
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
