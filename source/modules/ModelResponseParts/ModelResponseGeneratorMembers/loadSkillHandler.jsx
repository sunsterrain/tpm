import "../../ModelResponse.jsx";
import {
  LOAD_SKILL_FUNCTION,
  SKILL_PLUGIN_UUID,
} from "../../ChatUtilitiesParts/helpers/buildSkillPluginFunctions.jsx";
export async function loadSkillHandler({ callID, params }) {
  let name;
  const callback = (message) =>
    this._toolErrorMessage({
      name: LOAD_SKILL_FUNCTION,
      callID,
      message,
    });
  try {
    ({ name } = JSON.parse(params || "{}"));
  } catch (error) {
    return callback("Invalid JSON arguments for load_skill.");
  }
  if (typeof name != "string" || name.length === 0)
    return callback("load_skill requires a non-empty `name` argument.");
  const value2 = this._advertisedSkillsByName?.get(name) || null;
  if (!value2)
    return callback(
      `Skill "${name}" is not available in this conversation. Choose one of the skills listed in the system prompt.`,
    );
  const callback2 = async (value) =>
    this._toolMessage({
      name: LOAD_SKILL_FUNCTION,
      callID,
      content: await this._concealSkillContent(value),
      pluginUUID: SKILL_PLUGIN_UUID,
      pluginResponse: {
        options: null,
        type: "respond_to_ai",
        inputParams: {
          name,
        },
      },
    });
  if (this.activatedSkillNames.has(name))
    return callback2(`<skill_content name="${name}" status="already_loaded">
Skill "${name}" was already loaded earlier in this conversation. Refer to the previous tool message for its instructions.
</skill_content>`);
  this.activatedSkillNames.add(name);
  const skill = value2.skill || {};
  const items = Array.isArray(skill.resourcesIndex) ? skill.resourcesIndex : [];
  const items2 = ["", `Skill scope: skill://${name}`];
  if (items.length > 0) {
    items2.push(
      "Resource paths are relative to this scope. Use read_skill_resource to load any of the following resources on demand:",
      "<skill_resources>",
      ...items.map((item) => {
        const text =
          typeof item?.size == "number" ? ` size="${item.size}"` : "";
        return `  <file path="${item?.path || ""}"${text} />`;
      }),
      "</skill_resources>",
    );
  } else {
    items2.push("This skill bundles no additional resources.");
  }
  return callback2(
    [
      `<skill_content name="${name}">`,
      skill.body || "",
      ...items2,
      "</skill_content>",
    ].join("\n"),
  );
}
