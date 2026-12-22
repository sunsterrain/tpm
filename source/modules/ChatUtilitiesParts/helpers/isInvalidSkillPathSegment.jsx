const RESERVED_SKILL_FILE_REGEX =
  /^(SKILL\.md|LICENSE(\.[a-z0-9]+)?|README(\.[a-z0-9]+)?)$/i;
export const isInvalidSkillPathSegment = (text) =>
  !!(typeof text != "string" || text.length === 0 || text.startsWith(".")) ||
  RESERVED_SKILL_FILE_REGEX.test(text);
