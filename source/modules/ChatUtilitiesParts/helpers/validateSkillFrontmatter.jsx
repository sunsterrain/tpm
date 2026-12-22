let value6 = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const validateSkillFrontmatter = (object, { dirName } = {}) => {
  let items = [],
    items2 = [];
  if (!object || typeof object != "object") {
    items2.push("Frontmatter must be an object.");
    return {
      ok: false,
      warnings: items,
      errors: items2,
    };
  }
  let { name, description, compatibility } = object,
    matches = name != null && name !== "";
  if (matches && typeof name != "string") items2.push("`name` must be text.");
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
  typeof description != "string" || description.trim().length === 0
    ? items2.push(
        "`description` is required (1-1024 chars, what + when to use).",
      )
    : description.length > 1024 &&
      items.push(
        "`description` exceeds 1024 characters; it will still be loaded.",
      );
  typeof compatibility == "string" &&
    compatibility.length > 500 &&
    items.push("`compatibility` exceeds 500 characters.");
  return {
    ok: items2.length === 0,
    warnings: items,
    errors: items2,
  };
};
