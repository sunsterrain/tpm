import "./chat/ChatRuntimeContext.jsx";
import "./state/ClientCache.jsx";
import { getBlob, saveBlob } from "./ChatStorage.jsx";
import "./state/ServerHostConfigContext.jsx";
import "lodash/merge";
import "./providers/GeminiRequestAdapter.jsx";
import "./attachments/AttachmentCommandRuntime.jsx";
import "./Toolbox.jsx";
import { fetchPresignedBlob } from "./attachments/PresignedResourceFetch.jsx";
import "./ToolboxPayloads.jsx";
import "./plugins/AttachmentParameterUtilities.jsx";
import "./attachments/AttachmentPromptFormatter.jsx";
import "./state/ApplicationConstants.jsx";
import "./chat/SystemInstructionBuilder.jsx";
import "./plugins/DynamicContextManager.jsx";
import "./plugins/McpConnectorClient.jsx";
import { v4 as uuidv4 } from "uuid";
import "./state/SharedEnvironment.jsx";
import { ATTACHMENT_REF_TYPE } from "./chat/AttachmentReferenceResolver.jsx";
import "process";
import "./plugins/PluginVariableInterpolation.jsx";
import "./state/PublicNetworkAddressValidation.jsx";
import { handleZipSourcePath } from "./ChatUtilities.jsx";
import "./attachments/AttachmentContentBuilders.jsx";
import "./attachments/FileFormatAndMimeUtilities.jsx";
import "./attachments/TextRangeExtractor.jsx";
import "./attachments/AttachmentTextExtraction.jsx";
import "./ProviderCatalog.jsx";
import "./providers/UsageLimitUtilities.jsx";
import "./agents/MemoryCommandRuntime.jsx";
import "@lingui/core";
import "react-hot-toast";
import "./state/EventStreamParser.jsx";
import { getBlobPresignTokens } from "./attachments/SyncBlobPresigning.jsx";
import "./LocalState.jsx";
import { getAppStorage } from "./Storage.jsx";
import "./plugins/InstalledPluginsHook.jsx";
import "./providers/InstalledModelsHook.jsx";
import "./providers/ProviderSettingsHook.jsx";
let sharedWrapper;
import { createDynamicContextManager } from "./ModelResponseParts/DynamicContextManager.jsx";
const DynamicContextManager = createDynamicContextManager();
class MCPSessionTerminatedError extends Error {
  constructor(message) {
    super(message);
    this.name = "MCPSessionTerminatedError";
  }
}
class AuthenticationRequiredError extends Error {
  constructor(message, { responseHeaders, responseBodyText }) {
    super(message);
    this.responseHeaders = responseHeaders;
    this.responseBodyText = responseBodyText;
    this.name = "AuthenticationRequiredError";
  }
}
class MCPClientError extends Error {}
import { createMCPClient } from "./ModelResponseParts/MCPClient.jsx";
const MCPClient = createMCPClient();
const MAX_SERVER_HTTP_ACTION_RESPONSE_BYTES = 0xa00000;
const readServerResponseTextWithinLimit = async (response) => {
  if (!response.body) return "";
  const reader = response.body.getReader();
  const textDecoder = new TextDecoder();
  let text = "";
  let number = 0;
  for (;;) {
    const { done, value: chunk } = await reader.read();
    if (done) return text + textDecoder.decode();
    if ((number += chunk.byteLength) > MAX_SERVER_HTTP_ACTION_RESPONSE_BYTES) {
      reader.cancel().catch(() => {});
      throw Error(
        `The HTTP response is larger than ${MAX_SERVER_HTTP_ACTION_RESPONSE_BYTES} bytes, the limit for a plugin's HTTP action.`,
      );
    }
    text += textDecoder.decode(chunk, {
      stream: true,
    });
  }
};
const readResponseText = async (url) => await url.text();
import { runHTTPAction } from "./ModelResponseParts/runHTTPAction.jsx";
const getOAuthAuthorizeURL = ({
  redirectURI,
  scope,
  state,
  responseType,
  clientID,
  authorizationURL,
  prompt,
  accessType,
}) => {
  const uRL = new URL(authorizationURL);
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
const REDACTED_PLACEHOLDER = "[REDACTED]";
const SENSITIVE_BODY_KEYS = ["client_secret", "clientSecret"];
const redactBodyObject = (parsed) => {
  const result = {
    ...parsed,
  };
  for (const item of SENSITIVE_BODY_KEYS) {
    if (item in result) {
      result[item] = REDACTED_PLACEHOLDER;
    }
  }
  return result;
};
import { redactRequestBody } from "./ModelResponseParts/redactRequestBody.jsx";
const redactOAuthRequestParams = (requestParams) => {
  if (!requestParams || typeof requestParams != "object") return requestParams;
  const result = {
    ...requestParams,
  };
  if (result.headers && typeof result.headers == "object") {
    const headers = {
      ...result.headers,
    };
    for (const headerKey of Object.keys(headers)) {
      const lowerCased = headerKey.toLowerCase();
      if (
        lowerCased === "authorization" ||
        lowerCased === "proxy-authorization"
      ) {
        headers[headerKey] = REDACTED_PLACEHOLDER;
      }
    }
    result.headers = headers;
  }
  if ("body" in result) {
    result.body = redactRequestBody(result.body);
  }
  return result;
};
const getOAuthStorageKey = (queryState) => `client_oauth_state_${queryState}`;
import { handleRemoveItem as initiateOAuthAndWaitForCallback } from "./ModelResponseParts/handleRemoveItem.jsx";
const toPluginAuthRequiredDescriptor = (plugin) =>
  plugin
    ? {
        id: plugin.id,
        uuid: plugin.uuid,
        title: plugin.title,
        iconURL: plugin.iconURL,
        emoji: plugin.emoji,
        pluginType: plugin.pluginType,
        authenticationType: plugin.authenticationType,
        isServerPlugin: !!plugin.isServerPlugin,
        ...(plugin.mcpDetails?.generated
          ? {
              mcpDetails: {
                generated: true,
              },
            }
          : {}),
        ...(!plugin.isServerPlugin && plugin.oauthConfig
          ? {
              oauthConfig: plugin.oauthConfig,
            }
          : {}),
      }
    : plugin;
class PollAbortedError extends Error {
  constructor(message) {
    super(message);
    this.name = "PollAbortedError";
  }
}
const wait = (delayMs, element) =>
  new Promise((resolve, reject) => {
    const setTimeoutResult = setTimeout(() => {
      element?.removeEventListener("abort", handleReject);
      resolve();
    }, delayMs);
    const handleReject = () => {
      clearTimeout(setTimeoutResult);
      reject(new PollAbortedError("Poll aborted during wait"));
    };
    element?.addEventListener("abort", handleReject, {
      once: true,
    });
  });
import "./ModelResponseParts/pollBackgroundMessage.jsx";
class NoMCPConnectorError extends Error {
  constructor(message) {
    super(message);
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
import "./ModelResponseParts/buildSkillResourceContent.jsx";
const estimateFileAttachmentCharacters = (attachment) => {
  const { metadata = {} } = attachment;
  return (
    metadata?.characters || metadata?.size || attachment?.text?.length || 0
  );
};
const getFileAttachmentsCharacterLength = (messageContent) =>
  messageContent && Array.isArray(messageContent)
    ? messageContent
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
const getLastHumanMessage = (items = []) => {
  const message = items.filter((item) => item.role === "user").slice(-1)[0];
  const plainText = stripFileAttachmentTags(getMessageText(message?.content));
  return {
    message,
    text: plainText,
  };
};
const getLastHumanMessageCharacterLength = (messages = []) => {
  const { message, text } = getLastHumanMessage(messages);
  return (
    (text?.length || 0) + getFileAttachmentsCharacterLength(message?.content)
  );
};
const resolveEffectiveAgentAndModel = async ({
  agent,
  modelInfo,
  lastUserMessage,
  getAgentByID,
  getModelByID,
}) => {
  const inlineCharacterInfo = lastUserMessage?.inlineCharacterInfo;
  const effectiveAgent = inlineCharacterInfo
    ? await getAgentByID(inlineCharacterInfo.id)
    : agent;
  const agentEnforcedModelInfo = effectiveAgent?.isEnforceDefaultModel
    ? await getModelByID(effectiveAgent.defaultModel)
    : null;
  return {
    effectiveAgent,
    effectiveModelInfo: agentEnforcedModelInfo || modelInfo,
    agentEnforcedModelInfo,
  };
};
const MODEL_RESPONSE_STREAM_DELTA_VERSION = 1;
function normalizeJSONValue(json, jsonKey) {
  if (json && typeof json.toJSON == "function") {
    json = json.toJSON(jsonKey);
  }
  if (
    json !== undefined &&
    typeof json != "function" &&
    typeof json != "symbol"
  )
    return typeof json != "number" || Number.isFinite(json) ? json : null;
}
import { diffValues } from "./ModelResponseParts/diffValues.jsx";
import { applyOperation } from "./ModelResponseParts/applyOperation.jsx";
function completesStream({ event, data }) {
  return (
    event === "messagesAdded" && data.some((item) => item.role === "assistant")
  );
}
function encodeFinalMessage(streamEvent, previous) {
  return previous === null ||
    streamEvent.event !== "messagesAdded" ||
    streamEvent.data.length !== 1 ||
    streamEvent.data[0].role !== "assistant"
    ? streamEvent
    : {
        event: "f",
        data: diffValues({
          previous,
          next: normalizeJSONValue(streamEvent.data[0], "0"),
        }),
      };
}
function toModelResponseStreamWireEvent(streamEvent) {
  return streamEvent.event === "d" || streamEvent.event === "f"
    ? [streamEvent.event, streamEvent.data]
    : streamEvent;
}
function createModelResponseStreamEncoder() {
  let previous = null;
  return (streamEvent) => {
    if (completesStream(streamEvent)) {
      const encodeFinalMessageResult = encodeFinalMessage(
        streamEvent,
        previous,
      );
      previous = null;
      return encodeFinalMessageResult;
    }
    if (streamEvent.event !== "streamTextChunk") return streamEvent;
    if (streamEvent.data === null) {
      previous = null;
      return streamEvent;
    }
    const jSONValue = normalizeJSONValue(streamEvent.data, "");
    const items = diffValues({
      previous,
      next: jSONValue,
    });
    previous = items.reduce(applyOperation, previous);
    return {
      event: "d",
      data: items,
    };
  };
}
import "./ModelResponseParts/createModelResponseStreamEmitter.jsx";
import "./ModelResponseParts/createModelResponseStreamDecoder.jsx";
const MAX_EXECUTION_COUNT = 100;
const CONTEXT_SUMMARY_PERCENTAGE_THRESHOLD = 0.7;
const INTERNAL_MESSAGES_ADDED = Symbol("messagesAdded");
class PluginTimeoutError extends Error {}
class PluginAuthRequiredError extends Error {
  constructor(plugin) {
    super("Plugin authentication required");
    this.plugin = plugin;
  }
}
class PluginMCPConnectionError extends Error {}
class PluginOutputUploadError extends Error {}
class BackgroundRequestTimeoutError extends Error {}
class UnsupportedPluginModelError extends Error {}
const getCreatedFileRefs = (createdFiles) =>
  Array.isArray(createdFiles)
    ? createdFiles
        .filter((item) => item?.type === ATTACHMENT_REF_TYPE)
        .map(({ type, id }) => ({
          type,
          id,
        }))
    : [];
const parseContentBlocksHTTPResponse = (json) => {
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
const BLOB_CACHE = {};
import { createRemoteModelResponseGenerator } from "./ModelResponseParts/RemoteModelResponseGenerator.jsx";
const RemoteModelResponseGenerator = createRemoteModelResponseGenerator();
function getPluginSandboxCSP(networkAccess) {
  return networkAccess
    ? ""
    : "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; img-src blob: data:; connect-src blob:; base-uri 'none'; form-action 'none'\">";
}
function executionBootstrap() {
  window.addEventListener("message", async (event) => {
    if (
      event.source === window.parent &&
      event.data?.type === "typingmind-plugin-execute"
    ) {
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
    }
  });
}
import { wrapperBootstrap } from "./ModelResponseParts/wrapperBootstrap.jsx";
function sandboxError(message) {
  const ErrorResult = Error(message);
  ErrorResult.code = "SESSION_TERMINATED";
  return ErrorResult;
}
function getWrapper() {
  let resolve2;
  let reject2;
  if (sharedWrapper?.iframe.isConnected) return sharedWrapper;
  sharedWrapper?.destroy();
  const iframe = document.createElement("iframe");
  iframe.id = "plugins-sandbox-wrapper";
  iframe.name = "TypingMind Plugin Sandbox";
  iframe.title = iframe.name;
  iframe.sandbox = "allow-scripts allow-modals";
  iframe.style.display = "none";
  const set = new Set();
  const promise = new Promise((resolve, reject) => {
    resolve2 = resolve;
    reject2 = reject;
  });
  let hasLoaded = false;
  const result = {
    iframe,
    ready: promise,
    clients: set,
    destroy() {
      const sandboxErrorResult = sandboxError(
        "Plugin sandbox wrapper was removed or reloaded.",
      );
      for (const item of (mutationObserver.disconnect(),
      (iframe.onload = null),
      (iframe.onerror = null),
      reject2(sandboxErrorResult),
      [...set]))
        item.fail(sandboxErrorResult);
      iframe.remove();
      if (sharedWrapper === result) {
        sharedWrapper = null;
      }
    },
  };
  const mutationObserver = new MutationObserver(() => {
    if (!iframe.isConnected) {
      result.destroy();
    }
  });
  iframe.onload = () => {
    if (hasLoaded) result.destroy();
    else {
      hasLoaded = true;
      resolve2();
    }
  };
  iframe.onerror = () => result.destroy();
  iframe.srcdoc = `<!doctype html><html><head>
<meta http-equiv="Content-Security-Policy" content="frame-src 'none'; base-uri 'none'; form-action 'none'">
</head><body><script>(${wrapperBootstrap.toString()})();</script></body></html>`;
  sharedWrapper = result;
  document.body.appendChild(iframe);
  mutationObserver.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
  return result;
}
import "./ModelResponseParts/createPluginSandbox.jsx";
function getSandboxParamsExpression(text) {
  const json = typeof text == "string" ? text : JSON.stringify(text ?? {});
  return `JSON.parse(${JSON.stringify(json.trim() || "{}")})`;
}
const SESSION_IDLE_TIMEOUT = 36e5;
const MAX_SESSIONS = 10;
const sessions = new Map();
function unavailableSessionError() {
  const ErrorResult = Error(
    "This session expired, was closed to free capacity, or is no longer available. Omit session_id to start a new session, reload the required attachments, and recreate any saved variables.",
  );
  ErrorResult.code = "SESSION_UNAVAILABLE";
  ErrorResult.executionStarted = false;
  return ErrorResult;
}
function destroySession(session) {
  sessions.delete(session.id);
  clearTimeout(session.expirationTimer);
  session.sandbox.destroy();
}
function scheduleExpiration(session) {
  clearTimeout(session.expirationTimer);
  session.expiresAt = Date.now() + SESSION_IDLE_TIMEOUT;
  session.expirationTimer = setTimeout(
    () => destroySession(session),
    SESSION_IDLE_TIMEOUT,
  );
}
import "./ModelResponseParts/createSession.jsx";
async function executeInSession({ session, id, untrustedCode, timeout }) {
  try {
    return await session.sandbox.execute({
      id,
      untrustedCode,
      timeout,
    });
  } catch (error) {
    destroySession(session);
    throw error;
  }
}
import "./ModelResponseParts/runPluginSession.jsx";
import "./ModelResponseParts/runUntrustedCode.jsx";
import { runPlugin } from "./ModelResponseParts/runPlugin.jsx";
import { createSkillResourceCache } from "./ModelResponseParts/createSkillResourceCache.jsx";
const INSTALLED_PLUGINS_STORAGE_KEY = "TM_useInstalledPlugins";
const PLUGINS_UPDATED_EVENT = "update-user-installed-plugins";
const skillPluginNeedsBlobHydration = async (skillPlugin) => {
  if (!isSkillPlugin(skillPlugin)) return false;
  const sync = skillPlugin?.skill?.sync;
  if (!sync?.url) return false;
  const localBlobID = skillPlugin.skill?.localBlobID;
  return !localBlobID || !(await getBlob(localBlobID));
};
const getFetchableSkillSyncUrl = async (sync) => {
  if (!sync?.url) return sync?.url || null;
  try {
    if (new URL(sync.url).origin === window.location.origin) return sync.url;
    const blobPresignTokens = await getBlobPresignTokens([sync]);
    return blobPresignTokens?.[0]?.url || null;
  } catch (error) {
    console.error("Failed to resolve skill sync URL for fetch:", error);
    return null;
  }
};
const hydrateSkillPluginBlob = async (skillPlugin) => {
  if (!(await skillPluginNeedsBlobHydration(skillPlugin))) return skillPlugin;
  const fetchableSkillSyncUrl = await getFetchableSkillSyncUrl(
    skillPlugin.skill.sync,
  );
  if (!fetchableSkillSyncUrl) {
    console.warn(
      "Skipping skill blob hydration: no fetchable URL",
      skillPlugin.uuid,
    );
    return skillPlugin;
  }
  const presignedBlob = await fetchPresignedBlob(fetchableSkillSyncUrl);
  if (!presignedBlob?.size) {
    console.warn(
      "Skipping skill blob hydration: empty download",
      skillPlugin.uuid,
    );
    return skillPlugin;
  }
  const localBlobID = uuidv4();
  await saveBlob({
    id: localBlobID,
    blob: presignedBlob,
  });
  return {
    ...skillPlugin,
    skill: {
      ...skillPlugin.skill,
      localBlobID,
    },
  };
};
import "./ModelResponseParts/deleteSyncedBlobsViaCloudStorage.jsx";
import { deleteSkillPluginBlobs } from "./ModelResponseParts/deleteSkillPluginBlobs.jsx";
const deleteSkillPluginBlobsForPlugins = async ({ plugins }) => {
  if (Array.isArray(plugins) && plugins.length !== 0) {
    await Promise.all(
      plugins.filter(isSkillPlugin).map((plugin) =>
        deleteSkillPluginBlobs({
          plugin,
        }),
      ),
    );
  }
};
const persistHydratedBlobID = async ({ pluginUUID, localBlobID }) => {
  const items =
    (await getAppStorage().get(INSTALLED_PLUGINS_STORAGE_KEY)) || [];
  let hasChanged = false;
  const mapped = items.map((item) =>
    item.uuid !== pluginUUID || item?.skill?.localBlobID === localBlobID
      ? item
      : ((hasChanged = true),
        {
          ...item,
          skill: {
            ...item.skill,
            localBlobID,
          },
        }),
  );
  if (hasChanged) {
    await getAppStorage().set(INSTALLED_PLUGINS_STORAGE_KEY, mapped);
    window.dispatchEvent(new Event(PLUGINS_UPDATED_EVENT));
  }
};
const inflightHydrations = new Map();
const skillResourceCache = createSkillResourceCache({
  maxBytes: 0x3200000,
});
import { ensureSkillPluginBlobHydrated } from "./ModelResponseParts/ensureSkillPluginBlobHydrated.jsx";
const loadSkillResourceFromLocalBlob = async ({ skillPlugin, path }) => {
  const skill = skillPlugin?.skill || {};
  const name = skill.name || skillPlugin?.id || "unknown";
  if (
    (Array.isArray(skill.resourcesIndex) ? skill.resourcesIndex : []).length ===
    0
  )
    throw Error(`Skill "${name}" has no bundled resources to read.`);
  const ensureSkillPluginBlobHydratedResult =
    await ensureSkillPluginBlobHydrated(skillPlugin);
  const localBlobID = (ensureSkillPluginBlobHydratedResult?.skill || {})
    .localBlobID;
  if (!localBlobID)
    throw Error(
      `Skill "${name}" is not fully installed on this device (missing local resource bundle). Reinstall the skill from the Plugins panel and try again.`,
    );
  const text = `${localBlobID}:${path}`;
  if (!skillResourceCache.has(text)) {
    skillResourceCache.set(
      text,
      (async () => {
        const zipSource = await getBlob(localBlobID);
        if (!zipSource) throw Error("Skill resource bundle is empty.");
        return await handleZipSourcePath({
          zipSource,
          path,
        });
      })(),
    );
  }
  return await skillResourceCache.get(text);
};
import { useFileUploader } from "./ModelResponseParts/useFileUploader.jsx";
import { useGenerator } from "./ModelResponseParts/useGenerator.jsx";
import { stripFileAttachmentTags } from "./ChatUtilitiesParts/helpers/stripFileAttachmentTags.jsx";
import { getMessageText } from "./ChatUtilitiesParts/views/messageText.jsx";
import { isSkillPlugin } from "./ChatUtilitiesParts/helpers/buildSkillCatalogueEntry.jsx";
export {
  MCPSessionTerminatedError,
  AuthenticationRequiredError,
  MCPClientError,
  readResponseText,
  SENSITIVE_BODY_KEYS,
  REDACTED_PLACEHOLDER,
  redactBodyObject,
  getOAuthStorageKey,
  PollAbortedError,
  wait,
  normalizeJSONValue,
  encodeFinalMessage,
  completesStream,
  DynamicContextManager,
  MAX_EXECUTION_COUNT,
  getLastHumanMessage,
  resolveEffectiveAgentAndModel,
  PluginTimeoutError,
  PluginAuthRequiredError,
  toPluginAuthRequiredDescriptor,
  PluginMCPConnectionError,
  NoMCPConnectorError,
  MCPConnectionTokenRefreshError,
  UnsupportedPluginModelError,
  INTERNAL_MESSAGES_ADDED,
  parseContentBlocksHTTPResponse,
  PluginOutputUploadError,
  BackgroundRequestTimeoutError,
  CONTEXT_SUMMARY_PERCENTAGE_THRESHOLD,
  MODEL_RESPONSE_STREAM_DELTA_VERSION,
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
  skillPluginNeedsBlobHydration,
  hydrateSkillPluginBlob,
  inflightHydrations,
  persistHydratedBlobID,
  RemoteModelResponseGenerator,
  ModelResponseGenerator,
  loadSkillResourceFromLocalBlob,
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
