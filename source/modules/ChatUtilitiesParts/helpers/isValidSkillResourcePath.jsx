const isSafePathSegment = (text) =>
  !(
    typeof text != "string" ||
    text.length === 0 ||
    text === "." ||
    text === ".." ||
    /[\x00-\x1f\x7f]/.test(text) ||
    text.includes("\\")
  );
export const isValidSkillResourcePath = (text) =>
  !(
    typeof text != "string" ||
    text.length === 0 ||
    text.startsWith("/") ||
    text.startsWith("\\")
  ) && text.split("/").every(isSafePathSegment);
