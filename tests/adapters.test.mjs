// Behavioural fixtures for the hand-written adapters that stand in for bundled helpers.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import JSZip from "jszip";
import { DOMParser } from "@xmldom/xmldom";

const mod = (n) => import(pathToFileURL(path.resolve("source", n)).href);

test("PowerPoint: slide text comes back in numeric slide order", async () => {
  globalThis.DOMParser = DOMParser;
  const slide = (...t) =>
    `<?xml version="1.0"?><p:sld xmlns:p="p" xmlns:a="a"><p:txBody>${t.map((x) => `<a:t>${x}</a:t>`).join("")}</p:txBody></p:sld>`;
  const zip = new JSZip();
  zip.file("ppt/slides/slide10.xml", slide("Ten"));
  zip.file("ppt/slides/slide2.xml", slide("Two", "more"));
  zip.file("ppt/slides/slide1.xml", slide("One"));
  zip.file("ppt/slideLayouts/slideLayout1.xml", slide("ignored"));
  const { pptxToText } = await mod("features/attachments/pptxToText.js");
  const out = await pptxToText(await zip.generateAsync({ type: "uint8array" }));
  assert.equal(out, "One\nTwo more\nTen");
});

test("PowerPoint: an archive without slides yields an empty string", async () => {
  globalThis.DOMParser = DOMParser;
  const { pptxToText } = await mod("features/attachments/pptxToText.js");
  assert.equal(await pptxToText(await new JSZip().generateAsync({ type: "uint8array" })), "");
});

test("PdfWorker: the exported URL is served from public/", async () => {
  const url = (await mod("features/attachments/PdfWorker.js")).default;
  assert.match(url, /^\/pdf\.worker\.min\.mjs$/);
  assert.ok(fs.existsSync(path.join("source/public", url)), "worker file must ship with the app");
});

test("Font: the exported class is defined in the shipped stylesheet", async () => {
  const { className } = (await mod("shared/ui/Font.js")).default;
  const css = fs.readFileSync("source/styles/site.css", "utf8");
  assert.ok(css.includes("." + className), "class missing from site.css");
});

test("MathStyles: loads and reports ready", async () => {
  assert.equal((await mod("shared/ui/MathStyles.js")).default, true);
});
