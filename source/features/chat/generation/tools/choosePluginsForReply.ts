import type { Model } from "../../../../shared/types";
import {
  getMemoryScopes,
  createMemoryPlugin,
  getAllowedMemoryScopes,
} from "../../../agents/MemoryCommandRuntime.ts";
import { BLOCK_SOURCE } from "../../../../services/storage/chatStorageHelpers.ts";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
} from "../../../../shared/constants/ApplicationConstants.ts";
import { ATTACHMENTS_PLUGIN } from "../../../attachments/attachmentsPlugin.ts";
import {
  isSkillPlugin,
  MAX_ENABLED_SKILLS,
  buildSkillPluginFunctions,
} from "../../../agents/skills.ts";
import { TOOLBOX_PLUGIN } from "../../../plugins/Toolbox.ts";

/** Picks the plugins the next reply may use, and sets up the skills and memory that go with them. Reports an error and returns null when too many skills are on. */
export async function choosePluginsForReply(
  generator: any,
  {
    requestedPlugins,
    effectiveAgent,
    effectiveModelInfo,
    isKnowledgeBaseActive,
    memorySettings,
    project,
  }: {
    requestedPlugins: any;
    effectiveAgent: any;
    effectiveModelInfo: Model;
    isKnowledgeBaseActive: boolean;
    memorySettings: any;
    project: any;
  },
) {
  const availablePlugins = effectiveModelInfo.pluginSupported
    ? effectiveAgent?.isEnforceAssignedPlugins
      ? await Promise.all(
          Object.values(effectiveAgent.assignedPlugins)
            .filter(Boolean)
            .map(async (item: any) =>
              item.uuid
                ? await generator.getPluginByUUID(item.uuid)
                : await generator.getPluginByFunctionName(item.id),
            ),
        )
      : requestedPlugins
    : [];
  const skillPlugins = availablePlugins.filter(Boolean).filter(isSkillPlugin);
  if (skillPlugins.length > MAX_ENABLED_SKILLS) {
    generator._sendEvent("error", {
      code: "skills_limit_exceeded",
      message: `Too many skills enabled in this chat (${skillPlugins.length}/${MAX_ENABLED_SKILLS}). Please disable some skills in the Plugins panel before sending another message.`,
    });
    return null;
  }
  generator._advertisedSkillsByName = new Map(
    skillPlugins.map((item: any) => [item.skill?.name, item]),
  );
  const memoryScopes =
    effectiveModelInfo.pluginSupported && memorySettings && generator.getMemoriesByEntity
      ? getMemoryScopes({
          memorySettings,
          character: effectiveAgent,
          project,
        })
      : [];
  const previousAgentScope = generator._memoryScopes.find(
    ({ scope }: { scope: any }) => scope === "agent",
  );
  const agentScope = memoryScopes.find(({ scope }) => scope === "agent");
  if (previousAgentScope?.entityID !== agentScope?.entityID) {
    generator._memoryStore = null;
  }
  generator._memoryScopes = memoryScopes;
  generator._memoryAllowedScopes = getAllowedMemoryScopes(generator._memoryScopes);
  generator._memoryAgentID = effectiveAgent?.id || null;
  const memoryPlugin = generator._memoryScopes.length
    ? createMemoryPlugin({
        allowedScopes: generator._memoryAllowedScopes,
      })
    : null;
  generator._memoryRuntimePlugin = memoryPlugin;
  const availableAttachments = Object.values({
    ...(await generator.getChatAttachmentRegistry?.()),
    ...generator._savedAttachments,
  }).filter((item: any) => item.source?.kind !== BLOCK_SOURCE.INTERNAL);
  const hasToolboxPlugin = availablePlugins.some(
    (availablePlugin: any) => availablePlugin?.uuid === TOOLBOX_PLUGIN.uuid,
  );
  const knowledgeBasePluginUUIDs = [SEARCH_KB_PLUGIN.uuid, READ_KB_DOCUMENT_PLUGIN.uuid];
  const plugins = effectiveModelInfo.pluginSupported
    ? [
        ...availablePlugins.filter(
          (availablePlugin: any) => !knowledgeBasePluginUUIDs.includes(availablePlugin?.uuid),
        ),
        ...(isKnowledgeBaseActive ? [SEARCH_KB_PLUGIN, READ_KB_DOCUMENT_PLUGIN] : []),
        ...(hasToolboxPlugin && availableAttachments.length > 0 ? [ATTACHMENTS_PLUGIN] : []),
        ...(skillPlugins.length > 0 ? [buildSkillPluginFunctions(skillPlugins)] : []),
        ...(memoryPlugin ? [memoryPlugin] : []),
      ].filter(Boolean)
    : [];
  return { plugins, availableAttachments, hasToolboxPlugin };
}
