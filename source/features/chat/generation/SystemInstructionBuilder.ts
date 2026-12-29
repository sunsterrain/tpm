import type { CacheController } from "./generatorTypes.ts";
import type { BlobStorageController } from "./generatorTypes.ts";
import type { UserProfile } from "../../../shared/types";
import type { Agent, Attachment, Model, Plugin } from "../../../shared/types";
import { format } from "date-fns";
import {
  defaultSystemPrompt,
  buildTrainingFilesPrompt,
  buildUserProfilePrompt,
} from "./prompts.ts";
import { getTrainingDataQuery } from "../../knowledge/knowledgeSources.ts";
import { filterSkillPlugins, buildSkillsPrompt } from "../../agents/skills.ts";
import { resolveVariableDefaults } from "../../plugins/Toolbox.ts";
import { buildMemoryScopesPrompt } from "../../agents/MemoryCommandRuntime.ts";
import { buildAttachmentsPrompt } from "../../attachments/AttachmentPromptFormatter.ts";
import { ATTACHMENTS_PLUGIN } from "../../attachments/attachmentsPlugin.ts";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.ts";

export const SystemInstructionBuilderView = async (
  systemPrompt = defaultSystemPrompt,
  {
    character,
    currentProject,
    currentProfile,
    contextVariables,
    plugins,
    dynamicContextManager,
    modelInfo,
    enableKnowledgeBase,
    getKnowledgeBaseIndex,
    getKnowledgeBaseQueryResult,
    memoryStore,
    memoryScopes,
    chatAttachments,
    cacheController,
    blobStorageController,
    getPluginSettingValuesByUUID,
    timezoneOffset,
    enableEnhancedRendering = true,
  }: {
    character?: Agent;
    currentProject?: any;
    currentProfile?: UserProfile;
    contextVariables?: Record<string, any>;
    plugins?: Plugin[];
    dynamicContextManager?: any;
    modelInfo?: Model;
    enableKnowledgeBase?: boolean;
    getKnowledgeBaseIndex?: (...args: any[]) => any;
    getKnowledgeBaseQueryResult?: (...args: any[]) => any;
    memoryStore?: any[];
    memoryScopes?: string[];
    chatAttachments?: any;
    cacheController?: CacheController;
    blobStorageController?: BlobStorageController;
    getPluginSettingValuesByUUID?: (uuid: string) => any;
    timezoneOffset?: any;
    enableEnhancedRendering?: boolean;
  } = {},
) => {
  const getAttachment: any = async (attachment: Attachment) => {
    const { rawText } = await parseAttachmentWithCache(attachment, {
      cacheController,
      blobStorageController,
    });
    return rawText
      ? {
          ...attachment,
          text: rawText,
        }
      : attachment;
  };
  let instruction = "";
  instruction = character?.overrideSystemInstruction ? "" : systemPrompt;
  const settings = currentProject?.settings;
  if (currentProject) {
    let projectContext;
    if (settings?.dynamicContextEndpoints?.length) {
      projectContext = await dynamicContextManager.run({
        source: {
          type: "project",
          name: currentProject.title,
          id: currentProject.id,
        },
        endpoints: settings.dynamicContextEndpoints,
        variables: {
          ...(contextVariables || {}),
        },
      });
    }
    const trainingFiles = settings?.files?.length
      ? await Promise.all(settings?.files?.map(getAttachment))
      : [];
    instruction += [
      "",
      "",
      `<PROJECT_SPECIFIC_CONTEXT projectName="${currentProject?.title || ""}">`,
      "<INSTRUCTIONS>",
      settings?.systemMessage || "(No instruction provided for this project)",
      "</INSTRUCTIONS>",
      ...(trainingFiles?.length
        ? [
            "<FILES>",
            ...trainingFiles.map(
              (item) => `<FILE_CONTENT name="${item.metadata?.name}">${item.text}</FILE_CONTENT>`,
            ),
            "</FILES>",
          ]
        : []),
      ...(projectContext ? [projectContext] : []),
      "</PROJECT_SPECIFIC_CONTEXT>",
      "",
    ].join("\n");
  }
  if (character?.instruction) {
    instruction += [
      "\n",
      `<ASSISTANT_PROFILE name="${character?.title}">`,
      "<INSTRUCTION>",
      character.instruction,
      "</INSTRUCTION>\n</ASSISTANT_PROFILE>\n",
    ].join("\n");
  }
  if (character?.dynamicContextEndpoints?.length) {
    instruction += await dynamicContextManager.run({
      source: {
        type: "agent",
        name: character.title,
        id: character.id,
      },
      endpoints: character.dynamicContextEndpoints,
      variables: {
        ...(contextVariables || {}),
        characterID: character.id,
      },
    });
  }
  if (character?.trainingFiles?.length) {
    const trainingAttachments = await Promise.all(character.trainingFiles.map(getAttachment));
    instruction += buildTrainingFilesPrompt(trainingAttachments || []);
  }
  if (currentProfile?.information || currentProfile?.customInstruction) {
    instruction += ["\n", buildUserProfilePrompt(currentProfile), ""].join("\n");
  }
  if (plugins?.length) {
    const matchingPlugins = plugins.filter(
      (plugin: Plugin) => plugin.dynamicContextEndpoints?.length,
    );
    instruction += (
      await Promise.all(
        matchingPlugins.map(async (item) => {
          let pluginSettings: Record<string, any> = {};
          if (getPluginSettingValuesByUUID) {
            try {
              const pluginSettingValuesByUUID = await getPluginSettingValuesByUUID(item.uuid);
              pluginSettings = resolveVariableDefaults(
                pluginSettingValuesByUUID,
                item.userSettings || [],
              );
            } catch (error) {
              console.error("Failed to get plugin setting values", error);
            }
          }
          return {
            name: item.title,
            context: await dynamicContextManager.run({
              source: {
                type: "plugin",
                name: item.title,
                id: item.uuid,
              },
              endpoints: item.dynamicContextEndpoints,
              variables: {
                ...(contextVariables || {}),
                ...(pluginSettings || {}),
              },
            }),
          };
        }),
      )
    )
      .map((item) =>
        ["\n", `<PLUGIN_CONTEXT name="${item.name}">`, item.context, "</PLUGIN_CONTEXT>\n"].join(
          "\n",
        ),
      )
      .join("\n");
  }
  const skillPlugins = filterSkillPlugins(plugins!);
  if (skillPlugins.length > 0) {
    const skillsPrompt = buildSkillsPrompt(skillPlugins);
    if (skillsPrompt) {
      instruction += ["\n", skillsPrompt, ""].join("\n");
    }
  }
  const { tags } = getTrainingDataQuery(character!);
  if (enableKnowledgeBase) {
    instruction += [
      "\n<KNOWLEDGE_BASE_CONTEXT>",
      await getKnowledgeBaseIndex!({
        tags,
      }),
      "</KNOWLEDGE_BASE_CONTEXT>\n",
    ].join("\n");
    if (!modelInfo!.pluginSupported) {
      const lastUserMessage = contextVariables!.lastUserMessage?.substring(0, 1000) || "";
      instruction += [
        "",
        `<KNOWLEDGE_BASE_QUERY_RESULT query="${lastUserMessage}">`,
        await getKnowledgeBaseQueryResult!({
          tags,
          query: lastUserMessage,
        }),
        "</KNOWLEDGE_BASE_QUERY_RESULT>\n",
      ].join("\n");
    }
  }
  if (memoryScopes?.length) {
    const memoryScopesPrompt = buildMemoryScopesPrompt({
      store: memoryStore,
      scopes: memoryScopes,
    });
    if (memoryScopesPrompt) {
      instruction += ["", memoryScopesPrompt, ""].join("\n");
    }
  }
  if (modelInfo?.pluginSupported) {
    const attachmentsPrompt = buildAttachmentsPrompt({
      attachments: chatAttachments,
      isAttachmentCmdAvailable: !!plugins?.some(
        (plugin: Plugin) => plugin?.uuid === ATTACHMENTS_PLUGIN.uuid,
      ),
    });
    if (attachmentsPrompt) {
      instruction += ["", attachmentsPrompt, ""].join("\n");
    }
  }
  if (
    (modelInfo?.reasoningSupported || modelInfo?.thinkingSupported) &&
    (modelInfo.apiType === "openai" || modelInfo.apiType === "openai-response-api") &&
    modelInfo.modelID?.startsWith("o")
  ) {
    instruction += "\n\n`Formating re-enabled`\n\n";
  }
  if (enableEnhancedRendering) {
    instruction +=
      "\n<RENDERING_CAPABILITIES>\nThe app renders Mermaid diagrams. When a diagram would help explain your answer, use a fenced code block labeled mermaid (```mermaid) containing the diagram source.\n</RENDERING_CAPABILITIES>\n";
  }
  const date = new Date();
  if (timezoneOffset !== undefined) {
    const currentTimezoneOffset = date.getTimezoneOffset();
    date.setTime(date.getTime() + (currentTimezoneOffset - timezoneOffset) * 60_000);
  }
  instruction = (instruction || "")
    .replaceAll("{local_date}", format(date, "eee MMM dd yyyy"))
    .replaceAll("{local_time}", format(date, "HH a"));
  return {
    role: "system",
    content: instruction,
  };
};
