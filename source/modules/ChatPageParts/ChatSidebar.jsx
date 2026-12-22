import { LazyRenderContainer } from "../ui/LazyRenderContainer.jsx";
import { SidebarBeginningPart } from "./ChatSidebarViews/SidebarBeginningPart.jsx";
import { SidebarMiddlePart } from "./ChatSidebarViews/SidebarMiddlePart.jsx";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import {
  useFolderCategoryExpanded,
  useFolderList4,
  normalizeFolderOrder,
  useDeletedFolderIDs,
  useCompactSidebarLine,
  useSavedFolderOpenState,
  useSelectedChatSortOption,
  SORT_RECENT_FIRST,
  useSidebarColorHue,
  sortChatsBySelectedOption,
  getChatModelIds,
  FolderDepthLines,
  SidebarChatItem,
  NavSecuritySection,
} from "../ChatPage.jsx";
import { RightToLeftLayoutUtilities } from "../i18n/RightToLeftLayoutUtilities.jsx";
import { v4 as uuidv4 } from "uuid";
import { MODEL_CATALOG } from "../ProviderCatalog.jsx";
import { useInstalledModels } from "../providers/InstalledModelsHook.jsx";
import {
  useDebouncedValue,
  useIsFirstRender,
} from "../ui/InteractionHooks.jsx";
import {
  DEFAULT_SIDEBAR_COLOR_HUE,
  asArray,
  isWideViewport,
  buildFolderTree,
  isChatFeatureEnabled,
} from "../ChatUtilities.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { useResolvedSidebarTheme } from "../state/SidebarThemeHook.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { DraggableItem } from "./DraggableItem.jsx";
import { ChatFolder } from "./ChatFolder.jsx";
import { FolderRenderHeader } from "./FolderRenderHeader.jsx";
import "./IconTextButton.jsx";
import "./ChatBubbleIcon.jsx";
import "./UserProfileImage.jsx";
import "./ChatFilterSort.jsx";
import "./SetFolderOpenStateSetFolderList.jsx";
import { RemindUnsyncedChatsReviewButton } from "./RemindUnsyncedChatsReviewButton.jsx";
import { OnboardingChecklist } from "./OnboardingChecklist.jsx";
import { ApiKeysUnlockButton } from "./ApiKeysUnlockButton.jsx";
import { UpgradeOfferBadge } from "./UpgradeOfferBadge.jsx";
import * as StyledJsxStyle from "styled-jsx/style";
import { FolderSelectDialog } from "./FolderSelectDialog.jsx";
import { FolderDeleteDialog } from "./FolderDeleteDialog.jsx";
import { ChatTagsDialog } from "./ChatTagsDialog.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Button } from "../components/ui/Button.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
export function createChatSidebar() {
  return memo(function ({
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
    const [folderCategoryExpanded, setFolderCategoryExpanded] =
      useFolderCategoryExpanded(true);
    const [flag, setFlag] = useState(false);
    const [text, setText] = useState("");
    const [clientX, setState] = useState(null);
    const [folderList, setFolderList] = useFolderList4([]);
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
    const [id, setState2] = useState(null);
    const [compactSidebarLine] = useCompactSidebarLine(false);
    const [savedFolderOpenState, setSavedFolderOpenState] =
      useSavedFolderOpenState({});
    const [selectedChatSortOption, setSelectedChatSortOption] =
      useSelectedChatSortOption(SORT_RECENT_FIRST);
    const [folderPicker, setFolderPicker] = useState(null);
    const [folderDeletion, setFolderDeletion] = useState(null);
    const [chat, setChat] = useState(null);
    const [newFolderIDs, setNewFolderIDs] = useState(new Set());
    const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
    const [sidebarColorHue] = useSidebarColorHue(DEFAULT_SIDEBAR_COLOR_HUE);
    const sidebarColorHue2 = Number.isInteger(hostConfig?.sidebarColorHue)
      ? hostConfig.sidebarColorHue
      : sidebarColorHue;
    const moveToFolder = useCallback(
      ({ onFolderSelected, excludedFolderIDs = [] }) => {
        setFolderPicker({
          onFolderSelected,
          excludedFolderIDs,
        });
      },
      [],
    );
    const handleMoveToFolder = useCallback(
      (value2) => {
        moveToFolder({
          onFolderSelected: async (value3) => {
            await moveChatsToFolder(
              [value2.id],
              value3 === "ROOT" ? null : value3,
            );
          },
        });
      },
      [moveToFolder, moveChatsToFolder],
    );
    const handleEdit2 = useCallback(
      (id, value3) => {
        edit((items) => {
          const index = asArray(items).findIndex((item) => item.id === id);
          if (index === -1) return items;
          const items2 = [...items];
          items2[index] = {
            ...items2[index],
            parentID: value3 === "ROOT" ? null : value3,
            updatedAt: new Date(),
            syncedAt: null,
          };
          return items2;
        });
      },
      [edit],
    );
    const handleMoveToFolder2 = useCallback(
      (value2) => {
        const callback2 = (id, items) => {
          const items2 = [];
          for (const item of items.filter((item2) => item2.parentID === id)) {
            items2.push(item.id);
            items2.push(...callback2(item.id, items));
          }
          return items2;
        };
        const items3 = callback2(value2.id, asArray(folderList));
        moveToFolder({
          onFolderSelected: async (value3) => {
            handleEdit2(value2.id, value3);
          },
          excludedFolderIDs: [value2.id, ...items3],
        });
      },
      [moveToFolder, handleEdit2, folderList],
    );
    const handleFolderSelected = useCallback(
      async (value2) => {
        if (folderPicker?.onFolderSelected) {
          await folderPicker.onFolderSelected(value2);
        }
        setFolderPicker(null);
      },
      [folderPicker],
    );
    const getChats = useMemo(
      () =>
        chats.filter((chat) =>
          viewArchivedChats ? chat.archivedAt : !chat.archivedAt,
        ),
      [chats, viewArchivedChats],
    );
    const getChats2 = useMemo(
      () => chats.filter((chat) => chat.archivedAt),
      [chats],
    );
    const filteredChats2 = useMemo(
      () => sortChatsBySelectedOption(getChats, selectedChatSortOption),
      [getChats, selectedChatSortOption],
    );
    const [searchResults, setSearchResults] = useState({
      filteredChats: filteredChats2,
      highlighted: {},
    });
    const debouncedValue = useDebouncedValue(text, 500);
    const [tags, setTags] = useState([]);
    const [selectedModelIDs, setSelectedModelIDs] = useState([]);
    const { allModels } = useInstalledModels();
    const models = useMemo(() => {
      const map = new Map();
      for (const getChat of getChats) {
        for (const chatModelId of getChatModelIds(getChat)) {
          if (!chatModelId || map.has(chatModelId)) continue;
          const found =
            allModels.find((allModel) => allModel.id === chatModelId) ||
            MODEL_CATALOG.find((item3) => item3.id === chatModelId);
          const modelInfo =
            getChat.modelInfo?.id === chatModelId ? getChat.modelInfo : null;
          map.set(chatModelId, {
            id: chatModelId,
            title: found?.title || modelInfo?.title || chatModelId,
            iconUrl: found?.iconUrl || modelInfo?.iconUrl,
          });
        }
      }
      return Array.from(map.values()).sort((left, right) =>
        left.title.localeCompare(right.title),
      );
    }, [getChats, allModels]);
    const isFirstRender = useIsFirstRender();
    const [isSelecting, setIsSelecting] = useState(false);
    const [selectedChatIDs, setItems] = useState([]);
    const [visibleRangeByFolder, setVisibleRangeByFolder] = useState({});
    const [visibleChatIDs, setVisibleChatIDs] = useState([]);
    const [flag3, setFlag3] = useState(false);
    useEffect(() => {
      let setTimeoutResult;
      if (flag3) {
        setTimeoutResult = setTimeout(() => {
          setFlag3(false);
        }, 2e3);
        return () => {
          clearTimeout(setTimeoutResult);
        };
      }
    }, [flag3]);
    useEffect(() => {
      setFlag(true);
    }, []);
    useEffect(() => {
      if (!isFirstRender && text.trim().length < 2) {
        setSearchResults({
          filteredChats: filteredChats2,
          highlighted: {},
        });
      }
    }, [filteredChats2, text]);
    useEffect(() => {
      if (!isFirstRender) {
        (async () => {
          if (debouncedValue.trim().length >= 2) {
            const searchChatsResult = await searchChats(debouncedValue, {
              onFilter: (chat) =>
                viewArchivedChats ? chat.archivedAt : !chat.archivedAt,
            });
            const sortChatsBySelectedOptionResult = sortChatsBySelectedOption(
              searchChatsResult.filteredChats,
              selectedChatSortOption,
            );
            setSearchResults({
              ...searchChatsResult,
              filteredChats: sortChatsBySelectedOptionResult,
            });
          }
        })();
      }
    }, [
      searchChats,
      filteredChats2,
      debouncedValue,
      viewArchivedChats,
      selectedChatSortOption,
    ]);
    const handleIconTextButtonClick = async () => {
      if (!((await onNewChatRequested()) !== chatID && isWideViewport())) {
        setSidebarOpen(false);
      }
      setTimeout(() => {
        const element = document.getElementById("chat-input-textbox");
        if (element) {
          element.focus();
        }
      }, 100);
    };
    const handleEdit = (value2) => {
      edit((items) => {
        const index = asArray(items).findIndex((item) => item.id === value2.id);
        const items2 = [...items];
        items2[index] = {
          ...value2,
          updatedAt: new Date(),
          syncedAt: null,
        };
        return items2;
      });
    };
    const callback5 = useCallback((id, items) => {
      const items2 = [];
      for (const item of items.filter((item2) => item2.parentID === id)) {
        items2.push(item.id);
        items2.push(...callback5(item.id, items));
      }
      return items2;
    }, []);
    const getDeletionCounts = useCallback(
      (id) => {
        const items = [id, ...callback5(id, asArray(folderList))];
        const filtered = getChats.filter((getChat) =>
          items.includes(getChat.folderID),
        );
        const amount = items.length - 1;
        return {
          chatsCount: filtered.length,
          subfoldersCount: amount,
        };
      },
      [callback5, folderList, getChats],
    );
    const handleEdit3 = useCallback(
      (id) => {
        const items = [id, ...callback5(id, asArray(folderList))];
        setDeletedFolderIDs((previousDeletedFolderIDs) => [
          ...previousDeletedFolderIDs,
          ...items,
        ]);
        edit(
          asArray(folderList).filter((folder) => !items.includes(folder.id)),
        );
        const mapped = getChats
          .filter((getChat) => items.includes(getChat.folderID))
          .map((getChat) => getChat.id);
        if (mapped.length > 0) {
          onDeleteChats(mapped);
        }
      },
      [
        callback5,
        folderList,
        getChats,
        onDeleteChats,
        setDeletedFolderIDs,
        edit,
      ],
    );
    const stopSelecting = () => {
      setIsSelecting(false);
      setItems([]);
    };
    const updateState = useCallback(
      (id2, event) => {
        const chatIDIndex = id
          ? visibleChatIDs.findIndex((chatID) => chatID === id)
          : -1;
        const index = visibleChatIDs.findIndex((chatID) => chatID === id2);
        if (event.shiftKey && chatIDIndex !== -1 && chatIDIndex !== index) {
          setItems((previousItems) => {
            const items =
              chatIDIndex < index
                ? visibleChatIDs.slice(chatIDIndex, index + 1)
                : visibleChatIDs.slice(index, chatIDIndex + 1);
            const isMissing = !!selectedChatIDs.find((chatID) => chatID === id);
            let filtered = previousItems.filter(
              (previousItem) => !items.includes(previousItem),
            );
            if (isMissing) {
              filtered = [...filtered, ...items];
            }
            return filtered;
          });
        } else {
          setItems((previousItems) =>
            previousItems.includes(id2)
              ? previousItems.filter((previousItem) => previousItem !== id2)
              : [...previousItems, id2],
          );
        }
        setState2(id2);
      },
      [visibleChatIDs, id, selectedChatIDs],
    );
    const onCheck = useMemo(
      () =>
        isSelecting
          ? (value2, value3) => {
              if (isSelecting) {
                updateState(value2.id, value3);
              }
            }
          : null,
      [updateState, isSelecting],
    );
    const handleDelete = useCallback(
      (value2) => onDeleteChats([value2]),
      [onDeleteChats],
    );
    const handleSelectTag = useCallback((value2) => setTags([value2]), []);
    const handleOpenTagsPopup = useCallback((chat) => {
      setChat(chat);
    }, []);
    const handleExport = useCallback(
      (value2) => onExportChats([value2]),
      [onExportChats],
    );
    const handleSelect = useCallback(
      (value2) => {
        onChatSelected(value2, {
          search: text,
        });
        if (isWideViewport()) {
          if (value2.id === chatID) {
            setSidebarOpen(false);
            setTimeout(() => {
              const element = document.getElementById("chat-input-textbox");
              if (element) {
                element.focus();
              }
            }, 200);
          }
        } else setSidebarOpen(false);
      },
      [onChatSelected, text, setSidebarOpen, chatID],
    );
    const { filteredChats, highlighted } = useMemo(() => {
      const mapped = tags.map((tag) => tag.name);
      const filtered = searchResults.filteredChats.filter((filteredChat) => {
        const isMissing =
          !mapped.length ||
          filteredChat.tags?.find((tag) => mapped.includes(tag.name));
        const isMissing2 =
          !selectedModelIDs.length ||
          getChatModelIds(filteredChat).some((chatModelId) =>
            selectedModelIDs.includes(chatModelId),
          );
        return isMissing && isMissing2;
      });
      return {
        ...searchResults,
        filteredChats: filtered,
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
          const amount =
            (handleForEach[item.id] || []).length +
            (item.children?.length || 0);
          return {
            ...item,
            childrenCount: amount,
          };
        }),
      [folderList, handleForEach],
    );
    const areParentsOpen = useCallback(
      (folder2) => {
        if (!folder2.parentID) return true;
        const found = folders.find((folder) => folder.id === folder2.parentID);
        return (
          !found || (!!savedFolderOpenState[found.id] && areParentsOpen(found))
        );
      },
      [folders, savedFolderOpenState],
    );
    const items7 = useMemo(
      () =>
        folders
          .filter((folder) => areParentsOpen(folder))
          .filter((folder) => {
            const list = handleForEach[folder.id] || [];
            return (
              (!text &&
                !tags.length &&
                !selectedModelIDs.length &&
                !viewArchivedChats) ||
              !!list.length
            );
          }),
      [
        folders,
        handleForEach,
        areParentsOpen,
        text,
        tags,
        selectedModelIDs,
        viewArchivedChats,
      ],
    );
    const handleDeleteFolder = useCallback(
      (folder) => {
        const deletionCounts = getDeletionCounts(folder.id);
        if (
          deletionCounts.chatsCount === 0 &&
          deletionCounts.subfoldersCount === 0
        ) {
          handleEdit3(folder.id);
        } else {
          setFolderDeletion({
            folder,
            onConfirmed: () => {
              handleEdit3(folder.id);
            },
          });
        }
      },
      [getDeletionCounts, handleEdit3],
    );
    const getChat = useMemo(
      () => chats.find((chat) => chat.id === chatID),
      [chats, chatID],
    );
    useEffect(() => {
      if (!getChat) return;
      const folderID =
        getChat.folderID && handleForEach[getChat.folderID]
          ? getChat.folderID
          : "ROOT";
      const index = (handleForEach[folderID] || [])?.findIndex(
        (item) => item.id === getChat.id,
      );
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
    }, [handleForEach, getChat, visibleRangeByFolder]);
    useEffect(() => {
      setVisibleChatIDs(() =>
        [
          ...asArray(folderList).map(
            (folder) => handleForEach[folder.id] || [],
          ),
          handleForEach.ROOT || [],
        ]
          .flat()
          .map((item) => item.id),
      );
    }, [handleForEach, folderList]);
    if (!flag) return null;
    const matches = text.trim().length >= 2;
    const renderFolderChildren = (draggableContainer, depth) => {
      let length;
      let end;
      const value7Entry = handleForEach[draggableContainer] || [];
      return (
        <>
          {visibleRangeByFolder[draggableContainer]?.start && !matches ? (
            <Stack
              position="relative"
              padding="2"
              style={{
                paddingInlineStart: `calc(${16 * depth}px)`,
              }}
            >
              <FolderDepthLines depth={depth} />
              <Button
                data-element-id="sidebar-show-earlier-chats-button"
                data-element-key={draggableContainer}
                onClick={() => {
                  setVisibleRangeByFolder((previousRecord) => ({
                    ...previousRecord,
                    [draggableContainer]: {
                      ...previousRecord[draggableContainer],
                      start: Math.max(
                        0,
                        (previousRecord[draggableContainer]?.start || 0) - 20,
                      ),
                    },
                  }));
                }}
                rounded="lg"
                layout="rowCenter"
                fullWidth
                transition="colors"
                scale="xs"
                className={joinClassNames(
                  "py-2 ms-2",
                  resolvedSidebarTheme === "always-dark"
                    ? "hover:bg-white/10 active:bg-white/15 text-white/70 hover:text-white/90"
                    : "hover:bg-slate-900/10 active:bg-slate-900/15 dark:hover:bg-white/10 dark:active:bg-white/15 text-slate-900/70 hover:text-slate-900/90 dark:text-white/70 dark:hover:text-white/90",
                )}
              >
                <Trans
                  id="d4CyQZ"
                  /* Show more chats ({0}) */ values={{
                    0: visibleRangeByFolder[draggableContainer]?.start,
                  }}
                />
              </Button>
            </Stack>
          ) : null}
          {value7Entry
            .slice(
              matches
                ? 0
                : visibleRangeByFolder[draggableContainer]?.start || 0,
              visibleRangeByFolder[draggableContainer]?.end + 1 || 20,
            )
            .map((item, index) =>
              (({ chat, draggableContainer, initialInView, depth = 0 }) => (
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
                      syncFailureReason={syncFailureReasonByChatID?.get(
                        chat.id,
                      )}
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
              ))({
                chat: item,
                draggableContainer,
                initialInView: index < 10,
                depth,
              }),
            )}
          {
            ((length = value7Entry.length),
            (end = visibleRangeByFolder[draggableContainer]?.end || 19) <
            length - 1 ? (
              <Stack
                position="relative"
                padding="2"
                style={{
                  paddingInlineStart: `calc(${16 * depth}px)`,
                }}
              >
                <FolderDepthLines depth={depth} />
                <Button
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
                  rounded="lg"
                  layout="rowCenter"
                  fullWidth
                  transition="colors"
                  scale="xs"
                  className={joinClassNames(
                    "py-2 ms-2",
                    resolvedSidebarTheme === "always-dark"
                      ? "hover:bg-white/10 active:bg-white/15 text-white/70 hover:text-white/90"
                      : "hover:bg-slate-900/10 active:bg-slate-900/15 dark:hover:bg-white/10 dark:active:bg-white/15 text-slate-900/70 hover:text-slate-900/90 dark:text-white/70 dark:hover:text-white/90",
                  )}
                >
                  <Trans
                    id="d4CyQZ"
                    /* Show more chats ({0}) */ values={{
                      0: length - 1 - end,
                    }}
                  />
                </Button>
              </Stack>
            ) : null)
          }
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
        onMoveToFolder={handleMoveToFolder2}
        dragHandle={dragHandle}
        onAddNewChat={() => onCreateNewChatInFolder(folder)}
        onAddNewFolder={() => {
          let id;
          id = folder.id;
          const id2 = "fo-" + uuidv4();
          edit((items) => {
            const sorted = [...items].sort(
              (left, right) => (left.order || 0) - (right.order || 0),
            );
            const index = sorted.findIndex((item) => item.id === id);
            if (index === -1)
              return [
                {
                  id: id2,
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
            for (; amount < sorted.length && sorted[amount].parentID === id; )
              amount++;
            const options = {
              id: id2,
              title: i18n._({
                id: "cD8LMQ" /* New Subfolder */,
              }),
              createdAt: new Date(),
              updatedAt: new Date(),
              syncedAt: null,
              parentID: id,
            };
            return [
              ...sorted.slice(0, amount),
              options,
              ...sorted.slice(amount),
            ].map((item, index) => ({
              ...item,
              order: index,
            }));
          });
          setSavedFolderOpenState((previousSavedFolderOpenState) => ({
            ...previousSavedFolderOpenState,
            [id]: true,
          }));
          setNewFolderIDs((previousState) => new Set([...previousState, id2]));
        }}
        getAgentByID={getAgentByID}
        isNewlyCreated={newFolderIDs.has(folder.id)}
        onEditStarted={() => {
          setNewFolderIDs((previousState) => {
            const set = new Set(previousState);
            set.delete(folder.id);
            return set;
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
    const Component = (folder) => (
      <FolderRenderHeader
        folder={folder}
        renderHeader={renderHeader}
        key={folder.id}
      >
        {savedFolderOpenState[folder.id] ? (
          <>
            {items7
              .filter((item) => item.parentID === folder.id)
              .map(Component)}
            {renderFolderChildren(folder.id, folder.depth + 1)}
          </>
        ) : null}
      </FolderRenderHeader>
    );
    const isMissing = !isChatFeatureEnabled(
      "showWorkspaceBar",
      hostConfig.chatFeatures,
    );
    return (
      <div
        onTouchMove={(event) => {
          if (
            clientX &&
            RightToLeftLayoutUtilities(event.touches[0].clientX - clientX) <
              -100 &&
            window.getSelection()?.toString?.() === ""
          ) {
            setSidebarOpen(false);
          }
        }}
        onTouchStart={(event) => {
          setState(event.touches[0].clientX);
        }}
        onTouchEnd={() => {
          setState(null);
        }}
        className="jsx-7078ffb922cb3c38 flex min-h-0 flex-1 flex-col bg-gray-800 max-w-[100vw] hide-when-print"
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
              sidebarColorHue={sidebarColorHue2}
              hostConfig={hostConfig}
              onProfileClick={onProfileClick}
              isMissing={isMissing}
              setSidebarOpen={setSidebarOpen}
              K10={text}
              setText={setText}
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
              setItems={setItems}
              moveToFolder={moveToFolder}
              moveChatsToFolder={moveChatsToFolder}
              viewArchivedChats={viewArchivedChats}
              onUnarchiveMultipleChats={onUnarchiveMultipleChats}
              onArchiveMultipleChats={onArchiveMultipleChats}
              onExportChats={onExportChats}
              e$2={flag3}
              onDeleteChats={onDeleteChats}
              setFlag={setFlag3}
            />
            <SidebarMiddlePart
              chatsLoaded={chatsLoaded}
              searchKeyword={text}
              viewArchivedChats={viewArchivedChats}
              setViewArchivedChats={setViewArchivedChats}
              resolvedSidebarTheme={resolvedSidebarTheme}
              getChats={getChats2}
              tr2={items7}
              setFolderCategoryExpanded={setFolderCategoryExpanded}
              folderCategoryExpanded={folderCategoryExpanded}
              setFolderList={edit}
              setNewFolderIDs={setNewFolderIDs}
              folderList4={folderList}
              setSavedFolderOpenState={setSavedFolderOpenState}
              filteredChats={filteredChats}
              moveChatsToFolder={moveChatsToFolder}
              tm2={Component}
              compactSidebarLine={compactSidebarLine}
              renderFolderChildren={renderFolderChildren}
            />
            <div className="jsx-7078ffb922cb3c38 flex-shrink-0">
              <RemindUnsyncedChatsReviewButton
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
                <Stack
                  className="jsx-7078ffb922cb3c38"
                  textAlign="center"
                  textSize="xs"
                  extraClassName="text-gray-500"
                  my="1"
                >
                  <Trans id="SCsFmd" /* Demo Instance */ />
                </Stack>
              ) : null}
              <ApiKeysUnlockButton setOpenDecrypt={setOpenDecrypt} />
              {isMissing && setOpenSecurityPopup ? (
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
      </div>
    );
  });
}
