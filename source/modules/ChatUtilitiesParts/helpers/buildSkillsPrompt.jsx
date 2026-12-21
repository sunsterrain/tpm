export const buildSkillsPrompt = (value2) => {
  if (!Array.isArray(value2) || 0 === value2.length) return "";
  let filtered = value2
    .map((item) => {
      let name = item?.skill?.name,
        trimmed = String(item?.skill?.description || "")
          .replace(/\s+/g, " ")
          .trim();
      return name && trimmed
        ? `<skill name="${String(name || "")
            .replace(/&/g, "&amp;")
            .replace(/"/g, "&quot;")}">${trimmed}</skill>`
        : null;
    })
    .filter(Boolean);
  return 0 === filtered.length
    ? ""
    : [
        "<SKILLS>",
        'You have access to one or more "skills" — bundled procedural knowledge for\nspecific tasks. Skills are loaded on demand via the `load_skill` tool. When\na user request matches a skill\'s description below, call `load_skill` with\nits `name`. After loading, follow the returned instructions; if they\nreference resource files, use `read_skill_resource` to fetch them.\n\nDo not load skills that are not relevant to the current request. Each skill\nloads at most once per conversation.',
        "",
        "<available_skills>",
        ...filtered,
        "</available_skills>",
        "</SKILLS>",
      ].join("\n");
};
