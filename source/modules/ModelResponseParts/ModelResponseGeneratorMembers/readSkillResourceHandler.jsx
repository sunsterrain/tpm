import "../../ModelResponse.jsx";
import { SKILL_RESOURCE_TYPE } from "../../state/ApplicationConstants.jsx";
import {
  READ_SKILL_RESOURCE_FUNCTION,
  SKILL_PLUGIN_UUID,
} from "../../ChatUtilitiesParts/helpers/buildSkillPluginFunctions.jsx";
export async function readSkillResourceHandler({ callID, params }) {
  let text,
    text2,
    callback = (value) =>
      this._toolErrorMessage({
        name: READ_SKILL_RESOURCE_FUNCTION,
        callID,
        message: value,
      });
  try {
    let parsed = JSON.parse(params || "{}");
    text = parsed.skill;
    text2 = parsed.path;
  } catch (error2) {
    return callback("Invalid JSON arguments for read_skill_resource.");
  }
  if (typeof text != "string" || text.length === 0)
    return callback("read_skill_resource requires a `skill` argument.");
  if (typeof text2 != "string" || text2.length === 0)
    return callback("read_skill_resource requires a `path` argument.");
  let value2 = this._advertisedSkillsByName?.get(text) || null;
  if (!value2)
    return callback(`Skill "${text}" is not available in this conversation.`);
  if (!this.activatedSkillNames.has(text))
    return callback(
      `Skill "${text}" has not been activated yet. Call load_skill first, then read its resources.`,
    );
  if (!this.loadSkillResource)
    return callback(
      "Skill resource loading is not configured for this context.",
    );
  try {
    await this.loadSkillResource({
      skillPlugin: value2,
      path: text2,
    });
  } catch (error2) {
    console.error(`Failed to read skill resource ${text}/${text2}`, error2);
    return callback(
      `Failed to read "${text2}" from skill "${text}": ` +
        (error2?.message || String(error2)),
    );
  }
  return this._toolMessage({
    name: READ_SKILL_RESOURCE_FUNCTION,
    callID,
    content: [
      {
        type: SKILL_RESOURCE_TYPE,
        skillUUID: value2.uuid,
        skill: text,
        path: text2,
      },
    ],
    pluginUUID: SKILL_PLUGIN_UUID,
    pluginResponse: {
      options: null,
      type: "respond_to_ai",
      inputParams: {
        skill: text,
        path: text2,
      },
    },
  });
}
