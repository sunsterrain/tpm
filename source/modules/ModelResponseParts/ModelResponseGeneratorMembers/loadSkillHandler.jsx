import "../../ModelResponse.jsx";
import {
  LOAD_SKILL_FUNCTION,
  SKILL_PLUGIN_UUID,
} from "../../ChatUtilitiesParts/helpers/buildSkillPluginFunctions.jsx";
export async function loadSkillHandler({ callID, params }) {
  let name;
  const returnToolError = (message) =>
    this._toolErrorMessage({
      name: LOAD_SKILL_FUNCTION,
      callID,
      message,
    });
  try {
    ({ name } = JSON.parse(params || "{}"));
  } catch (error) {
    return returnToolError("Invalid JSON arguments for load_skill.");
  }
  if (typeof name != "string" || name.length === 0)
    return returnToolError("load_skill requires a non-empty `name` argument.");
  const skillPlugin = this._advertisedSkillsByName?.get(name) || null;
  if (!skillPlugin)
    return returnToolError(
      `Skill "${name}" is not available in this conversation. Choose one of the skills listed in the system prompt.`,
    );
  const returnToolMessage = async (content) =>
    this._toolMessage({
      name: LOAD_SKILL_FUNCTION,
      callID,
      content: await this._concealSkillContent(content),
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
    return returnToolMessage(`<skill_content name="${name}" status="already_loaded">
Skill "${name}" was already loaded earlier in this conversation. Refer to the previous tool message for its instructions.
</skill_content>`);
  this.activatedSkillNames.add(name);
  const skill = skillPlugin.skill || {};
  const items = Array.isArray(skill.resourcesIndex) ? skill.resourcesIndex : [];
  const resourceLines = ["", `Skill scope: skill://${name}`];
  if (items.length > 0) {
    resourceLines.push(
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
    resourceLines.push("This skill bundles no additional resources.");
  }
  return returnToolMessage(
    [
      `<skill_content name="${name}">`,
      skill.body || "",
      ...resourceLines,
      "</skill_content>",
    ].join("\n"),
  );
}
