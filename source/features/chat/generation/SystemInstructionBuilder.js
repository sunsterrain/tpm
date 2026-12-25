import { format } from "date-fns";
import {
  defaultSystemPrompt,
  buildTrainingFilesPrompt,
  buildUserProfilePrompt,
} from "./prompts.js";
import { getTrainingDataQuery } from "../../knowledge/knowledgeSources.js";
import { filterSkillPlugins, buildSkillsPrompt } from "../../agents/skills.js";
import { resolveVariableDefaults } from "../../plugins/Toolbox.js";
import { buildMemoryScopesPrompt } from "../../agents/MemoryCommandRuntime.js";
import { buildAttachmentsPrompt } from "../../attachments/AttachmentPromptFormatter.js";
import { ATTACHMENTS_PLUGIN } from "../../../shared/constants/ApplicationConstants.js";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.js";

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
  } = {},
) => {
  const getAttachment = async (attachment) => {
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
  let text = "";
  text = character?.overrideSystemInstruction ? "" : systemPrompt;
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
    const items = settings?.files?.length
      ? await Promise.all(settings?.files?.map(getAttachment))
      : [];
    text += [
      "",
      "",
      `<PROJECT_SPECIFIC_CONTEXT projectName="${currentProject?.title || ""}">`,
      "<INSTRUCTIONS>",
      settings?.systemMessage || "(No instruction provided for this project)",
      "</INSTRUCTIONS>",
      ...(items?.length
        ? [
            "<FILES>",
            ...items.map(
              (item) =>
                `<FILE_CONTENT name="${item.metadata?.name}">${item.text}</FILE_CONTENT>`,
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
    text += [
      "\n",
      `<ASSISTANT_PROFILE name="${character?.title}">`,
      "<INSTRUCTION>",
      character.instruction,
      "</INSTRUCTION>\n</ASSISTANT_PROFILE>\n",
    ].join("\n");
  }
  if (character?.dynamicContextEndpoints?.length) {
    text += await dynamicContextManager.run({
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
    const trainingAttachments = await Promise.all(
      character.trainingFiles.map(getAttachment),
    );
    text += buildTrainingFilesPrompt(trainingAttachments || []);
  }
  if (currentProfile?.information || currentProfile?.customInstruction) {
    text += ["\n", buildUserProfilePrompt(currentProfile), ""].join("\n");
  }
  if (plugins?.length) {
    const filtered = plugins.filter(
      (plugin) => plugin.dynamicContextEndpoints?.length,
    );
    text += (
      await Promise.all(
        filtered.map(async (item) => {
          let options = {};
          if (getPluginSettingValuesByUUID) {
            try {
              const pluginSettingValuesByUUID =
                await getPluginSettingValuesByUUID(item.uuid);
              options = resolveVariableDefaults(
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
                ...(options || {}),
              },
            }),
          };
        }),
      )
    )
      .map((item) =>
        [
          "\n",
          `<PLUGIN_CONTEXT name="${item.name}">`,
          item.context,
          "</PLUGIN_CONTEXT>\n",
        ].join("\n"),
      )
      .join("\n");
  }
  const list = filterSkillPlugins(plugins);
  if (list.length > 0) {
    const skillsPrompt = buildSkillsPrompt(list);
    if (skillsPrompt) {
      text += ["\n", skillsPrompt, ""].join("\n");
    }
  }
  const { tags } = getTrainingDataQuery(character);
  if (enableKnowledgeBase) {
    text += [
      "\n<KNOWLEDGE_BASE_CONTEXT>",
      await getKnowledgeBaseIndex({
        tags,
      }),
      "</KNOWLEDGE_BASE_CONTEXT>\n",
    ].join("\n");
    if (!modelInfo.pluginSupported) {
      const lastUserMessage =
        contextVariables.lastUserMessage?.substring(0, 1e3) || "";
      text += [
        "",
        `<KNOWLEDGE_BASE_QUERY_RESULT query="${lastUserMessage}">`,
        await getKnowledgeBaseQueryResult({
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
      text += ["", memoryScopesPrompt, ""].join("\n");
    }
  }
  if (modelInfo?.pluginSupported) {
    const attachmentsPrompt = buildAttachmentsPrompt({
      attachments: chatAttachments,
      isAttachmentCmdAvailable: !!plugins?.some(
        (plugin) => plugin?.uuid === ATTACHMENTS_PLUGIN.uuid,
      ),
    });
    if (attachmentsPrompt) {
      text += ["", attachmentsPrompt, ""].join("\n");
    }
  }
  if (
    (modelInfo?.reasoningSupported || modelInfo?.thinkingSupported) &&
    (modelInfo.apiType === "openai" ||
      modelInfo.apiType === "openai-response-api") &&
    modelInfo.modelID?.startsWith("o")
  ) {
    text += "\n\n`Formating re-enabled`\n\n";
  }
  if (enableEnhancedRendering) {
    text +=
      "\n<RENDERING_CAPABILITIES>\nThe app renders Mermaid diagrams. When a diagram would help explain your answer, use a fenced code block labeled mermaid (```mermaid) containing the diagram source.\n</RENDERING_CAPABILITIES>\n";
  }
  const date = new Date();
  if (timezoneOffset !== undefined) {
    const timezoneOffset2 = date.getTimezoneOffset();
    date.setTime(date.getTime() + (timezoneOffset2 - timezoneOffset) * 6e4);
  }
  text = (text || "")
    .replaceAll("{local_date}", format(date, "eee MMM dd yyyy"))
    .replaceAll("{local_time}", format(date, "HH a"));
  return {
    role: "system",
    content: text,
  };
};
