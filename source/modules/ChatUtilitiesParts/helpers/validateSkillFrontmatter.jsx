let value6 = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const validateSkillFrontmatter = (object, { dirName } = {}) => {
  let items = [],
    items2 = [];
  if (!object || "object" != typeof object) {
    items2.push("Frontmatter must be an object.");
    return {
      ok: false,
      warnings: items,
      errors: items2,
    };
  }
  let { name, description, compatibility } = object,
    matches = null != name && "" !== name;
  if (matches && "string" != typeof name) items2.push("`name` must be text.");
  else if (matches) {
    name.length > 64 && items.push("`name` exceeds 64 characters.");
    value6.test(name) ||
      items.push(
        "`name` must use only lowercase letters, digits, and single hyphens.",
      );
    dirName &&
      dirName !== name &&
      items.push(
        `\`name\` (${name}) does not match parent directory name (${dirName}).`,
      );
  } else items.push("Frontmatter `name` is missing.");
  "string" != typeof description || 0 === description.trim().length
    ? items2.push(
        "`description` is required (1-1024 chars, what + when to use).",
      )
    : description.length > 1024 &&
      items.push(
        "`description` exceeds 1024 characters; it will still be loaded.",
      );
  "string" == typeof compatibility &&
    compatibility.length > 500 &&
    items.push("`compatibility` exceeds 500 characters.");
  return {
    ok: 0 === items2.length,
    warnings: items,
    errors: items2,
  };
};
