import * as DateFnsPackage from "date-fns";
const DateFnsImport = {
  f: DateFnsPackage["format"]
};
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { ToolboxSection5 as ToolboxSection5Import } from "../Toolbox.jsx";
import { MemoryCommandRuntimeApi as MemoryCommandRuntimeApiImport } from "../agents/MemoryCommandRuntime.jsx";
import { MemoryCommandRuntimeSection2 as MemoryCommandRuntimeSection2Import } from "../agents/MemoryCommandRuntime.jsx";
import { AttachmentPromptFormatterApi as AttachmentPromptFormatterApiImport } from "../attachments/AttachmentPromptFormatter.jsx";
import { ApplicationConstantsApi as ApplicationConstantsApiImport } from "../state/ApplicationConstants.jsx";
import { AttachmentTextExtractionApi as AttachmentTextExtractionApiImport } from "../attachments/AttachmentTextExtraction.jsx";
import { ChatUtilitiesSection1 as ChatUtilitiesSection1Import } from "../ChatUtilities.jsx";
let SystemInstructionBuilderApi;
var DateFns = DateFnsImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport,
  ToolboxSection5 = ToolboxSection5Import;
MemoryCommandRuntimeApiImport;
var MemoryCommandRuntimeSection2 = MemoryCommandRuntimeSection2Import,
  AttachmentPromptFormatterApi = AttachmentPromptFormatterApiImport,
  ApplicationConstantsApi = ApplicationConstantsApiImport,
  AttachmentTextExtractionApi = AttachmentTextExtractionApiImport,
  ChatUtilitiesSection1 = ChatUtilitiesSection1Import;
let SystemInstructionBuilderView = async (o = ChatUtilitiesApi.defaultSystemPrompt, {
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
  enableEnhancedRendering = true
} = {}) => {
  let R = async o => {
      let {
        rawText
      } = await (0, AttachmentTextExtractionApi.parseAttachmentWithCache)(o, {
        cacheController,
        blobStorageController
      });
      return rawText ? {
        ...o,
        text: rawText
      } : o;
    },
    M = "";
  M = character?.overrideSystemInstruction ? "" : o;
  let U = currentProject?.settings;
  if (currentProject) {
    let o;
    U?.dynamicContextEndpoints?.length && (o = await dynamicContextManager.run({
      source: {
        type: "project",
        name: currentProject.title,
        id: currentProject.id
      },
      endpoints: U.dynamicContextEndpoints,
      variables: {
        ...(contextVariables || {})
      }
    }));
    let s = U?.files?.length ? await Promise.all(U?.files?.map(R)) : [];
    M += ["", "", `<PROJECT_SPECIFIC_CONTEXT projectName="${currentProject?.title || ""}">`, "<INSTRUCTIONS>", U?.systemMessage || "(No instruction provided for this project)", "</INSTRUCTIONS>", ...(s?.length ? ["<FILES>", ...s.map(o => `<FILE_CONTENT name="${o.metadata?.name}">${o.text}</FILE_CONTENT>`), "</FILES>"] : []), ...(o ? [o] : []), "</PROJECT_SPECIFIC_CONTEXT>", ""].join("\n");
  }
  if (character?.instruction && (M += ["\n", `<ASSISTANT_PROFILE name="${character?.title}">`, "<INSTRUCTION>", character.instruction, "</INSTRUCTION>\n</ASSISTANT_PROFILE>\n"].join("\n")), character?.dynamicContextEndpoints?.length && (M += await dynamicContextManager.run({
    source: {
      type: "agent",
      name: character.title,
      id: character.id
    },
    endpoints: character.dynamicContextEndpoints,
    variables: {
      ...(contextVariables || {}),
      characterID: character.id
    }
  })), character?.trainingFiles?.length) {
    let o = await Promise.all(character.trainingFiles.map(R));
    M += (0, ChatUtilitiesApi.e9)(o || []);
  }
  if ((currentProfile?.information || currentProfile?.customInstruction) && (M += ["\n", (0, ChatUtilitiesApi.Lr)(currentProfile), ""].join("\n")), plugins?.length) {
    let o = plugins.filter(o => o.dynamicContextEndpoints?.length);
    M += (await Promise.all(o.map(async o => {
      let s = {};
      if (getPluginSettingValuesByUUID) try {
        let l = await getPluginSettingValuesByUUID(o.uuid);
        s = (0, ToolboxSection5.M)(l, o.userSettings || []);
      } catch (error) {
        console.error("Failed to get plugin setting values", error);
      }
      return {
        name: o.title,
        context: await dynamicContextManager.run({
          source: {
            type: "plugin",
            name: o.title,
            id: o.uuid
          },
          endpoints: o.dynamicContextEndpoints,
          variables: {
            ...(contextVariables || {}),
            ...(s || {})
          }
        })
      };
    }))).map(o => ["\n", `<PLUGIN_CONTEXT name="${o.name}">`, o.context, "</PLUGIN_CONTEXT>\n"].join("\n")).join("\n");
  }
  let N = (0, ChatUtilitiesSection1.A)(plugins);
  if (N.length > 0) {
    let o = (0, ChatUtilitiesSection1.O)(N);
    o && (M += ["\n", o, ""].join("\n"));
  }
  let {
    tags
  } = (0, ChatUtilitiesApi.Xl)(character);
  if (enableKnowledgeBase && (M += ["\n<KNOWLEDGE_BASE_CONTEXT>", await getKnowledgeBaseIndex({
    tags
  }), "</KNOWLEDGE_BASE_CONTEXT>\n"].join("\n"), !modelInfo.pluginSupported)) {
    let o = contextVariables.lastUserMessage?.substring(0, 1e3) || "";
    M += ["", `<KNOWLEDGE_BASE_QUERY_RESULT query="${o}">`, await getKnowledgeBaseQueryResult({
      tags,
      query: o
    }), "</KNOWLEDGE_BASE_QUERY_RESULT>\n"].join("\n");
  }
  if (memoryScopes?.length) {
    let o = (0, MemoryCommandRuntimeSection2.n)({
      store: memoryStore,
      scopes: memoryScopes
    });
    o && (M += ["", o, ""].join("\n"));
  }
  if (modelInfo?.pluginSupported) {
    let o = (0, AttachmentPromptFormatterApi.Y)({
      attachments: chatAttachments,
      isAttachmentCmdAvailable: !!plugins?.some(o => o?.uuid === ApplicationConstantsApi.H.uuid)
    });
    o && (M += ["", o, ""].join("\n"));
  }
  (modelInfo?.reasoningSupported || modelInfo?.thinkingSupported) && ("openai" === modelInfo.apiType || "openai-response-api" === modelInfo.apiType) && modelInfo.modelID?.startsWith("o") && (M += "\n\n`Formating re-enabled`\n\n"), enableEnhancedRendering && (M += "\n<RENDERING_CAPABILITIES>\nThe app renders Mermaid diagrams. When a diagram would help explain your answer, use a fenced code block labeled mermaid (```mermaid) containing the diagram source.\n</RENDERING_CAPABILITIES>\n");
  let date = new Date();
  if (void 0 !== timezoneOffset) {
    let o = date.getTimezoneOffset();
    date.setTime(date.getTime() + (o - timezoneOffset) * 6e4);
  }
  return {
    role: "system",
    content: M = (M || "").replaceAll("{local_date}", (0, DateFns.f)(date, "eee MMM dd yyyy")).replaceAll("{local_time}", (0, DateFns.f)(date, "HH a"))
  };
};
SystemInstructionBuilderApi = {
  f: SystemInstructionBuilderView
};
export { SystemInstructionBuilderApi };
