import type { Plugin } from "../../shared/types";
export const PLUGIN_TYPE_SKILL = "PLUGIN_TYPE_SKILL";
const nonEmptyString = (text: string) =>
  typeof text == "string" && text.trim() ? text : undefined;

export const isSkillPlugin = (plugin: any) => !!plugin && plugin.pluginType === PLUGIN_TYPE_SKILL;

export const buildSkillCatalogueEntry = ({
  frontmatter,
  body,
  resourcesIndex,
  sourceURL,
}: {
  frontmatter: any;
  body: string;
  resourcesIndex: any[];
  sourceURL?: string;
}) => {
  const name = frontmatter.name;
  const title = nonEmptyString(frontmatter.metadata?.title);
  const license = nonEmptyString(frontmatter.license);
  const compatibility = nonEmptyString(frontmatter.compatibility);
  return {
    id: name,
    title: title
      ? title.trim().slice(0, 200)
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
      ...(license
        ? {
            license,
          }
        : {}),
      ...(compatibility
        ? {
            compatibility,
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

export const filterSkillPlugins = (plugins: Plugin[]) =>
  Array.isArray(plugins) ? plugins.filter(isSkillPlugin) : [];

export const SKILL_RUNTIME_ID = "tm_skill_runtime";
export const SKILL_PLUGIN_UUID = "00000000-0000-4000-8000-0000000000sk";
export const LOAD_SKILL_FUNCTION = "load_skill";
export const READ_SKILL_RESOURCE_FUNCTION = "read_skill_resource";
const getNames = (filtered: any[]) =>
  (filtered || [])
    .map((item) => item?.skill?.name)
    .filter((skillName: string) => typeof skillName == "string" && skillName.length > 0);

const hasSkillResources = (plugin: Plugin) =>
  Array.isArray(plugin?.skill?.resourcesIndex) && plugin.skill.resourcesIndex.length > 0;

export const buildSkillPluginFunctions = (filtered: any[]) => {
  if (!Array.isArray(filtered) || filtered.length === 0) return null;
  const names = getNames(filtered);
  const skillNamesWithResources = getNames(filtered.filter(hasSkillResources));
  const pluginFunctions: any[] = [
    {
      id: "fn_load_skill",
      name: "Load skill",
      implementationType: "tm_internal",
      outputType: "respond_to_ai",
      openaiSpec: {
        name: LOAD_SKILL_FUNCTION,
        description:
          "Load the full instructions and resource manifest for a specialized skill. The list of available skills and when to use each one is provided in the system prompt. Each skill loads at most once per conversation.",
        parameters: {
          type: "object",
          properties: {
            name: {
              type: "string",
              description: "Name of the skill to load.",
              enum: names,
            },
          },
          required: ["name"],
        },
      },
    },
  ];
  if (skillNamesWithResources.length > 0) {
    pluginFunctions.push({
      id: "fn_read_skill_resource",
      name: "Read skill resource",
      implementationType: "tm_internal",
      outputType: "respond_to_ai",
      openaiSpec: {
        name: READ_SKILL_RESOURCE_FUNCTION,
        description:
          "Read a bundled resource (script, reference doc, asset) from a skill that was previously activated via load_skill.",
        parameters: {
          type: "object",
          properties: {
            skill: {
              type: "string",
              description: "Name of the skill that owns the resource.",
              enum: skillNamesWithResources,
            },
            path: {
              type: "string",
              description: "Relative path to the resource inside the skill (one level deep).",
            },
          },
          required: ["skill", "path"],
        },
      },
    });
  }
  return {
    uuid: SKILL_PLUGIN_UUID,
    id: SKILL_RUNTIME_ID,
    title: "Skills",
    overviewMarkdown: "Loads instructions and resources from installed Agent Skills.",
    isServerPlugin: false,
    system: true,
    internalPlugin: true,
    hideUsageInUserConversation: true,
    userSettings: [],
    pluginFunctions,
  };
};

export const buildSkillsPrompt = (skillPlugins: Plugin[]) => {
  if (!Array.isArray(skillPlugins) || skillPlugins.length === 0) return "";
  const skillTags = skillPlugins
    .map((skillPlugin) => {
      const name = skillPlugin?.skill?.name;
      const description = String(skillPlugin?.skill?.description || "")
        .replace(/\s+/g, " ")
        .trim();
      return name && description
        ? `<skill name="${String(name || "")
            .replace(/&/g, "&amp;")
            .replace(/"/g, "&quot;")}">${description}</skill>`
        : null;
    })
    .filter(Boolean);
  return skillTags.length === 0
    ? ""
    : [
        "<SKILLS>",
        'You have access to one or more "skills" — bundled procedural knowledge for\nspecific tasks. Skills are loaded on demand via the `load_skill` tool. When\na user request matches a skill\'s description below, call `load_skill` with\nits `name`. After loading, follow the returned instructions; if they\nreference resource files, use `read_skill_resource` to fetch them.\n\nDo not load skills that are not relevant to the current request. Each skill\nloads at most once per conversation.',
        "",
        "<available_skills>",
        ...skillTags,
        "</available_skills>",
        "</SKILLS>",
      ].join("\n");
};

export const MAX_ENABLED_SKILLS = 50;
export const AGENT_UUID_NAMESPACE = "8c5c66b1-b77e-4221-9641-df7d24b94763";
export const SKILLS_PLUGIN = {
  uuid: SKILL_PLUGIN_UUID,
  id: SKILL_RUNTIME_ID,
  title: "Skills",
  internalPlugin: true,
  userSettings: [],
  pluginFunctions: [
    {
      id: "fn_load_skill",
      name: "Load skill",
      openaiSpec: {
        name: LOAD_SKILL_FUNCTION,
      },
    },
    {
      id: "fn_read_skill_resource",
      name: "Read skill resource",
      openaiSpec: {
        name: READ_SKILL_RESOURCE_FUNCTION,
      },
    },
  ],
};
