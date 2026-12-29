// Draws the sample messages and compares them with tests/fixtures/markdown.json.
// After a change that is meant to be visible: UPDATE_MARKDOWN=1 node --test tests/markdown.test.mjs, then review the git diff.
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { loadSource } from "./support/load-source.mjs";
import { markdownSamples } from "./support/markdown-samples.mjs";

const FIXTURE = new URL("fixtures/markdown.json", import.meta.url);

/** Replaces a component with an element that shows what the component was given. */
const standIn = (name) =>
  `export const ${name} = ({ children, ...rest }) => <x-component name="${name}" props={JSON.stringify(rest)}>{children}</x-component>;\n`;

const modules = await loadSource("../tests/support/draw-markdown.tsx", {
  "CodeBlock.tsx": standIn("CodeBlock") + standIn("MermaidDiagram"),
  "ImageAltTextToggle.tsx": standIn("ImageAltTextToggle"),
  "ImageContentBlock.tsx": standIn("ImageContentBlock"),
  "AdminDomainCheck.tsx": standIn("AdminDomainCheck"),
  "TableViewerDialog.tsx": standIn("TableViewerDialog"),
  "Highlight.tsx":
    standIn("Highlight") + 'export const languages = ["js", "javascript", "ts", "python", "math", "latex"];',
  "@lingui/react":
    "export const useLingui = () => ({ _: (message) => message.id ?? message });\nexport const Trans = ({ id }) => id;",
});

const drawings = Object.fromEntries(
  Object.entries(modules).map(([view, draw]) => [
    view,
    Object.fromEntries(
      Object.entries(markdownSamples).map(([name, text]) => [name, draw(text)]),
    ),
  ]),
);

if (process.env.UPDATE_MARKDOWN)
  fs.writeFileSync(FIXTURE, JSON.stringify(drawings, null, 1) + "\n");
const expected = JSON.parse(fs.readFileSync(FIXTURE, "utf8"));

for (const [view, samples] of Object.entries(drawings))
  test(`Markdown: ${view}`, () => assert.deepEqual(samples, expected[view]));
