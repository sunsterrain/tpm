import type { Chat, Model } from "../../../shared/types";
import { useState, useMemo, useEffect } from "react";
import { useSelectedChatSortOption } from "../history/chatListPreferences.ts";
import { SORT_RECENT_FIRST, sortChatsBySelectedOption } from "./sortChatsBySelectedOption.ts";
import { useDebouncedValue, useIsFirstRender } from "../../../shared/hooks/InteractionHooks.ts";
import { useInstalledModels } from "../../models/useInstalledModels.ts";
import { MODEL_CATALOG } from "../../providers/providerCatalogConstants.ts";
import { highlightChatMatches } from "../search/highlightChatMatches.tsx";
import { getChatModelIds } from "../generation/getChatModelIds.ts";

// The models used by the listed chats, sorted by title, for the sidebar's model filter.
const listModelsUsedInChats = (listedChats: Chat[], allModels: Model[]) => {
  const modelsByID = new Map<any, any>();
  for (const chat of listedChats) {
    for (const chatModelId of getChatModelIds(chat)!) {
      if (!chatModelId || modelsByID.has(chatModelId)) continue;
      const chatModel =
        allModels.find((model) => model.id === chatModelId) ||
        MODEL_CATALOG.find((catalogModel) => catalogModel.id === chatModelId);
      const modelInfo = chat.modelInfo?.id === chatModelId ? chat.modelInfo : null;
      modelsByID.set(chatModelId, {
        id: chatModelId,
        title: chatModel?.title || modelInfo?.title || chatModelId,
        iconUrl: chatModel?.iconUrl || modelInfo?.iconUrl,
      });
    }
  }
  return Array.from(modelsByID.values()).sort((left, right) =>
    left.title.localeCompare(right.title),
  );
};

/** The search text, the tag and model filters and the sort order, and the chats that are left after them. */
export function useChatSearch({
  listedChats,
  searchChats,
  viewArchivedChats,
}: {
  listedChats: Chat[];
  searchChats: (
    debouncedValue: string,
    value: { onFilter: (chat: Chat) => string | number | boolean | Date | null | undefined },
  ) => any;
  viewArchivedChats: boolean;
}) {
  const [searchText, setSearchText] = useState("");
  const [selectedChatSortOption, setSelectedChatSortOption] =
    useSelectedChatSortOption(SORT_RECENT_FIRST);
  const sortedChats = useMemo(
    () => sortChatsBySelectedOption(listedChats, selectedChatSortOption),
    [listedChats, selectedChatSortOption],
  );
  const [searchResults, setSearchResults] = useState({
    filteredChats: sortedChats,
    highlighted: {},
  });
  const debouncedValue = useDebouncedValue(searchText, 500);
  const [tags, setTags] = useState<any[]>([]);
  const [selectedModelIDs, setSelectedModelIDs] = useState<any[]>([]);
  const { allModels } = useInstalledModels();
  const models = useMemo(
    () => listModelsUsedInChats(listedChats, allModels),
    [listedChats, allModels],
  );
  const isFirstRender = useIsFirstRender();
  useEffect(() => {
    if (!isFirstRender && searchText.trim().length < 2) {
      setSearchResults({
        filteredChats: sortedChats,
        highlighted: {},
      });
    }
  }, [sortedChats, searchText]);
  useEffect(() => {
    if (!isFirstRender) {
      (async () => {
        if (debouncedValue.trim().length >= 2) {
          const searchChatsResult = highlightChatMatches(
            await searchChats(debouncedValue, {
              onFilter: (chat: Chat) => (viewArchivedChats ? chat.archivedAt : !chat.archivedAt),
            }),
          );
          const sortedChats = sortChatsBySelectedOption(
            searchChatsResult.filteredChats,
            selectedChatSortOption,
          );
          setSearchResults({
            ...searchChatsResult,
            filteredChats: sortedChats,
          });
        }
      })();
    }
  }, [searchChats, sortedChats, debouncedValue, viewArchivedChats, selectedChatSortOption]);
  const { filteredChats, highlighted } = useMemo(() => {
    const selectedTagNames = tags.map((tag) => tag.name);
    const matchingChats = searchResults.filteredChats.filter((filteredChat) => {
      const matchesTags =
        !selectedTagNames.length ||
        filteredChat.tags?.find((tag: any) => selectedTagNames.includes(tag.name));
      const matchesModels =
        !selectedModelIDs.length ||
        getChatModelIds(filteredChat)!.some((chatModelId) =>
          selectedModelIDs.includes(chatModelId),
        );
      return matchesTags && matchesModels;
    });
    return {
      ...searchResults,
      filteredChats: matchingChats,
    };
  }, [searchResults, tags, selectedModelIDs]);
  return {
    searchText,
    setSearchText,
    selectedChatSortOption,
    setSelectedChatSortOption,
    tags,
    setTags,
    selectedModelIDs,
    setSelectedModelIDs,
    models,
    filteredChats,
    highlighted,
  };
}
