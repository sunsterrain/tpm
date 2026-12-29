import JsYamlJsYaml from "js-yaml";
import { loadJSZip, getMimeTypeForPath } from "../../shared/utils/files.ts";
import {
  getAttachmentFormatFromMime,
  ATTACHMENT_FORMAT,
} from "../attachments/attachmentFormats.ts";

export const parseSkillFrontmatter = (text: string) => {
  let parsedYaml;
  const warnings: any[] = [];
  if (typeof text != "string")
    return {
      frontmatter: {},
      body: "",
      rawFrontmatter: "",
      warnings,
    };
  const normalizedText = text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const match = normalizedText.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    warnings.push("No YAML frontmatter found.");
    return {
      frontmatter: {},
      body: normalizedText.trim(),
      rawFrontmatter: "",
      warnings,
    };
  }
  const matchEntry = match[1];
  const trimmed = (match[2] || "").trim();
  try {
    parsedYaml = JsYamlJsYaml.load(matchEntry, {
      schema: JsYamlJsYaml.FAILSAFE_SCHEMA,
    });
  } catch (error: any) {
    warnings.push(`Failed to parse YAML frontmatter: ${error.message}`);
    return {
      frontmatter: {},
      body: trimmed,
      rawFrontmatter: matchEntry,
      warnings,
    };
  }
  return {
    frontmatter:
      parsedYaml && typeof parsedYaml == "object" && !Array.isArray(parsedYaml) ? parsedYaml : {},
    body: trimmed,
    rawFrontmatter: matchEntry,
    warnings,
  };
};

const SKILL_NAME_REGEX = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const validateSkillFrontmatter = (
  frontmatter: { name: string; description: string | null | undefined; compatibility: any },
  { dirName }: { dirName?: string } = {},
) => {
  const warnings: any[] = [];
  const errors = [];
  if (!frontmatter || typeof frontmatter != "object") {
    errors.push("Frontmatter must be an object.");
    return {
      ok: false,
      warnings,
      errors,
    };
  }
  const { name, description, compatibility } = frontmatter;
  const hasName = name != null && name !== "";
  if (hasName && typeof name != "string") errors.push("`name` must be text.");
  else if (hasName) {
    if (name.length > 64) {
      warnings.push("`name` exceeds 64 characters.");
    }
    if (!SKILL_NAME_REGEX.test(name)) {
      warnings.push("`name` must use only lowercase letters, digits, and single hyphens.");
    }
    if (dirName && dirName !== name) {
      warnings.push(`\`name\` (${name}) does not match parent directory name (${dirName}).`);
    }
  } else warnings.push("Frontmatter `name` is missing.");
  if (typeof description != "string" || description.trim().length === 0) {
    errors.push("`description` is required (1-1024 chars, what + when to use).");
  } else if (description.length > 1024) {
    warnings.push("`description` exceeds 1024 characters; it will still be loaded.");
  }
  if (typeof compatibility == "string" && compatibility.length > 500) {
    warnings.push("`compatibility` exceeds 500 characters.");
  }
  return {
    ok: errors.length === 0,
    warnings,
    errors,
  };
};

const RESERVED_SKILL_FILE_REGEX = /^(SKILL\.md|LICENSE(\.[a-z0-9]+)?|README(\.[a-z0-9]+)?)$/i;

export const isInvalidSkillPathSegment = (text: string) =>
  !!(typeof text != "string" || text.length === 0 || text.startsWith(".")) ||
  RESERVED_SKILL_FILE_REGEX.test(text);

const isSafePathSegment = (text: string) =>
  !(
    typeof text != "string" ||
    text.length === 0 ||
    text === "." ||
    text === ".." ||
    /[\x00-\x1f\x7f]/.test(text) ||
    text.includes("\\")
  );

export const isValidSkillResourcePath = (text: string) =>
  !(
    typeof text != "string" ||
    text.length === 0 ||
    text.startsWith("/") ||
    text.startsWith("\\")
  ) && text.split("/").every(isSafePathSegment);

export const MAX_SKILL_RESOURCE_BYTES = 25 * 1024 * 1024;
export const MAX_SKILL_RESOURCE_FILES = 500;
export const MAX_SKILL_BUNDLE_BYTES = 50 * 1024 * 1024;
export const readSkillBundleFile = async ({
  zipSource,
  path,
}: {
  zipSource: Blob;
  path: string;
}) => {
  const JSZip = await loadJSZip();
  const zipEntry = (await JSZip.loadAsync(zipSource)).file(path);
  if (!zipEntry) throw Error(`Resource "${path}" not present in skill bundle.`);
  const mimeTypeForPath = getMimeTypeForPath(path);
  return getAttachmentFormatFromMime(mimeTypeForPath) === ATTACHMENT_FORMAT.TEXT
    ? {
        textContent: await zipEntry.async("string"),
        base64Content: null,
        mimeType: mimeTypeForPath,
      }
    : {
        textContent: null,
        base64Content: await zipEntry.async("base64"),
        mimeType: mimeTypeForPath,
      };
};
