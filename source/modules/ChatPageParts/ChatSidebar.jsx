import { LazyRenderContainer } from "../ui/LazyRenderContainer.jsx";
import { SidebarBeginningPart } from "./ChatSidebarViews/SidebarBeginningPart.jsx";
import { SidebarMiddlePart } from "./ChatSidebarViews/SidebarMiddlePart.jsx";
import * as React from "react";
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
  DepthView,
  SidebarChatItem,
  NavSecuritySectionView,
} from "../ChatPage.jsx";
import { RightToLeftLayoutUtilities } from "../i18n/RightToLeftLayoutUtilities.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { MODEL_CATALOG } from "../ProviderCatalog.jsx";
import { InstalledModelsHook } from "../providers/InstalledModelsHook.jsx";
import {
  useDebouncedValue,
  useIsFirstRender,
} from "../ui/InteractionHooks.jsx";
import {
  DEFAULT_SIDEBAR_COLOR_HUE,
  asArray,
  isWideViewport,
  buildFolderTree,
  joinClassNames,
  isChatFeatureEnabled,
} from "../ChatUtilities.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { SidebarThemeHook } from "../state/SidebarThemeHook.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { DataCustomHandlePositionView } from "./DataCustomHandlePositionView.jsx";
import { ChatFolder } from "./ChatFolder.jsx";
import { FolderRenderHeaderView } from "./FolderRenderHeaderView.jsx";
import "./IconIconPositionView.jsx";
import "./ChatBubbleIcon.jsx";
import "./UserProfileImageView.jsx";
import "./ChatFilterSort.jsx";
import "./SetFolderOpenStateSetFolderListView.jsx";
import { RemindUnsyncedChatsReviewButtonView } from "./RemindUnsyncedChatsReviewButtonView.jsx";
import { OnboardingChecklist } from "./OnboardingChecklist.jsx";
import { ApiKeysUnlockButtonView } from "./ApiKeysUnlockButtonView.jsx";
import { UpgradeOfferBadgeView } from "./UpgradeOfferBadgeView.jsx";
import * as StyledJsxStyle from "styled-jsx/style";
import { FolderSelectDialogView } from "./FolderSelectDialogView.jsx";
import { FolderDeleteDialogView } from "./FolderDeleteDialogView.jsx";
import { ChatTagsDialogView } from "./ChatTagsDialogView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
export function createChatSidebar() {
  return React.memo(function ({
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
    let [folderCategoryExpanded, setFolderCategoryExpanded] =
        useFolderCategoryExpanded(true),
      [flag, setFlag] = React.useState(false),
      [text, setText] = React.useState(""),
      [state, setState] = React.useState(null),
      [folderList4, setFolderList4] = useFolderList4([]),
      callback = React.useCallback(
        (callback2) => {
          setFolderList4((previousFolderList4) =>
            normalizeFolderOrder(
              typeof callback2 == "function"
                ? callback2(previousFolderList4)
                : callback2,
            ),
          );
        },
        [setFolderList4],
      ),
      [deletedFolderIDs, setDeletedFolderIDs] = useDeletedFolderIDs([]),
      [state2, setState2] = React.useState(null),
      [compactSidebarLine] = useCompactSidebarLine(false),
      [savedFolderOpenState, setSavedFolderOpenState] = useSavedFolderOpenState(
        {},
      ),
      [selectedChatSortOption, setSelectedChatSortOption] =
        useSelectedChatSortOption(SORT_RECENT_FIRST),
      [state3, setState3] = React.useState(null),
      [state4, setState4] = React.useState(null),
      [chat, setChat] = React.useState(null),
      [state5, setState5] = React.useState(new Set()),
      [value] = SidebarThemeHook(FOLLOW_APP_THEME),
      [sidebarColorHue] = useSidebarColorHue(DEFAULT_SIDEBAR_COLOR_HUE),
      sidebarColorHue2 = Number.isInteger(hostConfig?.sidebarColorHue)
        ? hostConfig.sidebarColorHue
        : sidebarColorHue,
      callback3 = React.useCallback(
        ({ onFolderSelected, excludedFolderIDs = [] }) => {
          setState3({
            onFolderSelected,
            excludedFolderIDs,
          });
        },
        [],
      ),
      handleMoveToFolder = React.useCallback(
        (value2) => {
          callback3({
            onFolderSelected: async (value3) => {
              await moveChatsToFolder(
                [value2.id],
                value3 === "ROOT" ? null : value3,
              );
            },
          });
        },
        [callback3, moveChatsToFolder],
      ),
      callback4 = React.useCallback(
        (value2, value3) => {
          callback((items) => {
            let index = asArray(items).findIndex((item) => item.id === value2);
            if (-1 === index) return items;
            let items2 = [...items];
            items2[index] = {
              ...items2[index],
              parentID: value3 === "ROOT" ? null : value3,
              updatedAt: new Date(),
              syncedAt: null,
            };
            return items2;
          });
        },
        [callback],
      ),
      handleMoveToFolder2 = React.useCallback(
        (value2) => {
          let callback2 = (id, items) => {
              let items2 = [];
              for (let item of items.filter((item2) => item2.parentID === id)) {
                items2.push(item.id);
                items2.push(...callback2(item.id, items));
              }
              return items2;
            },
            items3 = callback2(value2.id, asArray(folderList4));
          callback3({
            onFolderSelected: async (value3) => {
              callback4(value2.id, value3);
            },
            excludedFolderIDs: [value2.id, ...items3],
          });
        },
        [callback3, callback4, folderList4],
      ),
      handleFolderSelected = React.useCallback(
        async (value2) => {
          state3?.onFolderSelected && (await state3.onFolderSelected(value2));
          setState3(null);
        },
        [state3],
      ),
      items4 = React.useMemo(
        () =>
          chats.filter((chat2) =>
            viewArchivedChats ? chat2.archivedAt : !chat2.archivedAt,
          ),
        [chats, viewArchivedChats],
      ),
      value4 = React.useMemo(
        () => chats.filter((chat2) => chat2.archivedAt),
        [chats],
      ),
      value5 = React.useMemo(
        () => sortChatsBySelectedOption(items4, selectedChatSortOption),
        [items4, selectedChatSortOption],
      ),
      [record, setRecord] = React.useState({
        filteredChats: value5,
        highlighted: {},
      }),
      debouncedValue = useDebouncedValue(text, 500),
      [tags, setTags] = React.useState([]),
      [selectedModelIDs, setSelectedModelIDs] = React.useState([]),
      { allModels } = InstalledModelsHook(),
      value6 = React.useMemo(() => {
        let map = new Map();
        for (let item of items4)
          for (let item2 of getChatModelIds(item)) {
            if (!item2 || map.has(item2)) continue;
            let found =
                allModels.find((allModel) => allModel.id === item2) ||
                MODEL_CATALOG.find((item3) => item3.id === item2),
              modelInfo = item.modelInfo?.id === item2 ? item.modelInfo : null;
            map.set(item2, {
              id: item2,
              title: found?.title || modelInfo?.title || item2,
              iconUrl: found?.iconUrl || modelInfo?.iconUrl,
            });
          }
        return Array.from(map.values()).sort((left, right) =>
          left.title.localeCompare(right.title),
        );
      }, [items4, allModels]),
      isFirstRender = useIsFirstRender(),
      [flag2, setFlag2] = React.useState(false),
      [items5, setItems5] = React.useState([]),
      [record2, setRecord2] = React.useState({}),
      [items6, setItems6] = React.useState([]),
      [flag3, setFlag3] = React.useState(false);
    React.useEffect(() => {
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
    React.useEffect(() => {
      setFlag(true);
    }, []);
    React.useEffect(() => {
      !isFirstRender &&
        text.trim().length < 2 &&
        setRecord({
          filteredChats: value5,
          highlighted: {},
        });
    }, [value5, text]);
    React.useEffect(() => {
      isFirstRender ||
        (async () => {
          if (debouncedValue.trim().length >= 2) {
            let searchChatsResult = await searchChats(debouncedValue, {
                onFilter: (value2) =>
                  viewArchivedChats ? value2.archivedAt : !value2.archivedAt,
              }),
              sortChatsBySelectedOptionResult = sortChatsBySelectedOption(
                searchChatsResult.filteredChats,
                selectedChatSortOption,
              );
            setRecord({
              ...searchChatsResult,
              filteredChats: sortChatsBySelectedOptionResult,
            });
          }
        })();
    }, [
      searchChats,
      value5,
      debouncedValue,
      viewArchivedChats,
      selectedChatSortOption,
    ]);
    let helper = async () => {
        ((await onNewChatRequested()) !== chatID && isWideViewport()) ||
          setSidebarOpen(false);
        setTimeout(() => {
          let element = document.getElementById("chat-input-textbox");
          element && element.focus();
        }, 100);
      },
      handleEdit = (value2) => {
        callback((items) => {
          let index = asArray(items).findIndex((item) => item.id === value2.id),
            items2 = [...items];
          items2[index] = {
            ...value2,
            updatedAt: new Date(),
            syncedAt: null,
          };
          return items2;
        });
      },
      callback5 = React.useCallback((value2, items) => {
        let items2 = [];
        for (let item of items.filter((item2) => item2.parentID === value2)) {
          items2.push(item.id);
          items2.push(...callback5(item.id, items));
        }
        return items2;
      }, []),
      getDeletionCounts = React.useCallback(
        (value2) => {
          let items = [value2, ...callback5(value2, asArray(folderList4))],
            filtered = items4.filter((item) => items.includes(item.folderID)),
            amount = items.length - 1;
          return {
            chatsCount: filtered.length,
            subfoldersCount: amount,
          };
        },
        [callback5, folderList4, items4],
      ),
      callback6 = React.useCallback(
        (value2) => {
          let items = [value2, ...callback5(value2, asArray(folderList4))];
          setDeletedFolderIDs((previousDeletedFolderIDs) => [
            ...previousDeletedFolderIDs,
            ...items,
          ]);
          callback(
            asArray(folderList4).filter((item) => !items.includes(item.id)),
          );
          let mapped = items4
            .filter((item) => items.includes(item.folderID))
            .map((item) => item.id);
          mapped.length > 0 && onDeleteChats(mapped);
        },
        [
          callback5,
          folderList4,
          items4,
          onDeleteChats,
          setDeletedFolderIDs,
          callback,
        ],
      ),
      helper2 = () => {
        setFlag2(false);
        setItems5([]);
      },
      callback7 = React.useCallback(
        (state22, value2) => {
          let value3 = state2
              ? items6.findIndex((item) => item === state2)
              : -1,
            index = items6.findIndex((item) => item === state22);
          value2.shiftKey && -1 !== value3 && value3 !== index
            ? setItems5((previousItems5) => {
                let items =
                    value3 < index
                      ? items6.slice(value3, index + 1)
                      : items6.slice(index, value3 + 1),
                  isMissing = !!items5.find((item) => item === state2),
                  filtered = previousItems5.filter(
                    (item) => !items.includes(item),
                  );
                isMissing && (filtered = [...filtered, ...items]);
                return filtered;
              })
            : setItems5((previousItems5) =>
                previousItems5.includes(state22)
                  ? previousItems5.filter((item) => item !== state22)
                  : [...previousItems5, state22],
              );
          setState2(state22);
        },
        [items6, state2, items5],
      ),
      onCheck = React.useMemo(
        () =>
          flag2
            ? (value2, value3) => {
                flag2 && callback7(value2.id, value3);
              }
            : null,
        [callback7, flag2],
      ),
      handleDelete = React.useCallback(
        (value2) => onDeleteChats([value2]),
        [onDeleteChats],
      ),
      handleSelectTag = React.useCallback((value2) => setTags([value2]), []),
      handleOpenTagsPopup = React.useCallback((chat2) => {
        setChat(chat2);
      }, []),
      handleExport = React.useCallback(
        (value2) => onExportChats([value2]),
        [onExportChats],
      ),
      handleSelect = React.useCallback(
        (value2) => {
          onChatSelected(value2, {
            search: text,
          });
          if (isWideViewport()) {
            if (value2.id === chatID) {
              setSidebarOpen(false);
              setTimeout(() => {
                let element = document.getElementById("chat-input-textbox");
                element && element.focus();
              }, 200);
            }
          } else setSidebarOpen(false);
        },
        [onChatSelected, text, setSidebarOpen, chatID],
      ),
      { filteredChats, highlighted } = React.useMemo(() => {
        let mapped = tags.map((tag) => tag.name),
          filtered = record.filteredChats.filter((filteredChat) => {
            let isMissing =
                !mapped.length ||
                filteredChat.tags?.find((tag) => mapped.includes(tag.name)),
              isMissing2 =
                !selectedModelIDs.length ||
                getChatModelIds(filteredChat).some((item) =>
                  selectedModelIDs.includes(item),
                );
            return isMissing && isMissing2;
          });
        return {
          ...record,
          filteredChats: filtered,
        };
      }, [record, tags, selectedModelIDs]),
      value7 = React.useMemo(() => {
        let result = {
          ROOT: [],
        };
        for (let item of asArray(folderList4)) result[item.id] = [];
        filteredChats.forEach((filteredChat) => {
          filteredChat.folderID && result[filteredChat.folderID]
            ? result[filteredChat.folderID].push(filteredChat)
            : result.ROOT.push(filteredChat);
        });
        return result;
      }, [filteredChats, folderList4]),
      folders = React.useMemo(
        () =>
          buildFolderTree(asArray(folderList4)).map((item) => {
            let amount =
              (value7[item.id] || []).length + (item.children?.length || 0);
            return {
              ...item,
              childrenCount: amount,
            };
          }),
        [folderList4, value7],
      ),
      callback8 = React.useCallback(
        (value2) => {
          if (!value2.parentID) return true;
          let found = folders.find((folder) => folder.id === value2.parentID);
          return (
            !found || (!!savedFolderOpenState[found.id] && callback8(found))
          );
        },
        [folders, savedFolderOpenState],
      ),
      items7 = React.useMemo(
        () =>
          folders
            .filter((folder) => callback8(folder))
            .filter((item) => {
              let list = value7[item.id] || [];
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
          value7,
          callback8,
          text,
          tags,
          selectedModelIDs,
          viewArchivedChats,
        ],
      ),
      handleDeleteFolder = React.useCallback(
        (value2) => {
          let deletionCounts = getDeletionCounts(value2.id);
          deletionCounts.chatsCount === 0 &&
          deletionCounts.subfoldersCount === 0
            ? callback6(value2.id)
            : setState4({
                folder: value2,
                onConfirmed: () => {
                  callback6(value2.id);
                },
              });
        },
        [getDeletionCounts, callback6],
      ),
      value8 = React.useMemo(
        () => chats.find((chat2) => chat2.id === chatID),
        [chats, chatID],
      );
    React.useEffect(() => {
      if (!value8) return;
      let folderID =
          value8.folderID && value7[value8.folderID] ? value8.folderID : "ROOT",
        index = (value7[folderID] || [])?.findIndex(
          (item) => item.id === value8.id,
        );
      if (index < 0) return;
      let { start = 0, end = 19 } = record2[folderID] || {};
      (index >= start && index <= end) ||
        setRecord2((previousRecord2) => ({
          ...previousRecord2,
          [folderID]: {
            start: index,
            end: Math.min(value7[folderID].length - 1, index + 20),
          },
        }));
    }, [value7, value8, record2]);
    React.useEffect(() => {
      setItems6(() =>
        [
          ...asArray(folderList4).map((item) => value7[item.id] || []),
          value7.ROOT || [],
        ]
          .flat()
          .map((item) => item.id),
      );
    }, [value7, folderList4]);
    if (!flag) return null;
    let matches = text.trim().length >= 2,
      callback9 = (value2, value3) => {
        var length;
        let end,
          value7Entry = value7[value2] || [];
        return (
          <ReactJsxRuntime.Fragment>
            {record2[value2]?.start && !matches ? (
              <Stack
                position="relative"
                padding="2"
                style={{
                  paddingInlineStart: `calc(${16 * value3}px)`,
                }}
              >
                <DepthView depth={value3} />
                <Button
                  data-element-id="sidebar-show-earlier-chats-button"
                  data-element-key={value2}
                  onClick={() => {
                    setRecord2((previousRecord2) => ({
                      ...previousRecord2,
                      [value2]: {
                        ...previousRecord2[value2],
                        start: Math.max(
                          0,
                          (previousRecord2[value2]?.start || 0) - 20,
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
                    value === "always-dark"
                      ? "hover:bg-white/10 active:bg-white/15 text-white/70 hover:text-white/90"
                      : "hover:bg-slate-900/10 active:bg-slate-900/15 dark:hover:bg-white/10 dark:active:bg-white/15 text-slate-900/70 hover:text-slate-900/90 dark:text-white/70 dark:hover:text-white/90",
                  )}
                >
                  <Trans
                    id="d4CyQZ"
                    values={{
                      0: record2[value2]?.start,
                    }}
                  />
                </Button>
              </Stack>
            ) : null}
            {value7Entry
              .slice(
                matches ? 0 : record2[value2]?.start || 0,
                record2[value2]?.end + 1 || 20,
              )
              .map((item, index) =>
                (({
                  chat: chat2,
                  draggableContainer,
                  initialInView,
                  depth = 0,
                }) => (
                  <DataCustomHandlePositionView
                    id={chat2.id}
                    data={{
                      chat: chat2,
                      depth,
                      container: draggableContainer,
                    }}
                    key={chat2.id}
                  >
                    <LazyRenderContainer
                      className="flex"
                      minHeight={compactSidebarLine ? 36 : 56}
                      initialInView={initialInView}
                      key={chat2.id}
                    >
                      <SidebarChatItem
                        chat={chat2}
                        onMoveToFolder={handleMoveToFolder}
                        thin={compactSidebarLine}
                        onToggleFavorite={onToggleFavorite}
                        highlightedTitle={highlighted[chat2.id]?.title}
                        highlightedPreview={highlighted[chat2.id]?.preview}
                        onSelect={handleSelect}
                        selected={chat2.id === chatID}
                        syncFailureReason={syncFailureReasonByChatID?.get(
                          chat2.id,
                        )}
                        onDelete={handleDelete}
                        onArchive={onArchiveChat}
                        onUnarchive={onUnarchiveChat}
                        onEditName={onEditChatTitle}
                        loading={globalLoading[chat2.id]}
                        checked={items5?.includes(chat2.id)}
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
                  </DataCustomHandlePositionView>
                ))({
                  chat: item,
                  draggableContainer: value2,
                  initialInView: index < 10,
                  depth: value3,
                }),
              )}
            {
              ((length = value7Entry.length),
              (end = record2[value2]?.end || 19) < length - 1 ? (
                <Stack
                  position="relative"
                  padding="2"
                  style={{
                    paddingInlineStart: `calc(${16 * value3}px)`,
                  }}
                >
                  <DepthView depth={value3} />
                  <Button
                    data-element-id="sidebar-show-more-chats-button"
                    data-element-key={value2}
                    onClick={() => {
                      setRecord2((previousRecord2) => ({
                        ...previousRecord2,
                        [value2]: {
                          ...previousRecord2[value2],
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
                      value === "always-dark"
                        ? "hover:bg-white/10 active:bg-white/15 text-white/70 hover:text-white/90"
                        : "hover:bg-slate-900/10 active:bg-slate-900/15 dark:hover:bg-white/10 dark:active:bg-white/15 text-slate-900/70 hover:text-slate-900/90 dark:text-white/70 dark:hover:text-white/90",
                    )}
                  >
                    <Trans
                      id="d4CyQZ"
                      values={{
                        0: length - 1 - end,
                      }}
                    />
                  </Button>
                </Stack>
              ) : null)
            }
          </ReactJsxRuntime.Fragment>
        );
      },
      renderHeader = (value2, value3) => (
        <ChatFolder
          folder={value2}
          depth={value2.depth}
          onProjectSettingsClick={onProjectSettingsClick}
          onEdit={handleEdit}
          onDeleteFolder={handleDeleteFolder}
          onMoveToFolder={handleMoveToFolder2}
          dragHandle={value3}
          onAddNewChat={() => onCreateNewChatInFolder(value2)}
          onAddNewFolder={() => {
            var id;
            let text2;
            id = value2.id;
            text2 = "fo-" + uuidv4();
            return void (callback((items) => {
              let sorted = [...items].sort(
                  (left, right) => (left.order || 0) - (right.order || 0),
                ),
                index = sorted.findIndex((item) => item.id === id);
              if (-1 === index)
                return [
                  {
                    id: text2,
                    title: i18n._({
                      id: "cD8LMQ",
                    }),
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    syncedAt: null,
                    parentID: id,
                  },
                  ...sorted,
                ].map((item, index2) => ({
                  ...item,
                  order: index2,
                }));
              let amount = index + 1;
              for (; amount < sorted.length && sorted[amount].parentID === id; )
                amount++;
              let options = {
                id: text2,
                title: i18n._({
                  id: "cD8LMQ",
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
              ].map((item, index2) => ({
                ...item,
                order: index2,
              }));
            }),
            setSavedFolderOpenState((previousSavedFolderOpenState) => ({
              ...previousSavedFolderOpenState,
              [id]: true,
            })),
            setState5((previousState5) => new Set([...previousState5, text2])));
          }}
          getAgentByID={getAgentByID}
          isNewlyCreated={state5.has(value2.id)}
          onEditStarted={() => {
            setState5((previousState5) => {
              let set = new Set(previousState5);
              set.delete(value2.id);
              return set;
            });
          }}
          open={savedFolderOpenState[value2.id] ?? false}
          setOpen={(value9) =>
            setSavedFolderOpenState((previousSavedFolderOpenState) => ({
              ...previousSavedFolderOpenState,
              [value2.id]: value9,
            }))
          }
          compactStyle={compactSidebarLine}
        />
      ),
      Component = (props) => (
        <FolderRenderHeaderView
          folder={props}
          renderHeader={renderHeader}
          key={props.id}
        >
          {savedFolderOpenState[props.id] ? (
            <ReactJsxRuntime.Fragment>
              {items7
                .filter((item) => item.parentID === props.id)
                .map(Component)}
              {callback9(props.id, props.depth + 1)}
            </ReactJsxRuntime.Fragment>
          ) : null}
        </FolderRenderHeaderView>
      ),
      isMissing3 = !isChatFeatureEnabled(
        "showWorkspaceBar",
        hostConfig.chatFeatures,
      );
    return (
      <div
        onTouchMove={(event) => {
          !state ||
            (-100 >
              RightToLeftLayoutUtilities(event.touches[0].clientX - state) &&
              window.getSelection()?.toString?.() === "" &&
              setSidebarOpen(false));
        }}
        onTouchStart={(event) => {
          setState(event.touches[0].clientX);
        }}
        onTouchEnd={() => {
          setState(null);
        }}
        className="jsx-7078ffb922cb3c38 flex min-h-0 flex-1 flex-col bg-gray-800 max-w-[100vw] hide-when-print"
      >
        <Stack
          id="navbar"
          layout="column"
          grow
          className="jsx-7078ffb922cb3c38"
        >
          <nav
            data-element-id="side-bar-background"
            className={
              "jsx-7078ffb922cb3c38 " +
              (joinClassNames(
                value === "always-dark"
                  ? "bg-[color:--sidebar-color]"
                  : "text-slate-900 dark:text-white bg-slate-100 dark:bg-[color:--sidebar-color]",
                "flex flex-col h-[calc(100dvh)] md:h-svh md:ps-[--workspace-width] pb-[--workspace-height] md:pb-0",
              ) || "")
            }
          >
            <SidebarBeginningPart
              eb={value}
              eJ={helper}
              ev={sidebarColorHue2}
              hostConfig={hostConfig}
              onProfileClick={onProfileClick}
              th={isMissing3}
              setSidebarOpen={setSidebarOpen}
              K={text}
              V={setText}
              eF={flag2}
              e1={helper2}
              eB={setFlag2}
              tags={tags}
              setTags={setTags}
              eU={value6}
              selectedModelIDs={selectedModelIDs}
              setSelectedModelIDs={setSelectedModelIDs}
              selectedChatSortOption={selectedChatSortOption}
              setSelectedChatSortOption={setSelectedChatSortOption}
              eq={items5}
              filteredChats={filteredChats}
              eW={setItems5}
              ew={callback3}
              moveChatsToFolder={moveChatsToFolder}
              viewArchivedChats={viewArchivedChats}
              onUnarchiveMultipleChats={onUnarchiveMultipleChats}
              onArchiveMultipleChats={onArchiveMultipleChats}
              onExportChats={onExportChats}
              e$={flag3}
              onDeleteChats={onDeleteChats}
              eY={setFlag3}
            />
            <SidebarMiddlePart
              chatsLoaded={chatsLoaded}
              K={text}
              viewArchivedChats={viewArchivedChats}
              setViewArchivedChats={setViewArchivedChats}
              eb={value}
              eO={value4}
              tr={items7}
              setFolderCategoryExpanded={setFolderCategoryExpanded}
              folderCategoryExpanded={folderCategoryExpanded}
              Q={callback}
              eg={setState5}
              folderList4={folderList4}
              setSavedFolderOpenState={setSavedFolderOpenState}
              filteredChats={filteredChats}
              moveChatsToFolder={moveChatsToFolder}
              tm={Component}
              compactSidebarLine={compactSidebarLine}
              tc={callback9}
            />
            <div className="jsx-7078ffb922cb3c38 flex-shrink-0">
              <RemindUnsyncedChatsReviewButtonView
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
                  <Trans id="SCsFmd" />
                </Stack>
              ) : null}
              <ApiKeysUnlockButtonView setOpenDecrypt={setOpenDecrypt} />
              {isMissing3 && setOpenSecurityPopup ? (
                <NavSecuritySectionView
                  hostConfig={hostConfig}
                  isAlwaysDark={value === "always-dark"}
                  onOpen={() => setOpenSecurityPopup(true)}
                />
              ) : null}
              <UpgradeOfferBadgeView
                hostConfig={hostConfig}
                licenseVerified={licenseVerified}
                licensePlan={licensePlan}
                setOpenBuy={setOpenBuy}
              />
            </div>
          </nav>
        </Stack>
        <StyledJsxStyle.default id="7078ffb922cb3c38">
          {
            "#navbar.jsx-7078ffb922cb3c38{--lightningcss-light: ;--lightningcss-dark:initial;--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark}"
          }
        </StyledJsxStyle.default>
        <FolderSelectDialogView
          open={!!state3}
          setOpen={(value2) => {
            value2 || setState3(null);
          }}
          folders={folders}
          onFolderSelected={handleFolderSelected}
          excludedFolderIDs={state3?.excludedFolderIDs || []}
        />
        <FolderDeleteDialogView
          open={!!state4}
          setOpen={(value2) => {
            value2 || setState4(null);
          }}
          folder={state4?.folder}
          onConfirmed={state4?.onConfirmed}
          getDeletionCounts={getDeletionCounts}
        />
        <ChatTagsDialogView
          chat={chat}
          open={!!chat}
          setOpen={(value2) => {
            value2 || setChat(null);
          }}
          onUpdateTags={onUpdateChatTags}
        />
      </div>
    );
  });
}
