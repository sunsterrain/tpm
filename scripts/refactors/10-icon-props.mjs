// Names the last files of plan 08 and the icon, element and ref names that the bundler had left behind.
import fs from "node:fs";
import path from "node:path";
import { format } from "prettier";
import { openProject, moveFiles } from "../refactor.mjs";
const f = "features/";
await moveFiles("source", new Map([
  [f + "account/AccountPieces.jsx", f + "account/AccountIconsAndCards.jsx"],
  [f + "canvas/CanvasElementsPieces.jsx", f + "canvas/ToolbarToggleButton.jsx"],
  [f + "canvas/CanvasPieces.jsx", f + "canvas/ToolbarFormatButton.jsx"],
  [f + "plugins/PluginOAuthCredentialsFormPieces.jsx", f + "plugins/documentFormatFeatures.jsx"],
  [f + "plugins/PluginsPieces.jsx", f + "plugins/PluginStoreElements.jsx"],
  [f + "prompts/PromptEditorElementsPieces.jsx", f + "prompts/PromptFormElements.jsx"],
  [f + "prompts/SettingsPieces.jsx", f + "prompts/promptLibraryExamples.jsx"],
  [f + "speech/RecordingPieces.jsx", f + "speech/RecordingControls.jsx"],
  [f + "providers/providerCatalogSharedShared.js", f + "providers/providerModels.js"],
]));
const rules = [
  [/\bget_Viewi\b/g, "getAttachmentTypeIcon"],
  [/\b_ViewlSRef\b/g, "messageHistoryRef"],
  [/\b_ViewxRef\b/g, "pdfViewerRef"],
  [/\bWidthHeightView2: WidthHeightView,/g, "HexagonIcon,"],
  [/\bWidthHeightView: WidthHeightView3,/g, "LibraryIcon,"],
];
const perFile = {
  "ThemedButton.jsx": [[/\b_Viewi\b/g, "Element"]],
  "AddPromptButton.jsx": [[/<WidthHeightView3\b/g, "<LibraryIcon"], [/<WidthHeightView\b/g, "<HexagonIcon"]],
  "prompts/Settings.jsx": [[/\bWidthHeightView2=/g, "HexagonIcon="], [/\bWidthHeightView=/g, "LibraryIcon="]],
  "AttachmentAndImageViewer.jsx": [[/\bWidthHeightView=/g, "CollapseIcon="]],
  "ImageViewerDialog.jsx": [[/\bWidthHeightView\b/g, "CollapseIcon"]],
};
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  /^(\.next|out|node_modules|public)$/.test(e.name) ? [] : e.isDirectory() ? walk(path.join(dir, e.name)) : /\.jsx?$/.test(e.name) ? [path.join(dir, e.name)] : []);
let changed = 0;
for (const file of walk("source")) {
  const before = fs.readFileSync(file, "utf8");
  let text = before;
  for (const [end, list] of Object.entries(perFile)) if (file.endsWith("/" + end)) for (const [from, to] of list) text = text.replace(from, to);
  for (const [from, to] of rules) text = text.replace(from, to);
  text = text.replace(/\b_View[a-z]\b/g, "Icon").replace(/([{,]\s*)(Icon|messageHistoryRef|pdfViewerRef): \2(?=\s*[,}])/g, "$1$2");
  if (text === before) continue;
  fs.writeFileSync(file, await format(text, { parser: "babel", printWidth: 100 }));
  changed++;
}
const project = openProject("source");
project.clearAliases();
await project.save();
console.log(changed, "files changed");
