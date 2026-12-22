import { format } from "date-fns";
import {
  defaultSystemPrompt,
  ChatUtilitiesView2,
  ChatUtilitiesView,
  getTrainingDataQuery,
} from "../ChatUtilities.jsx";
import { resolveVariableDefaults } from "../Toolbox.jsx";
import { MemoryCommandRuntimeApi as MemoryCommandRuntimeApiImport } from "../agents/MemoryCommandRuntime.jsx";
import { buildMemoryScopesPrompt } from "../agents/MemoryCommandRuntime.jsx";
import { buildAttachmentsPrompt } from "../attachments/AttachmentPromptFormatter.jsx";
import { ATTACHMENTS_PLUGIN } from "../state/ApplicationConstants.jsx";
import { parseAttachmentWithCache } from "../attachments/AttachmentTextExtraction.jsx";
import { filterSkillPlugins, buildSkillsPrompt } from "../ChatUtilities.jsx";
MemoryCommandRuntimeApiImport;
let SystemInstructionBuilderView = async (
  value = defaultSystemPrompt,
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
  let helper = async (value2) => {
      let { rawText } = await parseAttachmentWithCache(value2, {
        cacheController,
        blobStorageController,
      });
      return rawText
        ? {
            ...value2,
            text: rawText,
          }
        : value2;
    },
    text = "";
  text = character?.overrideSystemInstruction ? "" : value;
  let settings = currentProject?.settings;
  if (currentProject) {
    let value2;
    settings?.dynamicContextEndpoints?.length &&
      (value2 = await dynamicContextManager.run({
        source: {
          type: "project",
          name: currentProject.title,
          id: currentProject.id,
        },
        endpoints: settings.dynamicContextEndpoints,
        variables: {
          ...(contextVariables || {}),
        },
      }));
    let items = settings?.files?.length
      ? await Promise.all(settings?.files?.map(helper))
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
      ...(value2 ? [value2] : []),
      "</PROJECT_SPECIFIC_CONTEXT>",
      "",
    ].join("\n");
  }
  character?.instruction &&
    (text += [
      "\n",
      `<ASSISTANT_PROFILE name="${character?.title}">`,
      "<INSTRUCTION>",
      character.instruction,
      "</INSTRUCTION>\n</ASSISTANT_PROFILE>\n",
    ].join("\n"));
  character?.dynamicContextEndpoints?.length &&
    (text += await dynamicContextManager.run({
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
    }));
  if (character?.trainingFiles?.length) {
    let value2 = await Promise.all(character.trainingFiles.map(helper));
    text += ChatUtilitiesView2(value2 || []);
  }
  (currentProfile?.information || currentProfile?.customInstruction) &&
    (text += ["\n", ChatUtilitiesView(currentProfile), ""].join("\n"));
  if (plugins?.length) {
    let filtered = plugins.filter(
      (plugin) => plugin.dynamicContextEndpoints?.length,
    );
    text += (
      await Promise.all(
        filtered.map(async (item) => {
          let options = {};
          if (getPluginSettingValuesByUUID)
            try {
              let pluginSettingValuesByUUID =
                await getPluginSettingValuesByUUID(item.uuid);
              options = resolveVariableDefaults(
                pluginSettingValuesByUUID,
                item.userSettings || [],
              );
            } catch (error) {
              console.error("Failed to get plugin setting values", error);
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
  let list = filterSkillPlugins(plugins);
  if (list.length > 0) {
    let skillsPrompt = buildSkillsPrompt(list);
    skillsPrompt && (text += ["\n", skillsPrompt, ""].join("\n"));
  }
  let { tags } = getTrainingDataQuery(character);
  if (
    enableKnowledgeBase &&
    ((text += [
      "\n<KNOWLEDGE_BASE_CONTEXT>",
      await getKnowledgeBaseIndex({
        tags,
      }),
      "</KNOWLEDGE_BASE_CONTEXT>\n",
    ].join("\n")),
    !modelInfo.pluginSupported)
  ) {
    let value2 = contextVariables.lastUserMessage?.substring(0, 1e3) || "";
    text += [
      "",
      `<KNOWLEDGE_BASE_QUERY_RESULT query="${value2}">`,
      await getKnowledgeBaseQueryResult({
        tags,
        query: value2,
      }),
      "</KNOWLEDGE_BASE_QUERY_RESULT>\n",
    ].join("\n");
  }
  if (memoryScopes?.length) {
    let memoryScopesPrompt = buildMemoryScopesPrompt({
      store: memoryStore,
      scopes: memoryScopes,
    });
    memoryScopesPrompt && (text += ["", memoryScopesPrompt, ""].join("\n"));
  }
  if (modelInfo?.pluginSupported) {
    let attachmentsPrompt = buildAttachmentsPrompt({
      attachments: chatAttachments,
      isAttachmentCmdAvailable: !!plugins?.some(
        (plugin) => plugin?.uuid === ATTACHMENTS_PLUGIN.uuid,
      ),
    });
    attachmentsPrompt && (text += ["", attachmentsPrompt, ""].join("\n"));
  }
  (modelInfo?.reasoningSupported || modelInfo?.thinkingSupported) &&
    (modelInfo.apiType === "openai" ||
      modelInfo.apiType === "openai-response-api") &&
    modelInfo.modelID?.startsWith("o") &&
    (text += "\n\n`Formating re-enabled`\n\n");
  enableEnhancedRendering &&
    (text +=
      "\n<RENDERING_CAPABILITIES>\nThe app renders Mermaid diagrams. When a diagram would help explain your answer, use a fenced code block labeled mermaid (```mermaid) containing the diagram source.\n</RENDERING_CAPABILITIES>\n");
  let date = new Date();
  if (timezoneOffset !== undefined) {
    let value2 = date.getTimezoneOffset();
    date.setTime(date.getTime() + (value2 - timezoneOffset) * 6e4);
  }
  return {
    role: "system",
    content: (text = (text || "")
      .replaceAll("{local_date}", format(date, "eee MMM dd yyyy"))
      .replaceAll("{local_time}", format(date, "HH a"))),
  };
};
export { SystemInstructionBuilderView };
