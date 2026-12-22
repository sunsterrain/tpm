const SKILL_NAME_REGEX = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const validateSkillFrontmatter = (frontmatter, { dirName } = {}) => {
  const warnings = [];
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
  const matches = name != null && name !== "";
  if (matches && typeof name != "string") errors.push("`name` must be text.");
  else if (matches) {
    if (name.length > 64) {
      warnings.push("`name` exceeds 64 characters.");
    }
    if (!SKILL_NAME_REGEX.test(name)) {
      warnings.push(
        "`name` must use only lowercase letters, digits, and single hyphens.",
      );
    }
    if (dirName && dirName !== name) {
      warnings.push(
        `\`name\` (${name}) does not match parent directory name (${dirName}).`,
      );
    }
  } else warnings.push("Frontmatter `name` is missing.");
  if (typeof description != "string" || description.trim().length === 0) {
    errors.push(
      "`description` is required (1-1024 chars, what + when to use).",
    );
  } else if (description.length > 1024) {
    warnings.push(
      "`description` exceeds 1024 characters; it will still be loaded.",
    );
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
