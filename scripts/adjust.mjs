import './stage-only.mjs';
import fs from "node:fs";
function update(name, fn) {
  const path = `source/modules/${name}.jsx`;
  const before = fs.readFileSync(path, "utf8");
  fs.writeFileSync(path, fn(before));
}
update("Account", (s) =>
  s.replace(
    /^window.addEventListener\("pagehide"/m,
    'if (typeof window !== "undefined") window.addEventListener("pagehide"',
  ),
);
update("Theme", (s) =>
  s.replace(
    '(window.matchMedia("(prefers-color-scheme: dark)").matches)',
    '(typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches)',
  ),
);
update("ChatPage", (s) =>
  s
    .replace(
      '(() => {\n  try {\n    if (!window.location.href.includes("debug=true"))',
      'if (typeof window !== "undefined") (() => {\n  try {\n    if (!window.location.href.includes("debug=true"))',
    )
    .replace("(), exports110477 = {", "();\nexports110477 = {"),
);
update("ChatStorage", (s) =>
  s
    .replace("var l = dep357287,", "var ")
    .replace(/\bl\.(BU|IP|ry)\b/g, "dep357287.$1"),
);
// The route decision lives in pages/index.jsx. Keep the three actual views here.
update("ChatPage", (s) => {
  const boundary = s.lastIndexOf("\nexports110477 = {");
  if (boundary < 0) throw Error("Missing home export");
  return (
    s.slice(0, boundary).replace("let exports110477;", "") +
    "\nexport { ChatWorkspace, PublicChatGate, SuspendedOrganization };\n"
  );
});
update("Canvas", (s) =>
  s
    .replace(/\b_Viewuy\b/g, "DraftSync")
    .replace(/\b_Viewuq\b/g, "EditorToolbar")
    .replace(/\b_Viewu\b/g, "MarkdownEditor"),
);
