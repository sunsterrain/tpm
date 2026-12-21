import JsYamlJsYaml from "js-yaml";
export const parseSkillFrontmatter = (text) => {
  let object,
    items = [];
  if ("string" != typeof text)
    return {
      frontmatter: {},
      body: "",
      rawFrontmatter: "",
      warnings: items,
    };
  let replaced = text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n"),
    match = replaced.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    items.push("No YAML frontmatter found.");
    return {
      frontmatter: {},
      body: replaced.trim(),
      rawFrontmatter: "",
      warnings: items,
    };
  }
  let matchEntry = match[1],
    trimmed = (match[2] || "").trim();
  try {
    object = JsYamlJsYaml.load(matchEntry, {
      schema: JsYamlJsYaml.FAILSAFE_SCHEMA,
    });
  } catch (error) {
    items.push(`Failed to parse YAML frontmatter: ${error.message}`);
    return {
      frontmatter: {},
      body: trimmed,
      rawFrontmatter: matchEntry,
      warnings: items,
    };
  }
  return {
    frontmatter:
      object && "object" == typeof object && !Array.isArray(object)
        ? object
        : {},
    body: trimmed,
    rawFrontmatter: matchEntry,
    warnings: items,
  };
};
