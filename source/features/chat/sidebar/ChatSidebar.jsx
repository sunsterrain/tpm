import { highlightChatMatches } from "../search/highlightChatMatches.jsx";
import { LazyRenderContainer } from "../../../shared/ui/LazyRenderContainer.jsx";
import { SidebarBeginningPart } from "./SidebarBeginningPart.jsx";
import { SidebarMiddlePart } from "./SidebarMiddlePart.jsx";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { normalizeFolderOrder } from "./normalizeFolderOrder.js";
import { SORT_RECENT_FIRST, sortChatsBySelectedOption } from "./sortChatsBySelectedOption.js";
import { getChatModelIds } from "../generation/getChatModelIds.js";
import { FolderDepthLines } from "./FolderDepthLines.jsx";
import { NavSecuritySection } from "../../account/NavSecuritySection.jsx";
import { SidebarChatItem } from "./SidebarChatItem.jsx";
import { useCompactSidebarLine, useSidebarColorHue } from "../../settings/appearancePreferences.js";
import {
  useFolderCategoryExpanded,
  useDeletedFolderIDs,
  useSavedFolderOpenState,
  useSelectedChatSortOption,
  useFolderList,
} from "../history/chatListPreferences.js";
import { RightToLeftLayoutUtilities } from "../../../i18n/RightToLeftLayoutUtilities.js";
import { v4 as uuidv4 } from "uuid";
import { MODEL_CATALOG } from "../../providers/providerCatalogConstants.js";
import { useInstalledModels } from "../../models/useInstalledModels.js";
import { useDebouncedValue, useIsFirstRender } from "../../../shared/hooks/InteractionHooks.js";
import { DEFAULT_SIDEBAR_COLOR_HUE } from "../../../shared/utils/colors.js";
import { asArray } from "../../../shared/utils/data.js";
import { isWideViewport } from "../../../shared/utils/browser.js";
import { buildFolderTree } from "../history/chatList.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { FOLLOW_APP_THEME } from "../../../shared/constants/ApplicationConstants.js";
import { useResolvedSidebarTheme } from "../../settings/useResolvedSidebarTheme.js";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { DraggableItem } from "./DraggableItem.jsx";
import { ChatFolder } from "./ChatFolder.jsx";
import { FolderRenderHeader } from "./FolderRenderHeader.jsx";
import { UnsyncedChatsReminder } from "../../backup/UnsyncedChatsReminder.jsx";
import { OnboardingChecklist } from "../../workspace/OnboardingChecklist.jsx";
import { LockedApiKeysNotice } from "../../providers/LockedApiKeysNotice.jsx";
import { UpgradeOfferBadge } from "../../account/UpgradeOfferBadge.jsx";
import * as StyledJsxStyle from "styled-jsx/style";
import { FolderSelectDialog } from "./FolderSelectDialog.jsx";
import { FolderDeleteDialog } from "./FolderDeleteDialog.jsx";
import { ChatTagsDialog } from "./ChatTagsDialog.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { ShowMoreChatsButton } from "../ui/ShowMoreChatsButton.jsx";
import { DemoInstanceLabel, SidebarContentColumn } from "./ChatSidebarElements.jsx";

export const ChatSidebar = memo(function ChatSidebar({
  chats,
  syncFailureReasonByChatID,
  searchChats,
  moveChatsToFolder,
  chatsLoaded,
  chatID,
  onArchiveChat,
  onArchiveMultipleChats,
  onUnarchiveChat,
  onUnarchiveMultipleChats,
  onDeleteChats,
  onEditChatTitle,
  onNewChatRequested,
  onCreateNewChatInFolder,
  onChatSelected,
  setSidebarOpen,
  hostConfig,
  onToggleFavorite,
  globalLoading = {},
  onUpdateChatTags,
  onDuplicateChat,
  onProfileClick,
  onExportChats,
  setOpenDecrypt,
  setOpenAPIKeysPopup,
  setOpenCloudLoginPopup,
  licenseVerified,
  setOpenBuy,
  onProjectSettingsClick,
  onOpenShareChatPopup,
  licensePlan,
  viewArchivedChats,
  setViewArchivedChats,
  cloudTokenPayload,
  onReviewUnsyncedChats,
  getAgentByID,
  setOpenSecurityPopup,
}) {
  const [folderCategoryExpanded, setFolderCategoryExpanded] = useFolderCategoryExpanded(true);
  const [isMounted, setIsMounted] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [clientX, setClientX] = useState(null);
  const [folderList, setFolderList] = useFolderList([]);
  const edit = useCallback(
    (getFolderDescendants) => {
      setFolderList((previousFolderList) =>
        normalizeFolderOrder(
          typeof getFolderDescendants == "function"
            ? getFolderDescendants(previousFolderList)
            : getFolderDescendants,
        ),
      );
    },
    [setFolderList],
  );
  const [deletedFolderIDs, setDeletedFolderIDs] = useDeletedFolderIDs([]);
  const [lastSelectedChatID, setLastSelectedChatID] = useState(null);
  const [compactSidebarLine] = useCompactSidebarLine(false);
  const [savedFolderOpenState, setSavedFolderOpenState] = useSavedFolderOpenState({});
  const [selectedChatSortOption, setSelectedChatSortOption] =
    useSelectedChatSortOption(SORT_RECENT_FIRST);
  const [folderPicker, setFolderPicker] = useState(null);
  const [folderDeletion, setFolderDeletion] = useState(null);
  const [chat, setChat] = useState(null);
  const [newFolderIDs, setNewFolderIDs] = useState(new Set());
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  const [sidebarColorHue] = useSidebarColorHue(DEFAULT_SIDEBAR_COLOR_HUE);
  const hostSidebarColorHue = Number.isInteger(hostConfig?.sidebarColorHue)
    ? hostConfig.sidebarColorHue
    : sidebarColorHue;
  const moveToFolder = useCallback(({ onFolderSelected, excludedFolderIDs = [] }) => {
    setFolderPicker({
      onFolderSelected,
      excludedFolderIDs,
    });
  }, []);
  const handleMoveToFolder = useCallback(
    (listedChat) => {
      moveToFolder({
        onFolderSelected: async (targetFolderID) => {
          await moveChatsToFolder(
            [listedChat.id],
            targetFolderID === "ROOT" ? null : targetFolderID,
          );
        },
      });
    },
    [moveToFolder, moveChatsToFolder],
  );
  const moveFolder = useCallback(
    (id, parentID) => {
      edit((items) => {
        const index = asArray(items).findIndex((item) => item.id === id);
        if (index === -1) return items;
        const updatedFolders = [...items];
        updatedFolders[index] = {
          ...updatedFolders[index],
          parentID: parentID === "ROOT" ? null : parentID,
          updatedAt: new Date(),
          syncedAt: null,
        };
        return updatedFolders;
      });
    },
    [edit],
  );
  const onMoveToFolder = useCallback(
    (folder) => {
      const collectDescendantIDs = (id, items) => {
        const folderIDs = [];
        for (const item of items.filter((childFolder) => childFolder.parentID === id)) {
          folderIDs.push(item.id);
          folderIDs.push(...collectDescendantIDs(item.id, items));
        }
        return folderIDs;
      };
      const descendantIDs = collectDescendantIDs(folder.id, asArray(folderList));
      moveToFolder({
        onFolderSelected: async (targetFolderID) => {
          moveFolder(folder.id, targetFolderID);
        },
        excludedFolderIDs: [folder.id, ...descendantIDs],
      });
    },
    [moveToFolder, moveFolder, folderList],
  );
  const handleFolderSelected = useCallback(
    async (folderID) => {
      if (folderPicker?.onFolderSelected) {
        await folderPicker.onFolderSelected(folderID);
      }
      setFolderPicker(null);
    },
    [folderPicker],
  );
  const listedChats = useMemo(
    () => chats.filter((chat) => (viewArchivedChats ? chat.archivedAt : !chat.archivedAt)),
    [chats, viewArchivedChats],
  );
  const archivedChats = useMemo(() => chats.filter((chat) => chat.archivedAt), [chats]);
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
  const models = useMemo(() => {
    const map = new Map();
    for (const getChat of listedChats) {
      for (const chatModelId of getChatModelIds(getChat)) {
        if (!chatModelId || map.has(chatModelId)) continue;
        const found =
          allModels.find((model) => model.id === chatModelId) ||
          MODEL_CATALOG.find((catalogModel) => catalogModel.id === chatModelId);
        const modelInfo = getChat.modelInfo?.id === chatModelId ? getChat.modelInfo : null;
        map.set(chatModelId, {
          id: chatModelId,
          title: found?.title || modelInfo?.title || chatModelId,
          iconUrl: found?.iconUrl || modelInfo?.iconUrl,
        });
      }
    }
    return Array.from(map.values()).sort((left, right) => left.title.localeCompare(right.title));
  }, [listedChats, allModels]);
  const isFirstRender = useIsFirstRender();
  const [isSelecting, setIsSelecting] = useState(false);
  const [selectedChatIDs, setSelectedChatIDs] = useState([]);
  const [visibleRangeByFolder, setVisibleRangeByFolder] = useState({});
  const [visibleChatIDs, setVisibleChatIDs] = useState([]);
  const [isConfirmingBulkDelete, setIsConfirmingBulkDelete] = useState(false);
  useEffect(() => {
    let timeoutID;
    if (isConfirmingBulkDelete) {
      timeoutID = setTimeout(() => {
        setIsConfirmingBulkDelete(false);
      }, 2e3);
      return () => {
        clearTimeout(timeoutID);
      };
    }
  }, [isConfirmingBulkDelete]);
  useEffect(() => {
    setIsMounted(true);
  }, []);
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
  const handleIconTextButtonClick = async () => {
    if (!((await onNewChatRequested()) !== chatID && isWideViewport())) {
      setSidebarOpen(false);
    }
    setTimeout(() => {
      const elementById = document.getElementById("chat-input-textbox");
      if (elementById) {
        elementById.focus();
      }
    }, 100);
  };
  const handleEdit = (folder) => {
    edit((items) => {
      const index = asArray(items).findIndex((item) => item.id === folder.id);
      const updatedFolders = [...items];
      updatedFolders[index] = {
        ...folder,
        updatedAt: new Date(),
        syncedAt: null,
      };
      return updatedFolders;
    });
  };
  const collectDescendantFolderIDs = useCallback((id, items) => {
    const folderIDs = [];
    for (const item of items.filter((childFolder) => childFolder.parentID === id)) {
      folderIDs.push(item.id);
      folderIDs.push(...collectDescendantFolderIDs(item.id, items));
    }
    return folderIDs;
  }, []);
  const getDeletionCounts = useCallback(
    (id) => {
      const items = [id, ...collectDescendantFolderIDs(id, asArray(folderList))];
      const visibleChats = listedChats.filter((getChat) => items.includes(getChat.folderID));
      const subfoldersCount = items.length - 1;
      return {
        chatsCount: visibleChats.length,
        subfoldersCount,
      };
    },
    [collectDescendantFolderIDs, folderList, listedChats],
  );
  const deleteFolder = useCallback(
    (id) => {
      const items = [id, ...collectDescendantFolderIDs(id, asArray(folderList))];
      setDeletedFolderIDs((previousDeletedFolderIDs) => [...previousDeletedFolderIDs, ...items]);
      edit(asArray(folderList).filter((folder) => !items.includes(folder.id)));
      const selectedDeletableChatIDs = listedChats
        .filter((getChat) => items.includes(getChat.folderID))
        .map((getChat) => getChat.id);
      if (selectedDeletableChatIDs.length > 0) {
        onDeleteChats(selectedDeletableChatIDs);
      }
    },
    [collectDescendantFolderIDs, folderList, listedChats, onDeleteChats, setDeletedFolderIDs, edit],
  );
  const stopSelecting = () => {
    setIsSelecting(false);
    setSelectedChatIDs([]);
  };
  const selectChatRange = useCallback(
    (targetChatID, event) => {
      const chatIDIndex = lastSelectedChatID
        ? visibleChatIDs.findIndex((chatID) => chatID === lastSelectedChatID)
        : -1;
      const visibleChatIDIndex = visibleChatIDs.findIndex((chatID) => chatID === targetChatID);
      if (event.shiftKey && chatIDIndex !== -1 && chatIDIndex !== visibleChatIDIndex) {
        setSelectedChatIDs((previousItems) => {
          const items =
            chatIDIndex < visibleChatIDIndex
              ? visibleChatIDs.slice(chatIDIndex, visibleChatIDIndex + 1)
              : visibleChatIDs.slice(visibleChatIDIndex, chatIDIndex + 1);
          const isMissing = !!selectedChatIDs.find((chatID) => chatID === lastSelectedChatID);
          let remainingItems = previousItems.filter(
            (previousItem) => !items.includes(previousItem),
          );
          if (isMissing) {
            remainingItems = [...remainingItems, ...items];
          }
          return remainingItems;
        });
      } else {
        setSelectedChatIDs((previousItems) =>
          previousItems.includes(targetChatID)
            ? previousItems.filter((previousItem) => previousItem !== targetChatID)
            : [...previousItems, targetChatID],
        );
      }
      setLastSelectedChatID(targetChatID);
    },
    [visibleChatIDs, lastSelectedChatID, selectedChatIDs],
  );
  const onCheck = useMemo(
    () =>
      isSelecting
        ? (listedChat, event) => {
            if (isSelecting) {
              selectChatRange(listedChat.id, event);
            }
          }
        : null,
    [selectChatRange, isSelecting],
  );
  const handleDelete = useCallback(
    (targetChatID) => onDeleteChats([targetChatID]),
    [onDeleteChats],
  );
  const handleSelectTag = useCallback((tag) => setTags([tag]), []);
  const handleOpenTagsPopup = useCallback((chat) => {
    setChat(chat);
  }, []);
  const handleExport = useCallback(
    (targetChatID) => onExportChats([targetChatID]),
    [onExportChats],
  );
  const handleSelect = useCallback(
    (listedChat) => {
      onChatSelected(listedChat, {
        search: searchText,
      });
      if (isWideViewport()) {
        if (listedChat.id === chatID) {
          setSidebarOpen(false);
          setTimeout(() => {
            const elementById = document.getElementById("chat-input-textbox");
            if (elementById) {
              elementById.focus();
            }
          }, 200);
        }
      } else setSidebarOpen(false);
    },
    [onChatSelected, searchText, setSidebarOpen, chatID],
  );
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
  const handleForEach = useMemo(() => {
    const result = {
      ROOT: [],
    };
    for (const folder of asArray(folderList)) result[folder.id] = [];
    filteredChats.forEach((filteredChat) => {
      if (filteredChat.folderID && result[filteredChat.folderID]) {
        result[filteredChat.folderID].push(filteredChat);
      } else {
        result.ROOT.push(filteredChat);
      }
    });
    return result;
  }, [filteredChats, folderList]);
  const folders = useMemo(
    () =>
      buildFolderTree(asArray(folderList)).map((item) => {
        const childrenCount = (handleForEach[item.id] || []).length + (item.children?.length || 0);
        return {
          ...item,
          childrenCount,
        };
      }),
    [folderList, handleForEach],
  );
  const areParentsOpen = useCallback(
    (childFolder) => {
      if (!childFolder.parentID) return true;
      const matchingFolder = folders.find((folder) => folder.id === childFolder.parentID);
      return (
        !matchingFolder ||
        (!!savedFolderOpenState[matchingFolder.id] && areParentsOpen(matchingFolder))
      );
    },
    [folders, savedFolderOpenState],
  );
  const visibleFolders = useMemo(
    () =>
      folders
        .filter((folder) => areParentsOpen(folder))
        .filter((folder) => {
          const list = handleForEach[folder.id] || [];
          return (
            (!searchText && !tags.length && !selectedModelIDs.length && !viewArchivedChats) ||
            !!list.length
          );
        }),
    [folders, handleForEach, areParentsOpen, searchText, tags, selectedModelIDs, viewArchivedChats],
  );
  const handleDeleteFolder = useCallback(
    (folder) => {
      const deletionCounts = getDeletionCounts(folder.id);
      if (deletionCounts.chatsCount === 0 && deletionCounts.subfoldersCount === 0) {
        deleteFolder(folder.id);
      } else {
        setFolderDeletion({
          folder,
          onConfirmed: () => {
            deleteFolder(folder.id);
          },
        });
      }
    },
    [getDeletionCounts, deleteFolder],
  );
  const matchingChat = useMemo(() => chats.find((chat) => chat.id === chatID), [chats, chatID]);
  useEffect(() => {
    if (!matchingChat) return;
    const folderID =
      matchingChat.folderID && handleForEach[matchingChat.folderID]
        ? matchingChat.folderID
        : "ROOT";
    const index = (handleForEach[folderID] || [])?.findIndex((item) => item.id === matchingChat.id);
    if (index < 0) return;
    const { start = 0, end = 19 } = visibleRangeByFolder[folderID] || {};
    if (!(index >= start && index <= end)) {
      setVisibleRangeByFolder((previousRecord) => ({
        ...previousRecord,
        [folderID]: {
          start: index,
          end: Math.min(handleForEach[folderID].length - 1, index + 20),
        },
      }));
    }
  }, [handleForEach, matchingChat, visibleRangeByFolder]);
  useEffect(() => {
    setVisibleChatIDs(() =>
      [
        ...asArray(folderList).map((folder) => handleForEach[folder.id] || []),
        handleForEach.ROOT || [],
      ]
        .flat()
        .map((item) => item.id),
    );
  }, [handleForEach, folderList]);
  if (!isMounted) return null;
  const isSearchActive = searchText.trim().length >= 2;
  const renderFolderChildren = (draggableContainer, depth) => {
    const value7Entry = handleForEach[draggableContainer] || [];
    const length = value7Entry.length;
    const end = visibleRangeByFolder[draggableContainer]?.end || 19;
    return (
      <>
        {visibleRangeByFolder[draggableContainer]?.start && !isSearchActive ? (
          <Stack
            position="relative"
            padding="2"
            style={{
              paddingInlineStart: `calc(${16 * depth}px)`,
            }}
          >
            <FolderDepthLines depth={depth} />
            <ShowMoreChatsButton
              data-element-id="sidebar-show-earlier-chats-button"
              data-element-key={draggableContainer}
              onClick={() => {
                setVisibleRangeByFolder((previousRecord) => ({
                  ...previousRecord,
                  [draggableContainer]: {
                    ...previousRecord[draggableContainer],
                    start: Math.max(0, (previousRecord[draggableContainer]?.start || 0) - 20),
                  },
                }));
              }}
              className={
                resolvedSidebarTheme === "always-dark"
                  ? "hover:bg-white/10 active:bg-white/15 text-white/70 hover:text-white/90"
                  : "hover:bg-slate-900/10 active:bg-slate-900/15 dark:hover:bg-white/10 dark:active:bg-white/15 text-slate-900/70 hover:text-slate-900/90 dark:text-white/70 dark:hover:text-white/90"
              }
            >
              <Trans
                id="d4CyQZ"
                /* Show more chats ({0}) */ values={{
                  0: visibleRangeByFolder[draggableContainer]?.start,
                }}
              />
            </ShowMoreChatsButton>
          </Stack>
        ) : null}
        {value7Entry
          .slice(
            isSearchActive ? 0 : visibleRangeByFolder[draggableContainer]?.start || 0,
            visibleRangeByFolder[draggableContainer]?.end + 1 || 20,
          )
          .map((item, index) => {
            const renderDraggableChat = ({
              chat,
              draggableContainer,
              initialInView,
              depth = 0,
            }) => (
              <DraggableItem
                id={chat.id}
                data={{
                  chat,
                  depth,
                  container: draggableContainer,
                }}
                key={chat.id}
              >
                <LazyRenderContainer
                  className="flex"
                  minHeight={compactSidebarLine ? 36 : 56}
                  initialInView={initialInView}
                  key={chat.id}
                >
                  <SidebarChatItem
                    chat={chat}
                    onMoveToFolder={handleMoveToFolder}
                    thin={compactSidebarLine}
                    onToggleFavorite={onToggleFavorite}
                    highlightedTitle={highlighted[chat.id]?.title}
                    highlightedPreview={highlighted[chat.id]?.preview}
                    onSelect={handleSelect}
                    selected={chat.id === chatID}
                    syncFailureReason={syncFailureReasonByChatID?.get(chat.id)}
                    onDelete={handleDelete}
                    onArchive={onArchiveChat}
                    onUnarchive={onUnarchiveChat}
                    onEditName={onEditChatTitle}
                    loading={globalLoading[chat.id]}
                    checked={selectedChatIDs?.includes(chat.id)}
                    onCheck={onCheck}
                    overrideBotAvatarURL={
                      hostConfig && hostConfig.useLogoAsChatAvatar
                        ? hostConfig.botAvatarURL
                        : undefined
                    }
                    fallbackAvatarURL={hostConfig.botAvatarURL}
                    onSelectTag={handleSelectTag}
                    onExport={handleExport}
                    onDuplicate={onDuplicateChat}
                    onOpenShareChatPopup={onOpenShareChatPopup}
                    onOpenTagsPopup={handleOpenTagsPopup}
                    showShareMenu={isChatFeatureEnabled(
                      "actionButtons.share",
                      hostConfig.chatFeatures,
                    )}
                    depth={depth}
                  />
                </LazyRenderContainer>
              </DraggableItem>
            );
            return renderDraggableChat({
              chat: item,
              draggableContainer,
              initialInView: index < 10,
              depth,
            });
          })}
        {end < length - 1 ? (
          <Stack
            position="relative"
            padding="2"
            style={{
              paddingInlineStart: `calc(${16 * depth}px)`,
            }}
          >
            <FolderDepthLines depth={depth} />
            <ShowMoreChatsButton
              data-element-id="sidebar-show-more-chats-button"
              data-element-key={draggableContainer}
              onClick={() => {
                setVisibleRangeByFolder((previousRecord) => ({
                  ...previousRecord,
                  [draggableContainer]: {
                    ...previousRecord[draggableContainer],
                    end: Math.min(end + 20, length - 1),
                  },
                }));
              }}
              className={
                resolvedSidebarTheme === "always-dark"
                  ? "hover:bg-white/10 active:bg-white/15 text-white/70 hover:text-white/90"
                  : "hover:bg-slate-900/10 active:bg-slate-900/15 dark:hover:bg-white/10 dark:active:bg-white/15 text-slate-900/70 hover:text-slate-900/90 dark:text-white/70 dark:hover:text-white/90"
              }
            >
              <Trans
                id="d4CyQZ"
                /* Show more chats ({0}) */ values={{
                  0: length - 1 - end,
                }}
              />
            </ShowMoreChatsButton>
          </Stack>
        ) : null}
      </>
    );
  };
  const renderHeader = (folder, dragHandle) => (
    <ChatFolder
      folder={folder}
      depth={folder.depth}
      onProjectSettingsClick={onProjectSettingsClick}
      onEdit={handleEdit}
      onDeleteFolder={handleDeleteFolder}
      onMoveToFolder={onMoveToFolder}
      dragHandle={dragHandle}
      onAddNewChat={() => onCreateNewChatInFolder(folder)}
      onAddNewFolder={() => {
        const id = folder.id;
        const newFolderID = "fo-" + uuidv4();
        edit((items) => {
          const sorted = [...items].sort((left, right) => (left.order || 0) - (right.order || 0));
          const index = sorted.findIndex((item) => item.id === id);
          if (index === -1)
            return [
              {
                id: newFolderID,
                title: i18n._({
                  id: "cD8LMQ" /* New Subfolder */,
                }),
                createdAt: new Date(),
                updatedAt: new Date(),
                syncedAt: null,
                parentID: id,
              },
              ...sorted,
            ].map((item, lastSelectedIndex) => ({
              ...item,
              order: lastSelectedIndex,
            }));
          let amount = index + 1;
          while (amount < sorted.length && sorted[amount].parentID === id) amount++;
          const options = {
            id: newFolderID,
            title: i18n._({
              id: "cD8LMQ" /* New Subfolder */,
            }),
            createdAt: new Date(),
            updatedAt: new Date(),
            syncedAt: null,
            parentID: id,
          };
          return [...sorted.slice(0, amount), options, ...sorted.slice(amount)].map(
            (item, index) => ({
              ...item,
              order: index,
            }),
          );
        });
        setSavedFolderOpenState((previousSavedFolderOpenState) => ({
          ...previousSavedFolderOpenState,
          [id]: true,
        }));
        setNewFolderIDs((previousState) => new Set([...previousState, newFolderID]));
      }}
      getAgentByID={getAgentByID}
      isNewlyCreated={newFolderIDs.has(folder.id)}
      onEditStarted={() => {
        setNewFolderIDs((previousState) => {
          const previousStateSet = new Set(previousState);
          previousStateSet.delete(folder.id);
          return previousStateSet;
        });
      }}
      open={savedFolderOpenState[folder.id] ?? false}
      setOpen={(open) =>
        setSavedFolderOpenState((previousSavedFolderOpenState) => ({
          ...previousSavedFolderOpenState,
          [folder.id]: open,
        }))
      }
      compactStyle={compactSidebarLine}
    />
  );
  const renderFolder = (folder) => (
    <FolderRenderHeader folder={folder} renderHeader={renderHeader} key={folder.id}>
      {savedFolderOpenState[folder.id] ? (
        <>
          {visibleFolders.filter((item) => item.parentID === folder.id).map(renderFolder)}
          {renderFolderChildren(folder.id, folder.depth + 1)}
        </>
      ) : null}
    </FolderRenderHeader>
  );
  const isWorkspaceBarHidden = !isChatFeatureEnabled("showWorkspaceBar", hostConfig.chatFeatures);
  return (
    <SidebarContentColumn
      onTouchMove={(event) => {
        if (
          clientX &&
          RightToLeftLayoutUtilities(event.touches[0].clientX - clientX) < -100 &&
          window.getSelection()?.toString?.() === ""
        ) {
          setSidebarOpen(false);
        }
      }}
      onTouchStart={(event) => {
        setClientX(event.touches[0].clientX);
      }}
      onTouchEnd={() => {
        setClientX(null);
      }}
    >
      <Column id="navbar" grow className="jsx-7078ffb922cb3c38">
        <nav
          data-element-id="side-bar-background"
          className={
            "jsx-7078ffb922cb3c38 " +
            (joinClassNames(
              resolvedSidebarTheme === "always-dark"
                ? "bg-[color:--sidebar-color]"
                : "text-slate-900 dark:text-white bg-slate-100 dark:bg-[color:--sidebar-color]",
              "flex flex-col h-[calc(100dvh)] md:h-svh md:ps-[--workspace-width] pb-[--workspace-height] md:pb-0",
            ) || "")
          }
        >
          <SidebarBeginningPart
            resolvedSidebarTheme={resolvedSidebarTheme}
            handleIconTextButtonClick={handleIconTextButtonClick}
            hue={hostSidebarColorHue}
            hostConfig={hostConfig}
            onProfileClick={onProfileClick}
            isWorkspaceBarHidden={isWorkspaceBarHidden}
            setSidebarOpen={setSidebarOpen}
            searchText={searchText}
            setSearchText={setSearchText}
            isSelecting={isSelecting}
            stopSelecting={stopSelecting}
            setIsSelecting={setIsSelecting}
            tags={tags}
            setTags={setTags}
            models={models}
            selectedModelIDs={selectedModelIDs}
            setSelectedModelIDs={setSelectedModelIDs}
            selectedChatSortOption={selectedChatSortOption}
            setSelectedChatSortOption={setSelectedChatSortOption}
            selectedChatIDs={selectedChatIDs}
            filteredChats={filteredChats}
            setItems={setSelectedChatIDs}
            moveToFolder={moveToFolder}
            moveChatsToFolder={moveChatsToFolder}
            viewArchivedChats={viewArchivedChats}
            onUnarchiveMultipleChats={onUnarchiveMultipleChats}
            onArchiveMultipleChats={onArchiveMultipleChats}
            onExportChats={onExportChats}
            isConfirmingBulkDelete={isConfirmingBulkDelete}
            onDeleteChats={onDeleteChats}
            setIsConfirmingBulkDelete={setIsConfirmingBulkDelete}
          />
          <SidebarMiddlePart
            chatsLoaded={chatsLoaded}
            searchKeyword={searchText}
            viewArchivedChats={viewArchivedChats}
            setViewArchivedChats={setViewArchivedChats}
            resolvedSidebarTheme={resolvedSidebarTheme}
            getChats={archivedChats}
            visibleFolders={visibleFolders}
            setFolderCategoryExpanded={setFolderCategoryExpanded}
            folderCategoryExpanded={folderCategoryExpanded}
            setFolderList={edit}
            setNewFolderIDs={setNewFolderIDs}
            folderList={folderList}
            setSavedFolderOpenState={setSavedFolderOpenState}
            filteredChats={filteredChats}
            moveChatsToFolder={moveChatsToFolder}
            renderFolder={renderFolder}
            compactSidebarLine={compactSidebarLine}
            renderFolderChildren={renderFolderChildren}
          />
          <div className="jsx-7078ffb922cb3c38 flex-shrink-0">
            <UnsyncedChatsReminder
              cloudTokenPayload={cloudTokenPayload}
              onReview={onReviewUnsyncedChats}
            />
            {hostConfig.managed ? null : (
              <OnboardingChecklist
                setOpenAPIKeysPopup={setOpenAPIKeysPopup}
                setOpenCloudLoginPopup={setOpenCloudLoginPopup}
                setOpenBuy={setOpenBuy}
                licenseVerified={licenseVerified}
                setSidebarOpen={setSidebarOpen}
              />
            )}
            {hostConfig.metadata?.isDemoInstance ? (
              <DemoInstanceLabel>
                <Trans id="SCsFmd" /* Demo Instance */ />
              </DemoInstanceLabel>
            ) : null}
            <LockedApiKeysNotice setOpenDecrypt={setOpenDecrypt} />
            {isWorkspaceBarHidden && setOpenSecurityPopup ? (
              <NavSecuritySection
                hostConfig={hostConfig}
                isAlwaysDark={resolvedSidebarTheme === "always-dark"}
                onOpen={() => setOpenSecurityPopup(true)}
              />
            ) : null}
            <UpgradeOfferBadge
              hostConfig={hostConfig}
              licenseVerified={licenseVerified}
              licensePlan={licensePlan}
              setOpenBuy={setOpenBuy}
            />
          </div>
        </nav>
      </Column>
      <StyledJsxStyle.default id="7078ffb922cb3c38">
        {
          "#navbar.jsx-7078ffb922cb3c38{--lightningcss-light: ;--lightningcss-dark:initial;--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark}"
        }
      </StyledJsxStyle.default>
      <FolderSelectDialog
        open={!!folderPicker}
        setOpen={(open) => {
          if (!open) {
            setFolderPicker(null);
          }
        }}
        folders={folders}
        onFolderSelected={handleFolderSelected}
        excludedFolderIDs={folderPicker?.excludedFolderIDs || []}
      />
      <FolderDeleteDialog
        open={!!folderDeletion}
        setOpen={(open) => {
          if (!open) {
            setFolderDeletion(null);
          }
        }}
        folder={folderDeletion?.folder}
        onConfirmed={folderDeletion?.onConfirmed}
        getDeletionCounts={getDeletionCounts}
      />
      <ChatTagsDialog
        chat={chat}
        open={!!chat}
        setOpen={(open) => {
          if (!open) {
            setChat(null);
          }
        }}
        onUpdateTags={onUpdateChatTags}
      />
    </SidebarContentColumn>
  );
});
