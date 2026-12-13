import * as sass from "sass";
import fs from "fs";
import chokidar from "chokidar";
import path from "path";
import { fileURLToPath } from "url";

// Resolve __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isWatch =
  process.argv.includes("-w") || process.argv.includes("--watch");

const filesToConvert = [
  {
    inputFilePath: "./src/scss/bootstrap-extensions.scss",
    outputDir: "./dist/css",
    styles: ["expanded", "compressed"],
    includePrefix: true,
  },
  {
    inputFilePath: "./src/scss/_base-theme.scss",
    outputDir: "./dist/css",
    styles: ["expanded", "compressed"],
    includePrefix: true,
  },
  {
    inputFilePath: "./src/scss/_container-max-widths.scss",
    outputDir: "./dist/css",
    styles: ["expanded", "compressed"],
    includePrefix: true,
  },
  {
    inputFilePath: "./src/scss/_btn-contrast.scss",
    outputDir: "./dist/css",
    styles: ["expanded", "compressed"],
    includePrefix: true,
  },
  {
    inputFilePath: "./src/scss/_icon-buttons.scss",
    outputDir: "./dist/css",
    styles: ["expanded", "compressed"],
    includePrefix: true,
  },
  {
    inputFilePath: "./src/scss/_theme-switch.scss",
    outputDir: "./dist/css",
    styles: ["expanded", "compressed"],
    includePrefix: true,
  },
  {
    inputFilePath: "./src/scss/_dev-tools.scss",
    outputDir: "./dist/css",
    styles: ["expanded", "compressed"],
    includePrefix: true,
  },
  {
    inputFilePath: "./src/scss/_slim-select-bse.scss",
    outputDir: "./dist/css",
    styles: ["expanded", "compressed"],
    includePrefix: true,
  },
  {
    inputFilePath: "./src/scss/_btn-loading.scss",
    outputDir: "./dist/css",
    styles: ["expanded", "compressed"],
    includePrefix: true,
  },
  {
    inputFilePath: "./src/scss/_app-nav.scss",
    outputDir: "./dist/css",
    styles: ["expanded", "compressed"],
    includePrefix: true,
  },
  {
    inputFilePath: "./src/scss/_side-nav.scss",
    outputDir: "./dist/css",
    styles: ["expanded", "compressed"],
    includePrefix: true,
  },
  {
    inputFilePath: "./src/scss/_avatar.scss",
    outputDir: "./dist/css",
    styles: ["expanded", "compressed"],
    includePrefix: true,
  },
  {
    inputFilePath: "./src/scss/_segmented-control.scss",
    outputDir: "./dist/css",
    styles: ["expanded", "compressed"],
    includePrefix: true,
  },
  {
    inputFilePath: "./src/scss/_select.scss",
    outputDir: "./dist/css",
    styles: ["expanded", "compressed"],
    includePrefix: true,
  },
  {
    inputFilePath: "./src/scss/_rich-text-input.scss",
    outputDir: "./dist/css",
    styles: ["expanded", "compressed"],
    includePrefix: true,
  },
  {
    inputFilePath: "./src/scss/_sortable-cards.scss",
    outputDir: "./dist/css",
    styles: ["expanded", "compressed"],
    includePrefix: true,
  },
  {
    inputFilePath: "./src/scss/_data-table.scss",
    outputDir: "./dist/css",
    styles: ["expanded", "compressed"],
    includePrefix: true,
  },
  {
    inputFilePath: "./user-documentation/11ty-site/_scss/site.scss",
    outputDir: "./user-documentation/11ty-site/.11ty/css",
    styles: ["compressed"],
    includePrefix: false,
  },
];

const prefixContent = `
@import "./node_modules/bootstrap/scss/functions";
@import "./node_modules/bootstrap/scss/variables";
@import "./node_modules/bootstrap/scss/variables-dark";
@import "./node_modules/bootstrap/scss/maps";
@import "./node_modules/bootstrap/scss/mixins";
@import "./node_modules/bootstrap/scss/utilities";
`;

const convertFile = ({ inputFilePath, outputDir, styles, includePrefix }) => {
  styles.forEach((style) => {
    try {
      const result = includePrefix
        ? sass.compileString(`${prefixContent}\n@import '${inputFilePath}';`, {
            style,
            loadPaths: [__dirname],
          })
        : sass.compile(inputFilePath, { style });

      let outputFileName = path.basename(inputFilePath);
      outputFileName = outputFileName.startsWith("_")
        ? outputFileName.slice(1)
        : outputFileName;
      outputFileName =
        style === "compressed"
          ? outputFileName.replace(".scss", ".min.css")
          : outputFileName.replace(".scss", ".css");

      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      const outputPath = path.join(outputDir, outputFileName);
      fs.writeFileSync(outputPath, result.css);
      console.log(`Converted ${inputFilePath} to ${outputPath}`);
    } catch (err) {
      console.error(err);
      if (!isWatch) {
        process.exitCode = 1;
      }
    }
  });
};

const buildSass = () => {
  filesToConvert.forEach((obj) => convertFile(obj));
};

const watchSass = () => {
  const watcher = chokidar.watch([
    "./src/scss",
    "./user-documentation/11ty-site/_scss",
  ]);
  watcher.on("change", () => {
    console.log("Change detected in SCSS files. Rebuilding...");
    buildSass();
  });
};

// Main
if (isWatch) {
  console.log("Watching Sass Changes...");
  buildSass();
  watchSass();
} else {
  buildSass();
}
