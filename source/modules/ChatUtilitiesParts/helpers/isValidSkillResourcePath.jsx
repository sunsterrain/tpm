let helper = (text) =>
  !(
    "string" != typeof text ||
    0 === text.length ||
    "." === text ||
    ".." === text ||
    /[\x00-\x1f\x7f]/.test(text) ||
    text.includes("\\")
  );
export const isValidSkillResourcePath = (text) =>
  !(
    "string" != typeof text ||
    0 === text.length ||
    text.startsWith("/") ||
    text.startsWith("\\")
  ) && text.split("/").every(helper);
