export const PLUGIN_TYPE_SKILL = "PLUGIN_TYPE_SKILL";
const nonEmptyString = (text) =>
  typeof text == "string" && text.trim() ? text : undefined;
export const isSkillPlugin = (plugin) =>
  !!plugin && plugin.pluginType === PLUGIN_TYPE_SKILL;
export const buildSkillCatalogueEntry = ({
  frontmatter,
  body,
  resourcesIndex,
  sourceURL,
}) => {
  const name = frontmatter.name;
  const text = nonEmptyString(frontmatter.metadata?.title);
  const nonEmptyStringResult = nonEmptyString(frontmatter.license);
  const callback2Result2 = nonEmptyString(frontmatter.compatibility);
  return {
    id: name,
    title: text
      ? text.trim().slice(0, 200)
      : String(name || "")
          .replace(/-/g, " ")
          .replace(/\b\w/g, (match) => match.toUpperCase()),
    overviewMarkdown: String(frontmatter.description || "")
      .split(/\n\n/)[0]
      .trim()
      .slice(0, 200),
    pluginType: PLUGIN_TYPE_SKILL,
    pluginFunctions: [],
    skill: {
      name,
      description: frontmatter.description,
      ...(typeof body == "string"
        ? {
            body,
          }
        : {}),
      ...(nonEmptyStringResult
        ? {
            license: nonEmptyStringResult,
          }
        : {}),
      ...(callback2Result2
        ? {
            compatibility: callback2Result2,
          }
        : {}),
      ...(frontmatter.metadata
        ? {
            metadata: frontmatter.metadata,
          }
        : {}),
      ...(resourcesIndex
        ? {
            resourcesIndex,
          }
        : {}),
      ...(sourceURL
        ? {
            sourceURL,
          }
        : {}),
    },
  };
};
export const filterSkillPlugins = (plugins) =>
  Array.isArray(plugins) ? plugins.filter(isSkillPlugin) : [];
