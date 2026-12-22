import "../../ModelResponse.jsx";
import {
  LOAD_SKILL_FUNCTION,
  SKILL_PLUGIN_UUID,
} from "../../ChatUtilitiesParts/helpers/buildSkillPluginFunctions.jsx";
export async function loadSkillHandler({ callID, params }) {
  let name,
    callback = (value) =>
      this._toolErrorMessage({
        name: LOAD_SKILL_FUNCTION,
        callID,
        message: value,
      });
  try {
    ({ name } = JSON.parse(params || "{}"));
  } catch (error2) {
    return callback("Invalid JSON arguments for load_skill.");
  }
  if (typeof name != "string" || name.length === 0)
    return callback("load_skill requires a non-empty `name` argument.");
  let value2 = this._advertisedSkillsByName?.get(name) || null;
  if (!value2)
    return callback(
      `Skill "${name}" is not available in this conversation. Choose one of the skills listed in the system prompt.`,
    );
  let callback2 = async (value) =>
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
  let skill = value2.skill || {},
    items = Array.isArray(skill.resourcesIndex) ? skill.resourcesIndex : [],
    items2 = ["", `Skill scope: skill://${name}`];
  items.length > 0
    ? items2.push(
        "Resource paths are relative to this scope. Use read_skill_resource to load any of the following resources on demand:",
        "<skill_resources>",
        ...items.map((item) => {
          let text =
            typeof item?.size == "number" ? ` size="${item.size}"` : "";
          return `  <file path="${item?.path || ""}"${text} />`;
        }),
        "</skill_resources>",
      )
    : items2.push("This skill bundles no additional resources.");
  return callback2(
    [
      `<skill_content name="${name}">`,
      skill.body || "",
      ...items2,
      "</skill_content>",
    ].join("\n"),
  );
}
