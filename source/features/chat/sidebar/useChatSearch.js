import { useState, useMemo, useEffect } from "react";
import { useSelectedChatSortOption } from "../history/chatListPreferences.js";
import { SORT_RECENT_FIRST, sortChatsBySelectedOption } from "./sortChatsBySelectedOption.js";
import { useDebouncedValue, useIsFirstRender } from "../../../shared/hooks/InteractionHooks.js";
import { useInstalledModels } from "../../models/useInstalledModels.js";
import { listModelsUsedInChats } from "./listModelsUsedInChats.js";
import { highlightChatMatches } from "../search/highlightChatMatches.jsx";
import { getChatModelIds } from "../generation/getChatModelIds.js";

/** The search text, the tag and model filters and the sort order, and the chats that are left after them. */
export function useChatSearch({ listedChats, searchChats, viewArchivedChats }) {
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
  const [tags, setTags] = useState([]);
  const [selectedModelIDs, setSelectedModelIDs] = useState([]);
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
              onFilter: (chat) => (viewArchivedChats ? chat.archivedAt : !chat.archivedAt),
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
        filteredChat.tags?.find((tag) => selectedTagNames.includes(tag.name));
      const matchesModels =
        !selectedModelIDs.length ||
        getChatModelIds(filteredChat).some((chatModelId) => selectedModelIDs.includes(chatModelId));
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
