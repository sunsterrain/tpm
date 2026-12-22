export let SKILL_RUNTIME_ID = "tm_skill_runtime";
let SKILL_PLUGIN_UUID = "00000000-0000-4000-8000-0000000000sk";
export { SKILL_PLUGIN_UUID };
let LOAD_SKILL_FUNCTION = "load_skill";
export { LOAD_SKILL_FUNCTION };
let READ_SKILL_RESOURCE_FUNCTION = "read_skill_resource";
export { READ_SKILL_RESOURCE_FUNCTION };
let callback3 = (value2) =>
  (value2 || [])
    .map((item) => item?.skill?.name)
    .filter((item) => typeof item == "string" && item.length > 0);
let helper2 = (value2) =>
  Array.isArray(value2?.skill?.resourcesIndex) &&
  value2.skill.resourcesIndex.length > 0;
export const buildSkillPluginFunctions = (value2) => {
  if (!Array.isArray(value2) || value2.length === 0) return null;
  let callback3Result = callback3(value2),
    list = callback3(value2.filter(helper2)),
    items = [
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
                enum: callback3Result,
              },
            },
            required: ["name"],
          },
        },
      },
    ];
  list.length > 0 &&
    items.push({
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
              enum: list,
            },
            path: {
              type: "string",
              description:
                "Relative path to the resource inside the skill (one level deep).",
            },
          },
          required: ["skill", "path"],
        },
      },
    });
  return {
    uuid: SKILL_PLUGIN_UUID,
    id: SKILL_RUNTIME_ID,
    title: "Skills",
    overviewMarkdown:
      "Loads instructions and resources from installed Agent Skills.",
    isServerPlugin: false,
    system: true,
    internalPlugin: true,
    hideUsageInUserConversation: true,
    userSettings: [],
    pluginFunctions: items,
  };
};
