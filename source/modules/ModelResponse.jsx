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
  constructor(o) {
    super(o);
    this.name = "MCPSessionTerminatedError";
  }
}
class AuthenticationRequiredError extends Error {
  constructor(o, { responseHeaders, responseBodyText }) {
    super(o);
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
var undefinedBinding = ToolboxPayloadsSection1Binding;
let MAX_SERVER_HTTP_ACTION_RESPONSE_BYTES = 0xa00000;
let readServerResponseTextWithinLimit = async (o) => {
  if (!o.body) return "";
  let s = o.body.getReader(),
    textDecoder = new TextDecoder(),
    u = "",
    c = 0;
  for (;;) {
    let { done, value } = await s.read();
    if (done) return u + textDecoder.decode();
    if ((c += value.byteLength) > MAX_SERVER_HTTP_ACTION_RESPONSE_BYTES) {
      s.cancel().catch(() => {});
      throw Error(
        `The HTTP response is larger than ${MAX_SERVER_HTTP_ACTION_RESPONSE_BYTES} bytes, the limit for a plugin's HTTP action.`,
      );
    }
    u += textDecoder.decode(value, {
      stream: true,
    });
  }
};
let readResponseText = async (o) => await o.text();
import { runHTTPAction } from "./ModelResponseParts/runHTTPAction.jsx";
var undefinedBinding2 = PluginVariableInterpolationApiBinding;
var ChatUtilitiesApiBinding = ChatUtilitiesApiImport;
var undefinedBinding3 = UuidUtilitiesApiBinding;
var AttachmentContentBuildersApiBinding = AttachmentContentBuildersApiImport;
var undefinedBinding5 = PublicNetworkAddressValidationApiBinding;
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
let redactBodyObject = (o) => {
  let s = {
    ...o,
  };
  for (let o of SENSITIVE_BODY_KEYS) o in s && (s[o] = REDACTED_PLACEHOLDER);
  return s;
};
import { redactRequestBody } from "./ModelResponseParts/redactRequestBody.jsx";
let redactOAuthRequestParams = (o) => {
  if (!o || "object" != typeof o) return o;
  let s = {
    ...o,
  };
  if (s.headers && "object" == typeof s.headers) {
    let o = {
      ...s.headers,
    };
    for (let s of Object.keys(o)) {
      let l = s.toLowerCase();
      ("authorization" === l || "proxy-authorization" === l) &&
        (o[s] = REDACTED_PLACEHOLDER);
    }
    s.headers = o;
  }
  "body" in s && (s.body = redactRequestBody(s.body));
  return s;
};
let getOAuthStorageKey = (o) => `client_oauth_state_${o}`;
import { initiateOAuthAndWaitForCallback } from "./ModelResponseParts/initiateOAuthAndWaitForCallback.jsx";
var AttachmentTextExtractionApiBinding = AttachmentTextExtractionApiImport;
let toPluginAuthRequiredDescriptor = (o) =>
  o
    ? {
        id: o.id,
        uuid: o.uuid,
        title: o.title,
        iconURL: o.iconURL,
        emoji: o.emoji,
        pluginType: o.pluginType,
        authenticationType: o.authenticationType,
        isServerPlugin: !!o.isServerPlugin,
        ...(o.mcpDetails?.generated
          ? {
              mcpDetails: {
                generated: true,
              },
            }
          : {}),
        ...(!o.isServerPlugin && o.oauthConfig
          ? {
              oauthConfig: o.oauthConfig,
            }
          : {}),
      }
    : o;
var ProviderCatalogApiBinding = ProviderCatalogApiImport;
class PollAbortedError extends Error {
  constructor(o) {
    super(o);
    this.name = "PollAbortedError";
  }
}
let wait = (o, s) =>
  new Promise((l, u) => {
    let c = setTimeout(() => {
        s?.removeEventListener("abort", d);
        l();
      }, o),
      d = () => {
        clearTimeout(c);
        u(new PollAbortedError("Poll aborted during wait"));
      };
    s?.addEventListener("abort", d, {
      once: true,
    });
  });
import "./ModelResponseParts/pollBackgroundMessage.jsx";
class NoMCPConnectorError extends Error {
  constructor(o) {
    super(o);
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
var undefinedBinding6 = AttachmentContentBuildersApiBinding;
var undefinedBinding7 = ChatUtilitiesApiBinding;
var ChatUtilitiesSection1Binding = ChatUtilitiesSection1Import;
import "./ModelResponseParts/buildSkillResourceContent.jsx";
var undefinedBinding8 = ChatUtilitiesSection1Binding;
var MemoryCommandRuntimeApiBinding = MemoryCommandRuntimeApiImport;
var MemoryCommandRuntimeSection3Binding = MemoryCommandRuntimeSection3Import;
var undefinedBinding9 = ChatUtilitiesApiBinding;
let estimateFileAttachmentCharacters = (o) => {
  let { metadata = {} } = o;
  return metadata?.characters || metadata?.size || o?.text?.length || 0;
};
let getFileAttachmentsCharacterLength = (o) =>
  o && Array.isArray(o)
    ? o
        .filter(
          (o) =>
            !!o &&
            "object" == typeof o &&
            ["tm_text_file", "tm_blob_file"].includes(o.type),
        )
        .reduce((o, s) => o + estimateFileAttachmentCharacters(s), 0)
    : 0;
let getLastHumanMessage = (o = []) => {
  let s = o.filter((o) => "user" === o.role).slice(-1)[0],
    l = (0, undefinedBinding9.il)((0, undefinedBinding9.BU)(s?.content));
  return {
    message: s,
    text: l,
  };
};
let getLastHumanMessageCharacterLength = (o = []) => {
  let { message, text } = getLastHumanMessage(o);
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
  let d = lastUserMessage?.inlineCharacterInfo,
    p = d ? await getAgentByID(d.id) : agent,
    m = p?.isEnforceDefaultModel ? await getModelByID(p.defaultModel) : null;
  return {
    effectiveAgent: p,
    effectiveModelInfo: m || modelInfo,
    agentEnforcedModelInfo: m,
  };
};
var undefinedBinding10 = ProviderCatalogApiBinding;
let MODEL_RESPONSE_STREAM_DELTA_VERSION = 1;
function normalizeJSONValue(o, s) {
  o && "function" == typeof o.toJSON && (o = o.toJSON(s));
  if (void 0 !== o && "function" != typeof o && "symbol" != typeof o)
    return "number" != typeof o || Number.isFinite(o) ? o : null;
}
import { diffValues } from "./ModelResponseParts/diffValues.jsx";
import { applyOperation } from "./ModelResponseParts/applyOperation.jsx";
function completesStream({ event: event2, data }) {
  return "messagesAdded" === event2 && data.some((o) => "assistant" === o.role);
}
function encodeFinalMessage(o, s) {
  return null === s ||
    "messagesAdded" !== o.event ||
    1 !== o.data.length ||
    "assistant" !== o.data[0].role
    ? o
    : {
        event: "f",
        data: diffValues({
          previous: s,
          next: normalizeJSONValue(o.data[0], "0"),
        }),
      };
}
function toModelResponseStreamWireEvent(o) {
  return "d" === o.event || "f" === o.event ? [o.event, o.data] : o;
}
function createModelResponseStreamEncoder() {
  let o = null;
  return (s) => {
    if (completesStream(s)) {
      let l = encodeFinalMessage(s, o);
      o = null;
      return l;
    }
    if ("streamTextChunk" !== s.event) return s;
    if (null === s.data) {
      o = null;
      return s;
    }
    let l = normalizeJSONValue(s.data, ""),
      u = diffValues({
        previous: o,
        next: l,
      });
    o = u.reduce(applyOperation, o);
    return {
      event: "d",
      data: u,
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
  constructor(o) {
    super("Plugin authentication required");
    this.plugin = o;
  }
}
class PluginMCPConnectionError extends Error {}
class PluginOutputUploadError extends Error {}
class BackgroundRequestTimeoutError extends Error {}
class UnsupportedPluginModelError extends Error {}
let getCreatedFileRefs = (o) =>
  Array.isArray(o)
    ? o
        .filter((o) => o?.type === ATTACHMENT_REF_TYPE)
        .map(({ type, id: s }) => ({
          type,
          id: s,
        }))
    : [];
let parseContentBlocksHTTPResponse = (o) => {
  try {
    return JSON.parse(o);
  } catch {
    throw Error(
      "The plugin is set to give text and files to the AI, but its HTTP response is not JSON. It must be a JSON object with a content array of blocks.",
    );
  }
};
import { createModelResponseGenerator } from "./ModelResponseParts/ModelResponseGenerator.jsx";
const ModelResponseGenerator = createModelResponseGenerator();
var undefinedBinding11 = EventEmitterAdapterApiBinding;
var undefinedBinding12 = UuidUtilitiesApiBinding;
let BLOB_CACHE = {};
import { createRemoteModelResponseGenerator } from "./ModelResponseParts/RemoteModelResponseGenerator.jsx";
const RemoteModelResponseGenerator = createRemoteModelResponseGenerator();
function getPluginSandboxCSP(o) {
  return o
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
function sandboxError(o) {
  let s = Error(o);
  s.code = "SESSION_TERMINATED";
  return s;
}
function getWrapper() {
  let o, s;
  if (sharedWrapper?.iframe.isConnected) return sharedWrapper;
  sharedWrapper?.destroy();
  let l = document.createElement("iframe");
  l.id = "plugins-sandbox-wrapper";
  l.name = "TypingMind Plugin Sandbox";
  l.title = l.name;
  l.sandbox = "allow-scripts allow-modals";
  l.style.display = "none";
  let u = new Set(),
    c = new Promise((l, u) => {
      o = l;
      s = u;
    }),
    d = false,
    p = {
      iframe: l,
      ready: c,
      clients: u,
      destroy() {
        let o = sandboxError("Plugin sandbox wrapper was removed or reloaded.");
        for (let c of (m.disconnect(),
        (l.onload = null),
        (l.onerror = null),
        s(o),
        [...u]))
          c.fail(o);
        l.remove();
        sharedWrapper === p && (sharedWrapper = null);
      },
    },
    m = new MutationObserver(() => {
      l.isConnected || p.destroy();
    });
  l.onload = () => {
    if (d) p.destroy();
    else {
      d = true;
      o();
    }
  };
  l.onerror = () => p.destroy();
  l.srcdoc = `<!doctype html><html><head>
<meta http-equiv="Content-Security-Policy" content="frame-src 'none'; base-uri 'none'; form-action 'none'">
</head><body><script>(${wrapperBootstrap.toString()})();</script></body></html>`;
  sharedWrapper = p;
  document.body.appendChild(l);
  m.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
  return p;
}
import "./ModelResponseParts/createPluginSandbox.jsx";
function getSandboxParamsExpression(o) {
  let s = "string" == typeof o ? o : JSON.stringify(o ?? {});
  return `JSON.parse(${JSON.stringify(s.trim() || "{}")})`;
}
let SESSION_IDLE_TIMEOUT = 36e5;
let MAX_SESSIONS = 10;
let sessions = new Map();
function unavailableSessionError() {
  let o = Error(
    "This session expired, was closed to free capacity, or is no longer available. Omit session_id to start a new session, reload the required attachments, and recreate any saved variables.",
  );
  o.code = "SESSION_UNAVAILABLE";
  o.executionStarted = false;
  return o;
}
function destroySession(o) {
  sessions.delete(o.id);
  clearTimeout(o.expirationTimer);
  o.sandbox.destroy();
}
function scheduleExpiration(o) {
  clearTimeout(o.expirationTimer);
  o.expiresAt = Date.now() + SESSION_IDLE_TIMEOUT;
  o.expirationTimer = setTimeout(() => destroySession(o), SESSION_IDLE_TIMEOUT);
}
import "./ModelResponseParts/createSession.jsx";
async function executeInSession({ session, id: s, untrustedCode, timeout }) {
  try {
    return await session.sandbox.execute({
      id: s,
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
var undefinedBinding14 = UuidUtilitiesApiBinding;
var undefinedBinding15 = ChatUtilitiesSection1Binding;
var undefinedBinding16 = UuidUtilitiesApiBinding;
var undefinedBinding18 = ChatStorageSection8Binding;
var undefinedBinding19 = PresignedResourceFetchApiBinding;
import { createSkillResourceCache } from "./ModelResponseParts/createSkillResourceCache.jsx";
var undefinedBinding20 = ChatUtilitiesSection1Binding;
var undefinedBinding21 = ChatUtilitiesApiBinding;
let INSTALLED_PLUGINS_STORAGE_KEY = "TM_useInstalledPlugins";
let PLUGINS_UPDATED_EVENT = "update-user-installed-plugins";
let skillPluginNeedsBlobHydration = async (o) => {
  if (!(0, undefinedBinding20.Z)(o)) return false;
  let s = o?.skill?.sync;
  if (!s?.url) return false;
  let l = o.skill?.localBlobID;
  return !l || !(await (0, undefinedBinding18.W)(l));
};
let getFetchableSkillSyncUrl = async (o) => {
  if (!o?.url) return o?.url || null;
  try {
    if (new URL(o.url).origin === window.location.origin) return o.url;
    let s = await getBlobPresignTokens([o]);
    return s?.[0]?.url || null;
  } catch (error2) {
    console.error("Failed to resolve skill sync URL for fetch:", error2);
    return null;
  }
};
let hydrateSkillPluginBlob = async (o) => {
  if (!(await skillPluginNeedsBlobHydration(o))) return o;
  let s = await getFetchableSkillSyncUrl(o.skill.sync);
  if (!s) {
    console.warn("Skipping skill blob hydration: no fetchable URL", o.uuid);
    return o;
  }
  let l = await (0, undefinedBinding19.p)(s);
  if (!l?.size) {
    console.warn("Skipping skill blob hydration: empty download", o.uuid);
    return o;
  }
  let u = (0, undefinedBinding16.f)();
  await (0, undefinedBinding18.y)({
    id: u,
    blob: l,
  });
  return {
    ...o,
    skill: {
      ...o.skill,
      localBlobID: u,
    },
  };
};
import "./ModelResponseParts/deleteSyncedBlobsViaCloudStorage.jsx";
import { deleteSkillPluginBlobs } from "./ModelResponseParts/deleteSkillPluginBlobs.jsx";
let deleteSkillPluginBlobsForPlugins = async ({ plugins }) => {
  Array.isArray(plugins) &&
    0 !== plugins.length &&
    (await Promise.all(
      plugins.filter(undefinedBinding20.Z).map((o) =>
        deleteSkillPluginBlobs({
          plugin: o,
        }),
      ),
    ));
};
let persistHydratedBlobID = async ({ pluginUUID, localBlobID }) => {
  let l = (await getAppStorage().get(INSTALLED_PLUGINS_STORAGE_KEY)) || [],
    u = false,
    c = l.map((l) =>
      l.uuid !== pluginUUID || l?.skill?.localBlobID === localBlobID
        ? l
        : ((u = true),
          {
            ...l,
            skill: {
              ...l.skill,
              localBlobID,
            },
          }),
    );
  if (u) {
    await getAppStorage().set(INSTALLED_PLUGINS_STORAGE_KEY, c);
    window.dispatchEvent(new Event(PLUGINS_UPDATED_EVENT));
  }
};
let inflightHydrations = new Map();
let skillResourceCache = createSkillResourceCache({
  maxBytes: 0x3200000,
});
import { ensureSkillPluginBlobHydrated } from "./ModelResponseParts/ensureSkillPluginBlobHydrated.jsx";
let loadSkillResourceFromLocalBlob = async ({ skillPlugin, path }) => {
  let l = skillPlugin?.skill || {},
    u = l.name || skillPlugin?.id || "unknown";
  if (0 === (Array.isArray(l.resourcesIndex) ? l.resourcesIndex : []).length)
    throw Error(`Skill "${u}" has no bundled resources to read.`);
  let c = await ensureSkillPluginBlobHydrated(skillPlugin),
    localBlobID = (c?.skill || {}).localBlobID;
  if (!localBlobID)
    throw Error(
      `Skill "${u}" is not fully installed on this device (missing local resource bundle). Reinstall the skill from the Plugins panel and try again.`,
    );
  let p = `${localBlobID}:${path}`;
  skillResourceCache.has(p) ||
    skillResourceCache.set(
      p,
      (async () => {
        let o = await (0, undefinedBinding18.W)(localBlobID);
        if (!o) throw Error("Skill resource bundle is empty.");
        return await (0, undefinedBinding20.q)({
          zipSource: o,
          path,
        });
      })(),
    );
  return await skillResourceCache.get(p);
};
var undefinedBinding22 = ChatUtilitiesApiBinding;
var undefinedBinding23 = ChatRuntimeContextApiBinding;
import { useFileUploader } from "./ModelResponseParts/useFileUploader.jsx";
var undefinedBinding24 = ProviderCatalogApiBinding;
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
  undefinedBinding,
  undefinedBinding5,
  SENSITIVE_BODY_KEYS,
  REDACTED_PLACEHOLDER,
  redactBodyObject,
  getOAuthStorageKey,
  ProviderCatalogApiBinding,
  PollAbortedError,
  wait,
  ChatUtilitiesSection1Binding,
  undefinedBinding7,
  undefinedBinding6,
  normalizeJSONValue,
  encodeFinalMessage,
  completesStream,
  EventEmitterAdapterApiBinding,
  DynamicContextManager,
  MAX_EXECUTION_COUNT,
  getLastHumanMessage,
  resolveEffectiveAgentAndModel,
  ChatUtilitiesApiBinding,
  undefinedBinding8,
  MemoryCommandRuntimeSection3Binding,
  ToolboxSection6Binding,
  undefinedBinding3,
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
  undefinedBinding2,
  BackgroundRequestTimeoutError,
  undefinedBinding10,
  CONTEXT_SUMMARY_PERCENTAGE_THRESHOLD,
  undefinedBinding11,
  MODEL_RESPONSE_STREAM_DELTA_VERSION,
  undefinedBinding12,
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
  undefinedBinding21,
  undefinedBinding20,
  undefinedBinding18,
  skillPluginNeedsBlobHydration,
  hydrateSkillPluginBlob,
  inflightHydrations,
  persistHydratedBlobID,
  undefinedBinding23,
  undefinedBinding22,
  ChatRuntimeContextApiBinding,
  undefinedBinding14,
  RemoteModelResponseGenerator,
  ChatStorageSection8Binding,
  ModelResponseGenerator,
  undefinedBinding15,
  loadSkillResourceFromLocalBlob,
  undefinedBinding24,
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
