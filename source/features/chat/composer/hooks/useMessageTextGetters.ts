import type { Agent } from "../../../../shared/types";
import { v4 as uuidv4 } from "uuid";
import { useCallback } from "react";
import Cookies from "js-cookie";
import { resolveApiOrigin } from "../../../../services/api/appUrls.ts";
import { filterMemoriesByScopes } from "../../../agents/memoryCommandRuntimeHelpers.ts";

export function useMessageTextGetters({
  fallbackCharacter,
  fallbackModel,
  firstAssistantMessage,
  getLatestUserMemories,
  systemCharacters,
  userCharacters,
}: {
  fallbackCharacter: Agent;
  fallbackModel: string;
  firstAssistantMessage: any;
  getLatestUserMemories: () => Promise<any>;
  systemCharacters: Agent[];
  userCharacters: Agent[];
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
    (title: string) =>
      [...(userCharacters || []), ...(systemCharacters || [])].find((item) => item.title === title),
    [userCharacters, systemCharacters],
  );
  const listKnowledgeDocuments = async ({ tags = [] }: { tags?: any } = {}) => {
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
  const searchKnowledge = async ({
    query,
    tags = [],
  }: { query?: string; tags?: string[] } = {}) => {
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
  }: { documentID?: string; chunkIndex?: number; chunkCount?: number } = {}) => {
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
    async ({ entity, entityID }: { entity: string; entityID: string }) => {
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
