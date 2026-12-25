import JsYamlJsYaml from "js-yaml";
export const parseSkillFrontmatter = (text) => {
  let parsedYaml;
  const warnings = [];
  if (typeof text != "string")
    return {
      frontmatter: {},
      body: "",
      rawFrontmatter: "",
      warnings,
    };
  const replaced = text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const match = replaced.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    warnings.push("No YAML frontmatter found.");
    return {
      frontmatter: {},
      body: replaced.trim(),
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
  } catch (error) {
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
      parsedYaml && typeof parsedYaml == "object" && !Array.isArray(parsedYaml)
        ? parsedYaml
        : {},
    body: trimmed,
    rawFrontmatter: matchEntry,
    warnings,
  };
};
