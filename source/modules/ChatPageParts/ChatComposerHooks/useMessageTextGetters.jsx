import { v4 as uuidv4 } from "uuid";
import { useCallback } from "react";
import Cookies from "js-cookie";
import { resolveApiOrigin } from "../../ChatUtilities.jsx";
import { filterMemoriesByScopes } from "../../agents/MemoryCommandRuntime.jsx";
import "../ChatComposerHandlers/saveChatAttachments.jsx";
import "../ChatComposerHandlers/createResponseGenerator.jsx";
import "../../providers/OpenAIChatCompletionsAdapter.jsx";
import "@lingui/core";
import "../ChatComposerHandlers/generateMultiResponse.jsx";
import "../ChatComposerHandlers/subscribeToGenerator.jsx";
import "../ChatComposerHandlers/generateMainResponse.jsx";
export function useMessageTextGetters({
  fallbackCharacter,
  fallbackModel,
  firstAssistantMessage,
  getLatestUserMemories,
  systemCharacters,
  userCharacters,
}) {
  const getWelcomeMessages = () => [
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
  const findCharacterByTitle = useCallback(
    (value6) =>
      [...(userCharacters || []), ...(systemCharacters || [])].find(
        (item) => item.title === value6,
      ),
    [userCharacters, systemCharacters],
  );
  const listKnowledgeDocuments = async ({ tags = [] } = {}) => {
    const cloudToken = Cookies.get("typingmindcloud_token");
    if (!cloudToken) return "Knowledge base is not enabled";
    const apiOrigin = resolveApiOrigin() || window.location.origin;
    const response = await fetch(
      `${apiOrigin}/api/cloud/knowledge/context?tags=${encodeURIComponent(tags)}`,
      {
        headers: {
          Authorization: `Bearer ${cloudToken}`,
        },
      },
    );
    return await response.text();
  };
  const searchKnowledge = async ({ query, tags = [] } = {}) => {
    const cloudToken = Cookies.get("typingmindcloud_token");
    if (!cloudToken) return "Error: Knowledge base is not enabled";
    const apiOrigin = resolveApiOrigin() || window.location.origin;
    const response = await fetch(apiOrigin + "/api/cloud/knowledge/query", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + cloudToken,
      },
      body: JSON.stringify({
        query,
        tags,
      }),
    });
    return await response.text();
  };
  const readKnowledgeDocument = async ({
    documentID,
    chunkIndex,
    chunkCount = 1,
  } = {}) => {
    const cloudToken = Cookies.get("typingmindcloud_token");
    if (!cloudToken) return "Error: Knowledge base is not enabled";
    const apiOrigin = resolveApiOrigin() || window.location.origin;
    const response = await fetch(apiOrigin + "/api/cloud/knowledge/read", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + cloudToken,
      },
      body: JSON.stringify({
        documentID,
        chunkIndex,
        chunkCount,
      }),
    });
    return await response.text();
  };
  const getScopedMemories = useCallback(
    async ({ entity, entityID }) => {
      const latestUserMemories = await getLatestUserMemories();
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
    getWelcomeMessages,
    findCharacterByTitle,
    listKnowledgeDocuments,
    searchKnowledge,
    readKnowledgeDocument,
    getScopedMemories,
  };
}
