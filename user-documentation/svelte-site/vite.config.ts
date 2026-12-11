import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import adapterStatic from "@sveltejs/adapter-static";
import { defineConfig } from "vite";
import { autoImportComponents } from "@ngblaylock/bootstrap-extensions/vite";
import fs from "node:fs";

const rootPkg = JSON.parse(
  fs.readFileSync(new URL("../../package.json", import.meta.url), "utf-8"),
);

export default defineConfig(({ mode }) => ({
  plugins: [
    autoImportComponents({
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
      },
    }),
    sveltekit({
      preprocess: [vitePreprocess()],
      prerender: {
        // Links to the sibling vanilla docs (/bootstrap-extensions/) live outside this app's base path.
        handleHttpError: ({ path, message }) => {
          if (
            path.startsWith("/bootstrap-extensions/") &&
            !path.startsWith("/bootstrap-extensions/svelte")
          ) {
            return;
          }
          throw new Error(message);
        },
      },
      paths: {
        base: mode === "development" ? "" : "/bootstrap-extensions/svelte",
      },
      adapter: adapterStatic({
        pages: "../11ty-site/.11ty/svelte",
        assets: "../11ty-site/.11ty/svelte",
        fallback: undefined,
        precompress: false,
        strict: true,
      }),
    }),
  ],
  define: {
    __BSE_VERSION__: JSON.stringify(rootPkg.version),
  },
  css: {
    preprocessorOptions: {
      scss: {
        quietDeps: true,
        silenceDeprecations: [
          "import",
          "color-functions",
          "global-builtin",
          "if-function",
        ],
      },
    },
  },
}));
