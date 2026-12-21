export let PLUGIN_TYPE_SKILL = "PLUGIN_TYPE_SKILL";
let callback2 = (text) =>
  "string" == typeof text && text.trim() ? text : void 0;
export let isSkillPlugin = (value2) =>
  !!value2 && value2.pluginType === PLUGIN_TYPE_SKILL;
export const buildSkillCatalogueEntry = ({
  frontmatter,
  body,
  resourcesIndex,
  sourceURL,
}) => {
  let name = frontmatter.name,
    text = callback2(frontmatter.metadata?.title),
    callback2Result = callback2(frontmatter.license),
    callback2Result2 = callback2(frontmatter.compatibility);
  return {
    id: name,
    title: text
      ? text.trim().slice(0, 200)
      : String(name || "")
          .replace(/-/g, " ")
          .replace(/\b\w/g, (text5) => text5.toUpperCase()),
    overviewMarkdown: String(frontmatter.description || "")
      .split(/\n\n/)[0]
      .trim()
      .slice(0, 200),
    pluginType: PLUGIN_TYPE_SKILL,
    pluginFunctions: [],
    skill: {
      name,
      description: frontmatter.description,
      ...("string" == typeof body
        ? {
            body,
          }
        : {}),
      ...(callback2Result
        ? {
            license: callback2Result,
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
export const filterSkillPlugins = (value2) =>
  Array.isArray(value2) ? value2.filter(isSkillPlugin) : [];
