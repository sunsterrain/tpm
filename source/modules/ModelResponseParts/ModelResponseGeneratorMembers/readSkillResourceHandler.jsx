import "../../ModelResponse.jsx";
import { SKILL_RESOURCE_TYPE } from "../../state/ApplicationConstants.jsx";
import {
  READ_SKILL_RESOURCE_FUNCTION,
  SKILL_PLUGIN_UUID,
} from "../../ChatUtilitiesParts/helpers/buildSkillPluginFunctions.jsx";
export async function readSkillResourceHandler({ callID, params }) {
  let skill;
  let path;
  const returnToolError = (message) =>
    this._toolErrorMessage({
      name: READ_SKILL_RESOURCE_FUNCTION,
      callID,
      message,
    });
  try {
    const parsed = JSON.parse(params || "{}");
    skill = parsed.skill;
    path = parsed.path;
  } catch (error) {
    return returnToolError("Invalid JSON arguments for read_skill_resource.");
  }
  if (typeof skill != "string" || skill.length === 0)
    return returnToolError("read_skill_resource requires a `skill` argument.");
  if (typeof path != "string" || path.length === 0)
    return returnToolError("read_skill_resource requires a `path` argument.");
  const skillPlugin = this._advertisedSkillsByName?.get(skill) || null;
  if (!skillPlugin)
    return returnToolError(
      `Skill "${skill}" is not available in this conversation.`,
    );
  if (!this.activatedSkillNames.has(skill))
    return returnToolError(
      `Skill "${skill}" has not been activated yet. Call load_skill first, then read its resources.`,
    );
  if (!this.loadSkillResource)
    return returnToolError(
      "Skill resource loading is not configured for this context.",
    );
  try {
    await this.loadSkillResource({
      skillPlugin,
      path,
    });
  } catch (error) {
    console.error(`Failed to read skill resource ${skill}/${path}`, error);
    return returnToolError(
      `Failed to read "${path}" from skill "${skill}": ` +
        (error?.message || String(error)),
    );
  }
  return this._toolMessage({
    name: READ_SKILL_RESOURCE_FUNCTION,
    callID,
    content: [
      {
        type: SKILL_RESOURCE_TYPE,
        skillUUID: skillPlugin.uuid,
        skill,
        path,
      },
    ],
    pluginUUID: SKILL_PLUGIN_UUID,
    pluginResponse: {
      options: null,
      type: "respond_to_ai",
      inputParams: {
        skill,
        path,
      },
    },
  });
}
