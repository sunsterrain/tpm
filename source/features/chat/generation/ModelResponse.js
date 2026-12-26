import { getBlob } from "../../../services/storage/ChatStorage.js";
import { ATTACHMENT_REF_TYPE } from "../../attachments/AttachmentReferenceResolver.js";
import { readSkillBundleFile } from "../../agents/skillBundles.js";
import { redactRequestBody } from "./redactRequestBody.js";
import { diffValues } from "./diffValues.js";
import { applyOperation } from "./applyOperation.js";
import { wrapperBootstrap } from "./wrapperBootstrap.js";
import { createSkillResourceCache } from "./createSkillResourceCache.js";
import { deleteSkillPluginBlobs } from "./deleteSkillPluginBlobs.js";
import { ensureSkillPluginBlobHydrated } from "./ensureSkillPluginBlobHydrated.js";
import { stripFileAttachmentTags, getMessageText } from "../conversation/messageText.js";
import { isSkillPlugin } from "../../agents/skills.js";
import { normalizeJSONValue, REDACTED_PLACEHOLDER } from "./modelResponseHelpers.js";

let sharedWrapper;
export class MCPSessionTerminatedError extends Error {
  constructor(message) {
    super(message);
    this.name = "MCPSessionTerminatedError";
  }
}

export class AuthenticationRequiredError extends Error {
  constructor(message, { responseHeaders, responseBodyText }) {
    super(message);
    this.responseHeaders = responseHeaders;
    this.responseBodyText = responseBodyText;
    this.name = "AuthenticationRequiredError";
  }
}

export class MCPClientError extends Error {}

const MAX_SERVER_HTTP_ACTION_RESPONSE_BYTES = 10 * 1024 * 1024;
const readServerResponseTextWithinLimit = async (response) => {
  if (!response.body) return "";
  const reader = response.body.getReader();
  const textDecoder = new TextDecoder();
  let receivedText = "";
  let receivedBytes = 0;
  for (;;) {
    const { done, value: chunk } = await reader.read();
    if (done) return receivedText + textDecoder.decode();
    receivedBytes += chunk.byteLength;
    if (receivedBytes > MAX_SERVER_HTTP_ACTION_RESPONSE_BYTES) {
      reader.cancel().catch(() => {});
      throw Error(
        `The HTTP response is larger than ${MAX_SERVER_HTTP_ACTION_RESPONSE_BYTES} bytes, the limit for a plugin's HTTP action.`,
      );
    }
    receivedText += textDecoder.decode(chunk, {
      stream: true,
    });
  }
};

export const readResponseText = async (url) => await url.text();
export const getOAuthAuthorizeURL = ({
  redirectURI,
  scope,
  state,
  responseType,
  clientID,
  authorizationURL,
  prompt,
  accessType,
}) => {
  const parsedURL = new URL(authorizationURL);
  parsedURL.searchParams.append("redirect_uri", redirectURI);
  parsedURL.searchParams.append("scope", scope);
  parsedURL.searchParams.append("state", state);
  parsedURL.searchParams.append("response_type", responseType);
  parsedURL.searchParams.append("client_id", clientID);
  parsedURL.searchParams.append("prompt", prompt);
  parsedURL.searchParams.append("access_type", accessType);
  return parsedURL.toString();
};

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
      if (lowerCased === "authorization" || lowerCased === "proxy-authorization") {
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

export const getOAuthStorageKey = (queryState) => `client_oauth_state_${queryState}`;

export const toPluginAuthRequiredDescriptor = (plugin) =>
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

export class PollAbortedError extends Error {
  constructor(message) {
    super(message);
    this.name = "PollAbortedError";
  }
}

export const wait = (delayMs, element) =>
  new Promise((resolve, reject) => {
    const timeoutID = setTimeout(() => {
      element?.removeEventListener("abort", handleReject);
      resolve();
    }, delayMs);
    const handleReject = () => {
      clearTimeout(timeoutID);
      reject(new PollAbortedError("Poll aborted during wait"));
    };
    element?.addEventListener("abort", handleReject, {
      once: true,
    });
  });

export class NoMCPConnectorError extends Error {
  constructor(message) {
    super(message);
    this.name = "NoMCPConnectorError";
  }
}

export class MCPConnectionTokenRefreshError extends Error {
  constructor({ message, connectionName, connectionID }) {
    super(message);
    this.name = "MCPConnectionTokenRefreshError";
    this.connectionName = connectionName;
    this.connectionID = connectionID;
  }
}

const estimateFileAttachmentCharacters = (attachment) => {
  const { metadata = {} } = attachment;
  return metadata?.characters || metadata?.size || attachment?.text?.length || 0;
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
        .reduce((accumulator, item) => accumulator + estimateFileAttachmentCharacters(item), 0)
    : 0;

export const getLastHumanMessage = (items = []) => {
  const message = items.filter((item) => item.role === "user").slice(-1)[0];
  const plainText = stripFileAttachmentTags(getMessageText(message?.content));
  return {
    message,
    text: plainText,
  };
};

const getLastHumanMessageCharacterLength = (messages = []) => {
  const { message, text } = getLastHumanMessage(messages);
  return (text?.length || 0) + getFileAttachmentsCharacterLength(message?.content);
};

export const resolveEffectiveAgentAndModel = async ({
  agent,
  modelInfo,
  lastUserMessage,
  getAgentByID,
  getModelByID,
}) => {
  const inlineCharacterInfo = lastUserMessage?.inlineCharacterInfo;
  const effectiveAgent = inlineCharacterInfo ? await getAgentByID(inlineCharacterInfo.id) : agent;
  const agentEnforcedModelInfo = effectiveAgent?.isEnforceDefaultModel
    ? await getModelByID(effectiveAgent.defaultModel)
    : null;
  return {
    effectiveAgent,
    effectiveModelInfo: agentEnforcedModelInfo || modelInfo,
    agentEnforcedModelInfo,
  };
};

export const MODEL_RESPONSE_STREAM_DELTA_VERSION = 1;
export function completesStream({ event, data }) {
  return event === "messagesAdded" && data.some((item) => item.role === "assistant");
}

export function encodeFinalMessage(streamEvent, previous) {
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
      const encodedFinalMessage = encodeFinalMessage(streamEvent, previous);
      previous = null;
      return encodedFinalMessage;
    }
    if (streamEvent.event !== "streamTextChunk") return streamEvent;
    if (streamEvent.data === null) {
      previous = null;
      return streamEvent;
    }
    const jsonValue = normalizeJSONValue(streamEvent.data, "");
    const changes = diffValues({
      previous,
      next: jsonValue,
    });
    previous = changes.reduce(applyOperation, previous);
    return {
      event: "d",
      data: changes,
    };
  };
}

export const MAX_EXECUTION_COUNT = 100;
export const CONTEXT_SUMMARY_PERCENTAGE_THRESHOLD = 0.7;
export const INTERNAL_MESSAGES_ADDED = Symbol("messagesAdded");
export class PluginTimeoutError extends Error {}

export class PluginAuthRequiredError extends Error {
  constructor(plugin) {
    super("Plugin authentication required");
    this.plugin = plugin;
  }
}

export class PluginMCPConnectionError extends Error {}

export class PluginOutputUploadError extends Error {}

export class BackgroundRequestTimeoutError extends Error {}

export class UnsupportedPluginModelError extends Error {}

const getCreatedFileRefs = (createdFiles) =>
  Array.isArray(createdFiles)
    ? createdFiles
        .filter((createdFile) => createdFile?.type === ATTACHMENT_REF_TYPE)
        .map(({ type, id }) => ({
          type,
          id,
        }))
    : [];

export const parseContentBlocksHTTPResponse = (json) => {
  try {
    return JSON.parse(json);
  } catch {
    throw Error(
      "The plugin is set to give text and files to the AI, but its HTTP response is not JSON. It must be a JSON object with a content array of blocks.",
    );
  }
};

export const BLOB_CACHE = {};
export function getPluginSandboxCSP(networkAccess) {
  return networkAccess
    ? ""
    : "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; img-src blob: data:; connect-src blob:; base-uri 'none'; form-action 'none'\">";
}

export function executionBootstrap() {
  window.addEventListener("message", async (event) => {
    if (event.source === window.parent && event.data?.type === "typingmind-plugin-execute") {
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

export function sandboxError(message) {
  const responseError = Error(message);
  responseError.code = "SESSION_TERMINATED";
  return responseError;
}

export function getWrapper() {
  let resolveReady;
  let rejectReady;
  if (sharedWrapper?.iframe.isConnected) return sharedWrapper;
  sharedWrapper?.destroy();
  const iframe = document.createElement("iframe");
  iframe.id = "plugins-sandbox-wrapper";
  iframe.name = "TypingMind Plugin Sandbox";
  iframe.title = iframe.name;
  iframe.sandbox = "allow-scripts allow-modals";
  iframe.style.display = "none";
  const clients = new Set();
  const promise = new Promise((resolve, reject) => {
    resolveReady = resolve;
    rejectReady = reject;
  });
  let hasLoaded = false;
  const result = {
    iframe,
    ready: promise,
    clients,
    destroy() {
      const removedError = sandboxError("Plugin sandbox wrapper was removed or reloaded.");
      mutationObserver.disconnect();
      iframe.onload = null;
      iframe.onerror = null;
      rejectReady(removedError);
      for (const item of [...clients]) item.fail(removedError);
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
      resolveReady();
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

export function getSandboxParamsExpression(text) {
  const json = typeof text == "string" ? text : JSON.stringify(text ?? {});
  return `JSON.parse(${JSON.stringify(json.trim() || "{}")})`;
}

export const SESSION_IDLE_TIMEOUT = 3_600_000;
export const MAX_SESSIONS = 10;
export const sessions = new Map();
export function unavailableSessionError() {
  const responseError = Error(
    "This session expired, was closed to free capacity, or is no longer available. Omit session_id to start a new session, reload the required attachments, and recreate any saved variables.",
  );
  responseError.code = "SESSION_UNAVAILABLE";
  responseError.executionStarted = false;
  return responseError;
}

export function destroySession(session) {
  sessions.delete(session.id);
  clearTimeout(session.expirationTimer);
  session.sandbox.destroy();
}

export function scheduleExpiration(session) {
  clearTimeout(session.expirationTimer);
  session.expiresAt = Date.now() + SESSION_IDLE_TIMEOUT;
  session.expirationTimer = setTimeout(() => destroySession(session), SESSION_IDLE_TIMEOUT);
}

export async function executeInSession({ session, id, untrustedCode, timeout }) {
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

export const deleteSkillPluginBlobsForPlugins = async ({ plugins }) => {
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

const skillResourceCache = createSkillResourceCache({
  maxBytes: 50 * 1024 * 1024,
});

export const loadSkillResourceFromLocalBlob = async ({ skillPlugin, path }) => {
  const skill = skillPlugin?.skill || {};
  const name = skill.name || skillPlugin?.id || "unknown";
  if ((Array.isArray(skill.resourcesIndex) ? skill.resourcesIndex : []).length === 0)
    throw Error(`Skill "${name}" has no bundled resources to read.`);
  const hydratedSkillPlugin = await ensureSkillPluginBlobHydrated(skillPlugin);
  const localBlobID = (hydratedSkillPlugin?.skill || {}).localBlobID;
  if (!localBlobID)
    throw Error(
      `Skill "${name}" is not fully installed on this device (missing local resource bundle). Reinstall the skill from the Plugins panel and try again.`,
    );
  const resourceKey = `${localBlobID}:${path}`;
  if (!skillResourceCache.has(resourceKey)) {
    skillResourceCache.set(
      resourceKey,
      (async () => {
        const zipSource = await getBlob(localBlobID);
        if (!zipSource) throw Error("Skill resource bundle is empty.");
        return await readSkillBundleFile({
          zipSource,
          path,
        });
      })(),
    );
  }
  return await skillResourceCache.get(resourceKey);
};
