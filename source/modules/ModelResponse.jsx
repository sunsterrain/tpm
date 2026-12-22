import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "./chat/ChatRuntimeContext.jsx";
import "./state/ClientCache.jsx";
import { ChatStorageSection8 as ChatStorageSection8Import } from "./ChatStorage.jsx";
import "./state/ServerHostConfigContext.jsx";
import "react";
import { EventEmitterAdapterApi as EventEmitterAdapterApiImport } from "./state/EventEmitterAdapter.jsx";
import "lodash/merge";
import "./providers/GeminiRequestAdapter.jsx";
import "./attachments/AttachmentCommandRuntime.jsx";
import { ToolboxSection6 as ToolboxSection6Import } from "./Toolbox.jsx";
import { PresignedResourceFetchApi as PresignedResourceFetchApiImport } from "./attachments/PresignedResourceFetch.jsx";
import { ToolboxPayloadsSection1 as ToolboxPayloadsSection1Import } from "./ToolboxPayloads.jsx";
import "./plugins/AttachmentParameterUtilities.jsx";
import "./attachments/AttachmentPromptFormatter.jsx";
import "./state/ApplicationConstants.jsx";
import "./chat/SystemInstructionBuilder.jsx";
import "./plugins/DynamicContextManager.jsx";
import "./plugins/McpConnectorClient.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "./state/UuidUtilities.jsx";
import { SharedEnvironmentApi as SharedEnvironmentApiImport } from "./state/SharedEnvironment.jsx";
import { ATTACHMENT_REF_TYPE } from "./chat/AttachmentReferenceResolver.jsx";
import "process";
import { PluginVariableInterpolationApi as PluginVariableInterpolationApiImport } from "./plugins/PluginVariableInterpolation.jsx";
import { PublicNetworkAddressValidationApi as PublicNetworkAddressValidationApiImport } from "./state/PublicNetworkAddressValidation.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "./attachments/AttachmentContentBuilders.jsx";
import "./attachments/FileFormatAndMimeUtilities.jsx";
import "./attachments/TextRangeExtractor.jsx";
import { AttachmentTextExtractionApi as AttachmentTextExtractionApiImport } from "./attachments/AttachmentTextExtraction.jsx";
import { ProviderCatalogApi as ProviderCatalogApiImport } from "./ProviderCatalog.jsx";
import { UsageLimitUtilitiesSection1 as UsageLimitUtilitiesSection1Import } from "./providers/UsageLimitUtilities.jsx";
import { ChatUtilitiesSection1 as ChatUtilitiesSection1Import } from "./ChatUtilities.jsx";
import { MemoryCommandRuntimeApi as MemoryCommandRuntimeApiImport } from "./agents/MemoryCommandRuntime.jsx";
import { MemoryCommandRuntimeSection3 as MemoryCommandRuntimeSection3Import } from "./agents/MemoryCommandRuntime.jsx";
import "@lingui/core";
import "react-hot-toast";
import "./state/EventStreamParser.jsx";
import "js-cookie";
import { getBlobPresignTokens } from "./attachments/SyncBlobPresigning.jsx";
import "./LocalState.jsx";
import { getAppStorage } from "./Storage.jsx";
import "./plugins/InstalledPluginsHook.jsx";
import "./providers/InstalledModelsHook.jsx";
import "./providers/ProviderSettingsHook.jsx";
let sharedWrapper;
var ChatRuntimeContextApiBinding = ChatRuntimeContextApiImport;
var ChatStorageSection8Binding = ChatStorageSection8Import;
var EventEmitterAdapterApiBinding = EventEmitterAdapterApiImport;
var ToolboxSection6Binding = ToolboxSection6Import;
var PresignedResourceFetchApiBinding = PresignedResourceFetchApiImport;
var ToolboxPayloadsSection1Binding = ToolboxPayloadsSection1Import;
import { createDynamicContextManager } from "./ModelResponseParts/DynamicContextManager.jsx";
const DynamicContextManager = createDynamicContextManager();
var UuidUtilitiesApiBinding = UuidUtilitiesApiImport;
var SharedEnvironmentApiBinding = SharedEnvironmentApiImport;
class MCPSessionTerminatedError extends Error {
  constructor(value) {
    super(value);
    this.name = "MCPSessionTerminatedError";
  }
}
class AuthenticationRequiredError extends Error {
  constructor(value, { responseHeaders, responseBodyText }) {
    super(value);
    this.responseHeaders = responseHeaders;
    this.responseBodyText = responseBodyText;
    this.name = "AuthenticationRequiredError";
  }
}
class MCPClientError extends Error {}
import { createMCPClient } from "./ModelResponseParts/MCPClient.jsx";
const MCPClient = createMCPClient();
var PluginVariableInterpolationApiBinding =
  PluginVariableInterpolationApiImport;
var PublicNetworkAddressValidationApiBinding =
  PublicNetworkAddressValidationApiImport;
var ToolboxPayloadsSection1Binding2 = ToolboxPayloadsSection1Binding;
let MAX_SERVER_HTTP_ACTION_RESPONSE_BYTES = 0xa00000;
let readServerResponseTextWithinLimit = async (value2) => {
  if (!value2.body) return "";
  let reader = value2.body.getReader(),
    textDecoder = new TextDecoder(),
    text = "",
    number = 0;
  for (;;) {
    let { done, value } = await reader.read();
    if (done) return text + textDecoder.decode();
    if ((number += value.byteLength) > MAX_SERVER_HTTP_ACTION_RESPONSE_BYTES) {
      reader.cancel().catch(() => {});
      throw Error(
        `The HTTP response is larger than ${MAX_SERVER_HTTP_ACTION_RESPONSE_BYTES} bytes, the limit for a plugin's HTTP action.`,
      );
    }
    text += textDecoder.decode(value, {
      stream: true,
    });
  }
};
let readResponseText = async (value) => await value.text();
import { runHTTPAction } from "./ModelResponseParts/runHTTPAction.jsx";
var PluginVariableInterpolationApiBinding2 =
  PluginVariableInterpolationApiBinding;
var ChatUtilitiesApiBinding = ChatUtilitiesApiImport;
var UuidUtilitiesApiBinding2 = UuidUtilitiesApiBinding;
var AttachmentContentBuildersApiBinding = AttachmentContentBuildersApiImport;
var PublicNetworkAddressValidationApiBinding2 =
  PublicNetworkAddressValidationApiBinding;
let getOAuthAuthorizeURL = ({
  redirectURI,
  scope,
  state,
  responseType,
  clientID,
  authorizationURL,
  prompt,
  accessType,
}) => {
  let uRL = new URL(authorizationURL);
  uRL.searchParams.append("redirect_uri", redirectURI);
  uRL.searchParams.append("scope", scope);
  uRL.searchParams.append("state", state);
  uRL.searchParams.append("response_type", responseType);
  uRL.searchParams.append("client_id", clientID);
  uRL.searchParams.append("prompt", prompt);
  uRL.searchParams.append("access_type", accessType);
  return uRL.toString();
};
import "./ModelResponseParts/refreshOAuthAccessToken.jsx";
import { getPluginOAuthAccessToken } from "./ModelResponseParts/getPluginOAuthAccessToken.jsx";
let REDACTED_PLACEHOLDER = "[REDACTED]";
let SENSITIVE_BODY_KEYS = ["client_secret", "clientSecret"];
let redactBodyObject = (value) => {
  let result = {
    ...value,
  };
  for (let item of SENSITIVE_BODY_KEYS)
    item in result && (result[item] = REDACTED_PLACEHOLDER);
  return result;
};
import { redactRequestBody } from "./ModelResponseParts/redactRequestBody.jsx";
let redactOAuthRequestParams = (object) => {
  if (!object || typeof object != "object") return object;
  let result = {
    ...object,
  };
  if (result.headers && typeof result.headers == "object") {
    let record = {
      ...result.headers,
    };
    for (let item of Object.keys(record)) {
      let lowerCased = item.toLowerCase();
      (lowerCased === "authorization" ||
        lowerCased === "proxy-authorization") &&
        (record[item] = REDACTED_PLACEHOLDER);
    }
    result.headers = record;
  }
  "body" in result && (result.body = redactRequestBody(result.body));
  return result;
};
let getOAuthStorageKey = (value) => `client_oauth_state_${value}`;
import { initiateOAuthAndWaitForCallback } from "./ModelResponseParts/initiateOAuthAndWaitForCallback.jsx";
var AttachmentTextExtractionApiBinding = AttachmentTextExtractionApiImport;
let toPluginAuthRequiredDescriptor = (value) =>
  value
    ? {
        id: value.id,
        uuid: value.uuid,
        title: value.title,
        iconURL: value.iconURL,
        emoji: value.emoji,
        pluginType: value.pluginType,
        authenticationType: value.authenticationType,
        isServerPlugin: !!value.isServerPlugin,
        ...(value.mcpDetails?.generated
          ? {
              mcpDetails: {
                generated: true,
              },
            }
          : {}),
        ...(!value.isServerPlugin && value.oauthConfig
          ? {
              oauthConfig: value.oauthConfig,
            }
          : {}),
      }
    : value;
var ProviderCatalogApiBinding = ProviderCatalogApiImport;
class PollAbortedError extends Error {
  constructor(value) {
    super(value);
    this.name = "PollAbortedError";
  }
}
let wait = (value, element) =>
  new Promise((resolve, reject) => {
    let setTimeoutResult = setTimeout(() => {
        element?.removeEventListener("abort", helper);
        resolve();
      }, value),
      helper = () => {
        clearTimeout(setTimeoutResult);
        reject(new PollAbortedError("Poll aborted during wait"));
      };
    element?.addEventListener("abort", helper, {
      once: true,
    });
  });
import "./ModelResponseParts/pollBackgroundMessage.jsx";
class NoMCPConnectorError extends Error {
  constructor(value) {
    super(value);
    this.name = "NoMCPConnectorError";
  }
}
class MCPConnectionTokenRefreshError extends Error {
  constructor({ message, connectionName, connectionID }) {
    super(message);
    this.name = "MCPConnectionTokenRefreshError";
    this.connectionName = connectionName;
    this.connectionID = connectionID;
  }
}
var UsageLimitUtilitiesSection1Binding = UsageLimitUtilitiesSection1Import;
var AttachmentContentBuildersApiBinding2 = AttachmentContentBuildersApiBinding;
var ChatUtilitiesApiBinding2 = ChatUtilitiesApiBinding;
var ChatUtilitiesSection1Binding = ChatUtilitiesSection1Import;
import "./ModelResponseParts/buildSkillResourceContent.jsx";
var ChatUtilitiesSection1Binding2 = ChatUtilitiesSection1Binding;
var MemoryCommandRuntimeApiBinding = MemoryCommandRuntimeApiImport;
var MemoryCommandRuntimeSection3Binding = MemoryCommandRuntimeSection3Import;
var ChatUtilitiesApiBinding3 = ChatUtilitiesApiBinding;
let estimateFileAttachmentCharacters = (value) => {
  let { metadata = {} } = value;
  return metadata?.characters || metadata?.size || value?.text?.length || 0;
};
let getFileAttachmentsCharacterLength = (value) =>
  value && Array.isArray(value)
    ? value
        .filter(
          (item) =>
            !!item &&
            typeof item == "object" &&
            ["tm_text_file", "tm_blob_file"].includes(item.type),
        )
        .reduce(
          (accumulator, item) =>
            accumulator + estimateFileAttachmentCharacters(item),
          0,
        )
    : 0;
let getLastHumanMessage = (items = []) => {
  let value = items.filter((item) => item.role === "user").slice(-1)[0],
    value2 = (0, ChatUtilitiesApiBinding3.il)(
      (0, ChatUtilitiesApiBinding3.getMessageText)(value?.content),
    );
  return {
    message: value,
    text: value2,
  };
};
let getLastHumanMessageCharacterLength = (value = []) => {
  let { message, text } = getLastHumanMessage(value);
  return (
    (text?.length || 0) + getFileAttachmentsCharacterLength(message?.content)
  );
};
let resolveEffectiveAgentAndModel = async ({
  agent,
  modelInfo,
  lastUserMessage,
  getAgentByID,
  getModelByID,
}) => {
  let inlineCharacterInfo = lastUserMessage?.inlineCharacterInfo,
    value = inlineCharacterInfo
      ? await getAgentByID(inlineCharacterInfo.id)
      : agent,
    value2 = value?.isEnforceDefaultModel
      ? await getModelByID(value.defaultModel)
      : null;
  return {
    effectiveAgent: value,
    effectiveModelInfo: value2 || modelInfo,
    agentEnforcedModelInfo: value2,
  };
};
var ProviderCatalogApiBinding2 = ProviderCatalogApiBinding;
let MODEL_RESPONSE_STREAM_DELTA_VERSION = 1;
function normalizeJSONValue(callback, value) {
  callback &&
    typeof callback.toJSON == "function" &&
    (callback = callback.toJSON(value));
  if (
    callback !== undefined &&
    typeof callback != "function" &&
    typeof callback != "symbol"
  )
    return typeof callback != "number" || Number.isFinite(callback)
      ? callback
      : null;
}
import { diffValues } from "./ModelResponseParts/diffValues.jsx";
import { applyOperation } from "./ModelResponseParts/applyOperation.jsx";
function completesStream({ event: event2, data }) {
  return (
    event2 === "messagesAdded" && data.some((item) => item.role === "assistant")
  );
}
function encodeFinalMessage(value, value2) {
  return value2 === null ||
    value.event !== "messagesAdded" ||
    value.data.length !== 1 ||
    value.data[0].role !== "assistant"
    ? value
    : {
        event: "f",
        data: diffValues({
          previous: value2,
          next: normalizeJSONValue(value.data[0], "0"),
        }),
      };
}
function toModelResponseStreamWireEvent(value) {
  return value.event === "d" || value.event === "f"
    ? [value.event, value.data]
    : value;
}
function createModelResponseStreamEncoder() {
  let value = null;
  return (value2) => {
    if (completesStream(value2)) {
      let encodeFinalMessageResult = encodeFinalMessage(value2, value);
      value = null;
      return encodeFinalMessageResult;
    }
    if (value2.event !== "streamTextChunk") return value2;
    if (value2.data === null) {
      value = null;
      return value2;
    }
    let jSONValue = normalizeJSONValue(value2.data, ""),
      items = diffValues({
        previous: value,
        next: jSONValue,
      });
    value = items.reduce(applyOperation, value);
    return {
      event: "d",
      data: items,
    };
  };
}
import "./ModelResponseParts/createModelResponseStreamEmitter.jsx";
import "./ModelResponseParts/createModelResponseStreamDecoder.jsx";
let MAX_EXECUTION_COUNT = 100;
let CONTEXT_SUMMARY_PERCENTAGE_THRESHOLD = 0.7;
let INTERNAL_MESSAGES_ADDED = Symbol("messagesAdded");
class PluginTimeoutError extends Error {}
class PluginAuthRequiredError extends Error {
  constructor(value) {
    super("Plugin authentication required");
    this.plugin = value;
  }
}
class PluginMCPConnectionError extends Error {}
class PluginOutputUploadError extends Error {}
class BackgroundRequestTimeoutError extends Error {}
class UnsupportedPluginModelError extends Error {}
let getCreatedFileRefs = (value) =>
  Array.isArray(value)
    ? value
        .filter((item) => item?.type === ATTACHMENT_REF_TYPE)
        .map(({ type, id: id }) => ({
          type,
          id: id,
        }))
    : [];
let parseContentBlocksHTTPResponse = (json) => {
  try {
    return JSON.parse(json);
  } catch {
    throw Error(
      "The plugin is set to give text and files to the AI, but its HTTP response is not JSON. It must be a JSON object with a content array of blocks.",
    );
  }
};
import { createModelResponseGenerator } from "./ModelResponseParts/ModelResponseGenerator.jsx";
const ModelResponseGenerator = createModelResponseGenerator();
var EventEmitterAdapterApiBinding2 = EventEmitterAdapterApiBinding;
var UuidUtilitiesApiBinding3 = UuidUtilitiesApiBinding;
let BLOB_CACHE = {};
import { createRemoteModelResponseGenerator } from "./ModelResponseParts/RemoteModelResponseGenerator.jsx";
const RemoteModelResponseGenerator = createRemoteModelResponseGenerator();
function getPluginSandboxCSP(value) {
  return value
    ? ""
    : "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; img-src blob: data:; connect-src blob:; base-uri 'none'; form-action 'none'\">";
}
function executionBootstrap() {
  window.addEventListener("message", async (event) => {
    if (
      event.source === window.parent &&
      event.data?.type === "typingmind-plugin-execute"
    )
      try {
        window.__TYPINGMIND_PLUGIN_PARENT_ORIGIN__ = event.data.parentOrigin;
        await eval(event.data.code);
      } catch (error) {
        console.error(error);
        window.parent.postMessage(
          JSON.stringify({
            id: event.data.id,
            error: error.message,
            errorDetails: {
              name: error.name,
              message: error.message,
              stack: error.stack,
            },
          }),
          "*",
        );
      }
  });
}
import { wrapperBootstrap } from "./ModelResponseParts/wrapperBootstrap.jsx";
function sandboxError(value) {
  let ErrorResult = Error(value);
  ErrorResult.code = "SESSION_TERMINATED";
  return ErrorResult;
}
function getWrapper() {
  let callback, callback2;
  if (sharedWrapper?.iframe.isConnected) return sharedWrapper;
  sharedWrapper?.destroy();
  let element = document.createElement("iframe");
  element.id = "plugins-sandbox-wrapper";
  element.name = "TypingMind Plugin Sandbox";
  element.title = element.name;
  element.sandbox = "allow-scripts allow-modals";
  element.style.display = "none";
  let set = new Set(),
    promise = new Promise((resolve, reject) => {
      callback = resolve;
      callback2 = reject;
    }),
    flag = false,
    result = {
      iframe: element,
      ready: promise,
      clients: set,
      destroy() {
        let sandboxErrorResult = sandboxError(
          "Plugin sandbox wrapper was removed or reloaded.",
        );
        for (let item of (mutationObserver.disconnect(),
        (element.onload = null),
        (element.onerror = null),
        callback2(sandboxErrorResult),
        [...set]))
          item.fail(sandboxErrorResult);
        element.remove();
        sharedWrapper === result && (sharedWrapper = null);
      },
    },
    mutationObserver = new MutationObserver(() => {
      element.isConnected || result.destroy();
    });
  element.onload = () => {
    if (flag) result.destroy();
    else {
      flag = true;
      callback();
    }
  };
  element.onerror = () => result.destroy();
  element.srcdoc = `<!doctype html><html><head>
<meta http-equiv="Content-Security-Policy" content="frame-src 'none'; base-uri 'none'; form-action 'none'">
</head><body><script>(${wrapperBootstrap.toString()})();</script></body></html>`;
  sharedWrapper = result;
  document.body.appendChild(element);
  mutationObserver.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
  return result;
}
import "./ModelResponseParts/createPluginSandbox.jsx";
function getSandboxParamsExpression(text) {
  let text2 = typeof text == "string" ? text : JSON.stringify(text ?? {});
  return `JSON.parse(${JSON.stringify(text2.trim() || "{}")})`;
}
let SESSION_IDLE_TIMEOUT = 36e5;
let MAX_SESSIONS = 10;
let sessions = new Map();
function unavailableSessionError() {
  let ErrorResult = Error(
    "This session expired, was closed to free capacity, or is no longer available. Omit session_id to start a new session, reload the required attachments, and recreate any saved variables.",
  );
  ErrorResult.code = "SESSION_UNAVAILABLE";
  ErrorResult.executionStarted = false;
  return ErrorResult;
}
function destroySession(value) {
  sessions.delete(value.id);
  clearTimeout(value.expirationTimer);
  value.sandbox.destroy();
}
function scheduleExpiration(value) {
  clearTimeout(value.expirationTimer);
  value.expiresAt = Date.now() + SESSION_IDLE_TIMEOUT;
  value.expirationTimer = setTimeout(
    () => destroySession(value),
    SESSION_IDLE_TIMEOUT,
  );
}
import "./ModelResponseParts/createSession.jsx";
async function executeInSession({ session, id: id, untrustedCode, timeout }) {
  try {
    return await session.sandbox.execute({
      id: id,
      untrustedCode,
      timeout,
    });
  } catch (error2) {
    destroySession(session);
    throw error2;
  }
}
import "./ModelResponseParts/runPluginSession.jsx";
import "./ModelResponseParts/runUntrustedCode.jsx";
import { runPlugin } from "./ModelResponseParts/runPlugin.jsx";
var UuidUtilitiesApiBinding4 = UuidUtilitiesApiBinding;
var ChatUtilitiesSection1Binding3 = ChatUtilitiesSection1Binding;
var UuidUtilitiesApiBinding5 = UuidUtilitiesApiBinding;
var ChatStorageSection8Binding2 = ChatStorageSection8Binding;
var PresignedResourceFetchApiBinding2 = PresignedResourceFetchApiBinding;
import { createSkillResourceCache } from "./ModelResponseParts/createSkillResourceCache.jsx";
var ChatUtilitiesSection1Binding4 = ChatUtilitiesSection1Binding;
var ChatUtilitiesApiBinding4 = ChatUtilitiesApiBinding;
let INSTALLED_PLUGINS_STORAGE_KEY = "TM_useInstalledPlugins";
let PLUGINS_UPDATED_EVENT = "update-user-installed-plugins";
let skillPluginNeedsBlobHydration = async (value) => {
  if (!(0, ChatUtilitiesSection1Binding4.Z)(value)) return false;
  let sync = value?.skill?.sync;
  if (!sync?.url) return false;
  let localBlobID = value.skill?.localBlobID;
  return (
    !localBlobID || !(await (0, ChatStorageSection8Binding2.W)(localBlobID))
  );
};
let getFetchableSkillSyncUrl = async (sync) => {
  if (!sync?.url) return sync?.url || null;
  try {
    if (new URL(sync.url).origin === window.location.origin) return sync.url;
    let blobPresignTokens = await getBlobPresignTokens([sync]);
    return blobPresignTokens?.[0]?.url || null;
  } catch (error2) {
    console.error("Failed to resolve skill sync URL for fetch:", error2);
    return null;
  }
};
let hydrateSkillPluginBlob = async (value) => {
  if (!(await skillPluginNeedsBlobHydration(value))) return value;
  let fetchableSkillSyncUrl = await getFetchableSkillSyncUrl(value.skill.sync);
  if (!fetchableSkillSyncUrl) {
    console.warn("Skipping skill blob hydration: no fetchable URL", value.uuid);
    return value;
  }
  let value2 = await (0, PresignedResourceFetchApiBinding2.p)(
    fetchableSkillSyncUrl,
  );
  if (!value2?.size) {
    console.warn("Skipping skill blob hydration: empty download", value.uuid);
    return value;
  }
  let value3 = (0, UuidUtilitiesApiBinding5.f)();
  await (0, ChatStorageSection8Binding2.y)({
    id: value3,
    blob: value2,
  });
  return {
    ...value,
    skill: {
      ...value.skill,
      localBlobID: value3,
    },
  };
};
import "./ModelResponseParts/deleteSyncedBlobsViaCloudStorage.jsx";
import { deleteSkillPluginBlobs } from "./ModelResponseParts/deleteSkillPluginBlobs.jsx";
let deleteSkillPluginBlobsForPlugins = async ({ plugins }) => {
  Array.isArray(plugins) &&
    plugins.length !== 0 &&
    (await Promise.all(
      plugins.filter(ChatUtilitiesSection1Binding4.Z).map((item) =>
        deleteSkillPluginBlobs({
          plugin: item,
        }),
      ),
    ));
};
let persistHydratedBlobID = async ({ pluginUUID, localBlobID }) => {
  let items = (await getAppStorage().get(INSTALLED_PLUGINS_STORAGE_KEY)) || [],
    flag = false,
    mapped = items.map((item) =>
      item.uuid !== pluginUUID || item?.skill?.localBlobID === localBlobID
        ? item
        : ((flag = true),
          {
            ...item,
            skill: {
              ...item.skill,
              localBlobID,
            },
          }),
    );
  if (flag) {
    await getAppStorage().set(INSTALLED_PLUGINS_STORAGE_KEY, mapped);
    window.dispatchEvent(new Event(PLUGINS_UPDATED_EVENT));
  }
};
let inflightHydrations = new Map();
let skillResourceCache = createSkillResourceCache({
  maxBytes: 0x3200000,
});
import { ensureSkillPluginBlobHydrated } from "./ModelResponseParts/ensureSkillPluginBlobHydrated.jsx";
let loadSkillResourceFromLocalBlob = async ({ skillPlugin, path }) => {
  let skill = skillPlugin?.skill || {},
    name = skill.name || skillPlugin?.id || "unknown";
  if (
    (Array.isArray(skill.resourcesIndex) ? skill.resourcesIndex : []).length ===
    0
  )
    throw Error(`Skill "${name}" has no bundled resources to read.`);
  let ensureSkillPluginBlobHydratedResult =
      await ensureSkillPluginBlobHydrated(skillPlugin),
    localBlobID = (ensureSkillPluginBlobHydratedResult?.skill || {})
      .localBlobID;
  if (!localBlobID)
    throw Error(
      `Skill "${name}" is not fully installed on this device (missing local resource bundle). Reinstall the skill from the Plugins panel and try again.`,
    );
  let text = `${localBlobID}:${path}`;
  skillResourceCache.has(text) ||
    skillResourceCache.set(
      text,
      (async () => {
        let value = await (0, ChatStorageSection8Binding2.W)(localBlobID);
        if (!value) throw Error("Skill resource bundle is empty.");
        return await (0, ChatUtilitiesSection1Binding4.q)({
          zipSource: value,
          path,
        });
      })(),
    );
  return await skillResourceCache.get(text);
};
var ChatUtilitiesApiBinding5 = ChatUtilitiesApiBinding;
var ChatRuntimeContextApiBinding2 = ChatRuntimeContextApiBinding;
import { useFileUploader } from "./ModelResponseParts/useFileUploader.jsx";
var ProviderCatalogApiBinding3 = ProviderCatalogApiBinding;
import { useGenerator } from "./ModelResponseParts/useGenerator.jsx";
export {
  UuidUtilitiesApiBinding,
  MCPSessionTerminatedError,
  AuthenticationRequiredError,
  MCPClientError,
  SharedEnvironmentApiBinding,
  PluginVariableInterpolationApiBinding,
  PublicNetworkAddressValidationApiBinding,
  readResponseText,
  ToolboxPayloadsSection1Binding2,
  PublicNetworkAddressValidationApiBinding2,
  SENSITIVE_BODY_KEYS,
  REDACTED_PLACEHOLDER,
  redactBodyObject,
  getOAuthStorageKey,
  ProviderCatalogApiBinding,
  PollAbortedError,
  wait,
  ChatUtilitiesSection1Binding,
  ChatUtilitiesApiBinding2,
  AttachmentContentBuildersApiBinding2,
  normalizeJSONValue,
  encodeFinalMessage,
  completesStream,
  EventEmitterAdapterApiBinding,
  DynamicContextManager,
  MAX_EXECUTION_COUNT,
  getLastHumanMessage,
  resolveEffectiveAgentAndModel,
  ChatUtilitiesApiBinding,
  ChatUtilitiesSection1Binding2,
  MemoryCommandRuntimeSection3Binding,
  ToolboxSection6Binding,
  UuidUtilitiesApiBinding2,
  PluginTimeoutError,
  PluginAuthRequiredError,
  toPluginAuthRequiredDescriptor,
  PluginMCPConnectionError,
  NoMCPConnectorError,
  MCPConnectionTokenRefreshError,
  UnsupportedPluginModelError,
  UsageLimitUtilitiesSection1Binding,
  INTERNAL_MESSAGES_ADDED,
  AttachmentContentBuildersApiBinding,
  ToolboxPayloadsSection1Binding,
  parseContentBlocksHTTPResponse,
  PluginOutputUploadError,
  PresignedResourceFetchApiBinding,
  AttachmentTextExtractionApiBinding,
  PluginVariableInterpolationApiBinding2,
  BackgroundRequestTimeoutError,
  ProviderCatalogApiBinding2,
  CONTEXT_SUMMARY_PERCENTAGE_THRESHOLD,
  EventEmitterAdapterApiBinding2,
  MODEL_RESPONSE_STREAM_DELTA_VERSION,
  UuidUtilitiesApiBinding3,
  BLOB_CACHE,
  getWrapper,
  sandboxError,
  getPluginSandboxCSP,
  executionBootstrap,
  sessions,
  destroySession,
  MAX_SESSIONS,
  scheduleExpiration,
  unavailableSessionError,
  executeInSession,
  SESSION_IDLE_TIMEOUT,
  getSandboxParamsExpression,
  ChatUtilitiesApiBinding4,
  ChatUtilitiesSection1Binding4,
  ChatStorageSection8Binding2,
  skillPluginNeedsBlobHydration,
  hydrateSkillPluginBlob,
  inflightHydrations,
  persistHydratedBlobID,
  ChatRuntimeContextApiBinding2,
  ChatUtilitiesApiBinding5,
  ChatRuntimeContextApiBinding,
  UuidUtilitiesApiBinding4,
  RemoteModelResponseGenerator,
  ChatStorageSection8Binding,
  ModelResponseGenerator,
  ChatUtilitiesSection1Binding3,
  loadSkillResourceFromLocalBlob,
  ProviderCatalogApiBinding3,
};
export { MCPClient };
export { runHTTPAction };
export {
  initiateOAuthAndWaitForCallback,
  getPluginOAuthAccessToken,
  getOAuthAuthorizeURL,
};
export { runPlugin };
export { deleteSkillPluginBlobs, deleteSkillPluginBlobsForPlugins };
export { useFileUploader };
export { useGenerator };
