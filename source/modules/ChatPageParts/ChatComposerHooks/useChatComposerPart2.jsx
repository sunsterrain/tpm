import { uuidv4 } from "../../state/UuidUtilities.jsx";
import * as React from "react";
import JsCookieJsCookie from "js-cookie";
import {
  resolveApiOrigin,
  defaultModelParameters as ChatUtilities_defaultModelParameters,
  defaultSystemPrompt,
  handleHistoryMessagesResponseID,
} from "../../ChatUtilities.jsx";
import { filterMemoriesByScopes } from "../../agents/MemoryCommandRuntime.jsx";
import { chatComposerCallback2 } from "../ChatComposerHandlers/chatComposerCallback2.jsx";
import { chatComposerCallback3 } from "../ChatComposerHandlers/chatComposerCallback3.jsx";
import { OpenAIChatCompletionsAdapter } from "../../providers/OpenAIChatCompletionsAdapter.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { chatComposerCallback4 } from "../ChatComposerHandlers/chatComposerCallback4.jsx";
import { chatComposerCallback5 } from "../ChatComposerHandlers/chatComposerCallback5.jsx";
import { chatComposerCallback6 } from "../ChatComposerHandlers/chatComposerCallback6.jsx";
export function useChatComposerPart2({
  fallbackCharacter,
  fallbackModel,
  firstAssistantMessage,
  getLatestUserMemories,
  systemCharacters,
  userCharacters,
}) {
  let callback21 = () => [
    ...(fallbackCharacter && fallbackCharacter.welcomeMessage
      ? [
          {
            role: "assistant",
            type: "character-welcome-message",
            content: fallbackCharacter.welcomeMessage,
            model: fallbackModel,
            uuid: uuidv4(),
            createdAt: new Date(),
          },
        ]
      : []),
    ...(firstAssistantMessage
      ? [
          {
            role: "assistant",
            type: "org-first-assistant-message",
            content: firstAssistantMessage,
            model: fallbackModel,
          },
        ]
      : []),
  ];
  let callback22 = React.useCallback(
    (value6) =>
      [...(userCharacters || []), ...(systemCharacters || [])].find(
        (item) => item.title === value6,
      ),
    [userCharacters, systemCharacters],
  );
  let helper = async ({ tags = [] } = {}) => {
    let value6 = JsCookieJsCookie.get("typingmindcloud_token");
    if (!value6) return "Knowledge base is not enabled";
    let apiOrigin = resolveApiOrigin() || window.location.origin,
      response2 = await fetch(
        `${apiOrigin}/api/cloud/knowledge/context?tags=${encodeURIComponent(tags)}`,
        {
          headers: {
            Authorization: `Bearer ${value6}`,
          },
        },
      );
    return await response2.text();
  };
  let helper2 = async ({ query: query2, tags = [] } = {}) => {
    let value6 = JsCookieJsCookie.get("typingmindcloud_token");
    if (!value6) return "Error: Knowledge base is not enabled";
    let apiOrigin = resolveApiOrigin() || window.location.origin,
      response2 = await fetch(apiOrigin + "/api/cloud/knowledge/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + value6,
        },
        body: JSON.stringify({
          query: query2,
          tags,
        }),
      });
    return await response2.text();
  };
  let helper3 = async ({ documentID, chunkIndex, chunkCount = 1 } = {}) => {
    let value6 = JsCookieJsCookie.get("typingmindcloud_token");
    if (!value6) return "Error: Knowledge base is not enabled";
    let apiOrigin = resolveApiOrigin() || window.location.origin,
      response2 = await fetch(apiOrigin + "/api/cloud/knowledge/read", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + value6,
        },
        body: JSON.stringify({
          documentID,
          chunkIndex,
          chunkCount,
        }),
      });
    return await response2.text();
  };
  let value30 = React.useCallback(
    async ({ entity, entityID }) => {
      let latestUserMemories = await getLatestUserMemories();
      return filterMemoriesByScopes({
        store: latestUserMemories,
        scopes: [
          {
            scope: entity,
            entityID,
          },
        ],
      });
    },
    [getLatestUserMemories],
  );
  return {
    callback21,
    callback22,
    helper,
    helper2,
    helper3,
    value30,
  };
}
