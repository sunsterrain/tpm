import { addPromptCacheControl } from "../../chat/generation/requestPreparation.ts";
import type { Message } from "../../../shared/types";
function isAnthropicEndpoint({
  endpoint,
  headers,
}: {
  endpoint: string | URL | undefined;
  headers: Record<string, any>;
}) {
  let parsedUrl;
  const url = headers?.["x-target-endpoint"] || endpoint;
  if (!url) return false;
  try {
    parsedUrl = new URL(url);
  } catch (error) {
    return false;
  }
  return parsedUrl.hostname === "api.anthropic.com";
}

/** Marks the parts of the request that Claude may keep cached. */
export function addClaudePromptCaching({
  body,
  systemMessage,
  claudeMessages,
  promptCachingEnabled,
  endpoint,
  requestHeaders,
}: {
  body: any;
  systemMessage: Message;
  claudeMessages: Message[];
  promptCachingEnabled: any;
  endpoint: string | URL | undefined;
  requestHeaders: (...args: any[]) => any;
}) {
  const mode = promptCachingEnabled === "extended" ? "1h" : "5m";
  const [cachedSystemMessage] = addPromptCacheControl({
    messages: [systemMessage],
    mode,
  });
  if (
    isAnthropicEndpoint({
      endpoint,
      headers: requestHeaders,
    })
  ) {
    body.cache_control = {
      type: "ephemeral",
      ttl: mode,
    };
  } else {
    claudeMessages = addPromptCacheControl({
      messages: claudeMessages,
      mode,
    });
  }
  return {
    ...body,
    ...(cachedSystemMessage?.content
      ? {
          system: cachedSystemMessage.content,
        }
      : {}),
    messages: claudeMessages,
  };
}
