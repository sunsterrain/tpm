import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import type { Message } from "../../../../shared/types";
import { SKILL_RESOURCE_TYPE } from "../../../../shared/constants/ApplicationConstants.ts";
import { READ_SKILL_RESOURCE_FUNCTION, SKILL_PLUGIN_UUID } from "../../../agents/skills.ts";

export async function readSkillResourceHandler(
  generator: ModelResponseGenerator,
  { callID, params }: { callID: string; params: string },
) {
  let skill;
  let path;
  const returnToolError = (message: string) =>
    generator._toolErrorMessage({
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
  const skillPlugin = generator._advertisedSkillsByName?.get(skill) || null;
  if (!skillPlugin)
    return returnToolError(`Skill "${skill}" is not available in this conversation.`);
  if (!generator.activatedSkillNames.has(skill))
    return returnToolError(
      `Skill "${skill}" has not been activated yet. Call load_skill first, then read its resources.`,
    );
  if (!generator.loadSkillResource)
    return returnToolError("Skill resource loading is not configured for this context.");
  try {
    await generator.loadSkillResource({
      skillPlugin,
      path,
    });
  } catch (error: any) {
    console.error(`Failed to read skill resource ${skill}/${path}`, error);
    return returnToolError(
      `Failed to read "${path}" from skill "${skill}": ` + (error?.message || String(error)),
    );
  }
  return generator._toolMessage({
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
