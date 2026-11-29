#!/usr/bin/env node
// Builds public/Samukelo-Mngadi-Portfolio.pdf from pdf/portfolio.html with a
// headless Chrome or Edge that is already installed. No npm packages needed.
//
//   node pdf/build.mjs
//   node pdf/build.mjs --browser "C:\path\to\chrome.exe"   (if it isn't found)

import { execFileSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "portfolio.html");
const output = resolve(here, "..", "public", "Samukelo-Mngadi-Portfolio.pdf");

const flag = process.argv.indexOf("--browser");
const candidates = [
  flag > -1 ? process.argv[flag + 1] : undefined,
  process.env.CHROME_PATH,
  // Windows
  `${process.env.PROGRAMFILES}\\Google\\Chrome\\Application\\chrome.exe`,
  `${process.env["PROGRAMFILES(X86)"]}\\Google\\Chrome\\Application\\chrome.exe`,
  `${process.env.LOCALAPPDATA}\\Google\\Chrome\\Application\\chrome.exe`,
  `${process.env["PROGRAMFILES(X86)"]}\\Microsoft\\Edge\\Application\\msedge.exe`,
  `${process.env.PROGRAMFILES}\\Microsoft\\Edge\\Application\\msedge.exe`,
  // macOS
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  // Linux
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
];
const browser = candidates.find((p) => p && !p.includes("undefined") && existsSync(p));

if (!browser) {
  console.error("Couldn't find Chrome or Edge. Run again with --browser \"<path to chrome or msedge>\".");
  process.exit(1);
}

execFileSync(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--allow-file-access-from-files",
    "--virtual-time-budget=5000",
    `--print-to-pdf=${output}`,
    pathToFileURL(source).href,
  ],
  { stdio: "ignore" },
);

const kb = Math.round(statSync(output).size / 1024);
console.log(`Saved ${output} (${kb} KB) using ${browser}`);
