# Development

TLDR; Just run `npm run dev` and it does everything.

---

## NPM Module

### Sass

Source Sass files are written directly in the `src/scss` directory. The only files that you should be writing are the `.scss` files. To generate the CSS run `npm run scss:build` or you can run `npm run scss:watch` to watch for changes.

### JavaScript & Types

This project is built in JavaScript, not TypeScript. Do this in the `src/js` directory. The `bootstrap-extensions.js` file should have all the extensions imported into it, so nothing should be directly written within that file. To bundle the JS files with Rollup run `npm run js:build` or `npm run js:watch`.

TypeScript is not fully ignored. When you run `npm run build` it does create the types for each file automatically, so you don't need to write them yourself.

---

## 11ty Documentation Site

This project uses 11ty for the documentation, which is handled in the `11ty-site` directory. Run `npm run dev` to start development; this will also run `npm run scss:watch` and `npm run js:watch` behind the scenes.

When adding or updating extensions, remember to also keep `llms.txt` in sync with the documentation.

---

## Testing

Run `npm test` to execute the zero-dependency `node --test` suite in `test/`, which verifies package `"exports"` resolution, compiled CSS integrity, and `theme-switcher` runtime behavior.