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
  o = defaultSystemPrompt,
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
  let R = async (o) => {
      let { rawText } = await parseAttachmentWithCache(o, {
        cacheController,
        blobStorageController,
      });
      return rawText
        ? {
            ...o,
            text: rawText,
          }
        : o;
    },
    M = "";
  M = character?.overrideSystemInstruction ? "" : o;
  let U = currentProject?.settings;
  if (currentProject) {
    let o;
    U?.dynamicContextEndpoints?.length &&
      (o = await dynamicContextManager.run({
        source: {
          type: "project",
          name: currentProject.title,
          id: currentProject.id,
        },
        endpoints: U.dynamicContextEndpoints,
        variables: {
          ...(contextVariables || {}),
        },
      }));
    let s = U?.files?.length ? await Promise.all(U?.files?.map(R)) : [];
    M += [
      "",
      "",
      `<PROJECT_SPECIFIC_CONTEXT projectName="${currentProject?.title || ""}">`,
      "<INSTRUCTIONS>",
      U?.systemMessage || "(No instruction provided for this project)",
      "</INSTRUCTIONS>",
      ...(s?.length
        ? [
            "<FILES>",
            ...s.map(
              (o) =>
                `<FILE_CONTENT name="${o.metadata?.name}">${o.text}</FILE_CONTENT>`,
            ),
            "</FILES>",
          ]
        : []),
      ...(o ? [o] : []),
      "</PROJECT_SPECIFIC_CONTEXT>",
      "",
    ].join("\n");
  }
  character?.instruction &&
    (M += [
      "\n",
      `<ASSISTANT_PROFILE name="${character?.title}">`,
      "<INSTRUCTION>",
      character.instruction,
      "</INSTRUCTION>\n</ASSISTANT_PROFILE>\n",
    ].join("\n"));
  character?.dynamicContextEndpoints?.length &&
    (M += await dynamicContextManager.run({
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
    let o = await Promise.all(character.trainingFiles.map(R));
    M += ChatUtilitiesView2(o || []);
  }
  (currentProfile?.information || currentProfile?.customInstruction) &&
    (M += ["\n", ChatUtilitiesView(currentProfile), ""].join("\n"));
  if (plugins?.length) {
    let o = plugins.filter((o) => o.dynamicContextEndpoints?.length);
    M += (
      await Promise.all(
        o.map(async (o) => {
          let s = {};
          if (getPluginSettingValuesByUUID)
            try {
              let l = await getPluginSettingValuesByUUID(o.uuid);
              s = resolveVariableDefaults(l, o.userSettings || []);
            } catch (error) {
              console.error("Failed to get plugin setting values", error);
            }
          return {
            name: o.title,
            context: await dynamicContextManager.run({
              source: {
                type: "plugin",
                name: o.title,
                id: o.uuid,
              },
              endpoints: o.dynamicContextEndpoints,
              variables: {
                ...(contextVariables || {}),
                ...(s || {}),
              },
            }),
          };
        }),
      )
    )
      .map((o) =>
        [
          "\n",
          `<PLUGIN_CONTEXT name="${o.name}">`,
          o.context,
          "</PLUGIN_CONTEXT>\n",
        ].join("\n"),
      )
      .join("\n");
  }
  let N = filterSkillPlugins(plugins);
  if (N.length > 0) {
    let o = buildSkillsPrompt(N);
    o && (M += ["\n", o, ""].join("\n"));
  }
  let { tags } = getTrainingDataQuery(character);
  if (
    enableKnowledgeBase &&
    ((M += [
      "\n<KNOWLEDGE_BASE_CONTEXT>",
      await getKnowledgeBaseIndex({
        tags,
      }),
      "</KNOWLEDGE_BASE_CONTEXT>\n",
    ].join("\n")),
    !modelInfo.pluginSupported)
  ) {
    let o = contextVariables.lastUserMessage?.substring(0, 1e3) || "";
    M += [
      "",
      `<KNOWLEDGE_BASE_QUERY_RESULT query="${o}">`,
      await getKnowledgeBaseQueryResult({
        tags,
        query: o,
      }),
      "</KNOWLEDGE_BASE_QUERY_RESULT>\n",
    ].join("\n");
  }
  if (memoryScopes?.length) {
    let o = buildMemoryScopesPrompt({
      store: memoryStore,
      scopes: memoryScopes,
    });
    o && (M += ["", o, ""].join("\n"));
  }
  if (modelInfo?.pluginSupported) {
    let o = buildAttachmentsPrompt({
      attachments: chatAttachments,
      isAttachmentCmdAvailable: !!plugins?.some(
        (o) => o?.uuid === ATTACHMENTS_PLUGIN.uuid,
      ),
    });
    o && (M += ["", o, ""].join("\n"));
  }
  (modelInfo?.reasoningSupported || modelInfo?.thinkingSupported) &&
    ("openai" === modelInfo.apiType ||
      "openai-response-api" === modelInfo.apiType) &&
    modelInfo.modelID?.startsWith("o") &&
    (M += "\n\n`Formating re-enabled`\n\n");
  enableEnhancedRendering &&
    (M +=
      "\n<RENDERING_CAPABILITIES>\nThe app renders Mermaid diagrams. When a diagram would help explain your answer, use a fenced code block labeled mermaid (```mermaid) containing the diagram source.\n</RENDERING_CAPABILITIES>\n");
  let date = new Date();
  if (void 0 !== timezoneOffset) {
    let o = date.getTimezoneOffset();
    date.setTime(date.getTime() + (o - timezoneOffset) * 6e4);
  }
  return {
    role: "system",
    content: (M = (M || "")
      .replaceAll("{local_date}", format(date, "eee MMM dd yyyy"))
      .replaceAll("{local_time}", format(date, "HH a"))),
  };
};
export { SystemInstructionBuilderView };
