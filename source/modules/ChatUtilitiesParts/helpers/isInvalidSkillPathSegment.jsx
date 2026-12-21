let value7 = /^(SKILL\.md|LICENSE(\.[a-z0-9]+)?|README(\.[a-z0-9]+)?)$/i;
export const isInvalidSkillPathSegment = (text) =>
  !!("string" != typeof text || 0 === text.length || text.startsWith(".")) ||
  value7.test(text);
