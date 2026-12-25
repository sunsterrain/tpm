// Takes the Gemini code out of the Claude adapter, gathers one-constant files into one file per
// feature, and names every single-export file after the thing it exports.
import fs from "node:fs";
import path from "node:path";
import { openProject, moveFiles } from "../refactor.mjs";

const project = openProject("source");
const claude = "features/providers/claude/ClaudeRequestAdapter.js";
project.move(claude, ["mediaMimePrefixes", "documentMimeTypes", "resolveMetaBlobText", "buildGeminiMessageParts"], "features/providers/gemini/geminiMessageParts.js");
project.move(claude, ["cleanJsonSchema", "sortToolDefinitions"], "features/providers/sortToolDefinitions.js");
project.move(claude, ["normalizeToolParametersSchema"], "features/providers/gemini/normalizeToolParametersSchema.js");
project.move(claude, ["convertGeminiPartToToolBlock", "parseGeminiCandidates"], "features/providers/gemini/parseGeminiCandidates.js");

const constants = {
  "features/authentication/authenticationConstants.js": ["CONNECTION_TRUST_DESTINATION_KEY", "COOKIE_SAMESITE_MIGRATED_KEY", "MFA_EXPIRED_ERRORS", "GOOGLE_LOGIN_ERROR_PARAM", "TRUST_CONNECTION_EXPIRED_ERRORS"],
  "features/backup/importSteps.js": ["IMPORT_STEP_PREPARING", "IMPORT_STEP_CONFIRM", "IMPORT_STEP_COMPLETED", "IMPORT_STEP_ERROR"],
  "features/marketing/experimentKeys.js": ["AB_LANDING_CTA_KEY", "AB_PRICING_TIERS_KEY"],
  "features/workspace/changelogConstants.js": ["FEED_LOCALE_ALIASES", "LAST_VERSION_DATE_KEY"],
  "shared/constants/textPatterns.js": ["TEXT_MIME_PATTERN", "PERCENT_ENCODED_BYTE_PATTERN", "PERCENT_ENCODED_SPLIT_PATTERN", "DATA_URL_PATTERN"],
  "services/sync/userMemoriesKeys.js": ["USER_MEMORIES_STORAGE_KEY", "UPDATE_USER_MEMORIES_EVENT"],
};
for (const [to, names] of Object.entries(constants)) project.merge(to, names.map((name) => `${path.dirname(to)}/${name}.js`));
await project.save();

const root = path.resolve("source");
const keep = /(Api|View)$|^[A-Z][A-Z0-9_]+$|\d|MutedText$|StyledText$|^(Provider|RawContentText|reviewRatings)$/;
const table = new Map();
const taken = new Set();
const files = fs.readdirSync(root, { recursive: true }).filter((f) => /\.jsx?$/.test(f) && !/^(out|\.next|node_modules|public|pages)\//.test(f));
for (const file of files) taken.add(file.toLowerCase().replace(/\.jsx?$/, ""));
for (const file of files) {
  const code = fs.readFileSync(path.join(root, file), "utf8");
  if (/^export (\{|default|\*)/m.test(code)) continue;
  const names = [...code.matchAll(/^export (?:async )?(?:const|let|var|function\*?|class) (\w+)/gm)].map((m) => m[1]);
  if (names.length !== 1 || keep.test(names[0]) || names[0] === path.basename(file).replace(/\.jsx?$/, "")) continue;
  const next = path.posix.join(path.dirname(file), names[0]);
  if (taken.has(next.toLowerCase())) { console.log("kept", file, "because", names[0], "exists"); continue; }
  taken.add(next.toLowerCase());
  table.set(file, next + path.extname(file));
}
console.log(table.size, "files named after their export");
console.log(await moveFiles("source", table));
