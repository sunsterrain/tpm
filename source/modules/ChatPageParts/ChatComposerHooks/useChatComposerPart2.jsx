import { v4 as uuidv4 } from "uuid";
import * as React from "react";
import JsCookieJsCookie from "js-cookie";
import { resolveApiOrigin } from "../../ChatUtilities.jsx";
import { filterMemoriesByScopes } from "../../agents/MemoryCommandRuntime.jsx";
import "../ChatComposerHandlers/chatComposerCallback2.jsx";
import "../ChatComposerHandlers/chatComposerCallback3.jsx";
import "../../providers/OpenAIChatCompletionsAdapter.jsx";
import "@lingui/core";
import "../ChatComposerHandlers/chatComposerCallback4.jsx";
import "../ChatComposerHandlers/chatComposerCallback5.jsx";
import "../ChatComposerHandlers/chatComposerCallback6.jsx";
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
