import { ThemedButton } from "../ui/ThemedButton.jsx";
import { SearchInput } from "../ui/SearchInput.jsx";
import { StaticCategoryNavigation } from "./AgentLibraryViews/StaticCategoryNavigation.jsx";
import {
  useDeletedCharacterIDs,
  useCharacterSettings,
  useCharacterListSortBy,
  usePinnedCharacterOrder,
  useCharacterListLayout,
  useSyncSettingsEnabledMap,
  useMemorySettings,
  messageFWsBTs3,
  AgentsStoreDialogView,
} from "../Agents.jsx";
import { AppDialog } from "../Dialog.jsx";
import { SkillArchiveUtilities } from "../agents/SkillArchiveUtilities.jsx";
import {
  resolveApiOrigin,
  isChatFeatureEnabled,
  uploadAttachment,
  md5Hash,
  defaultExportSelections,
} from "../ChatUtilities.jsx";
import { DEFAULT_MEMORY_SETTINGS } from "../agents/MemoryCommandRuntime.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import {
  getBuiltInAgents,
  filterAgentsBySearch,
  UNCATEGORIZED_CATEGORY,
  AGENT_CATEGORY_ORDER,
} from "../agents/BuiltInAgentRegistry.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { getAppStorage } from "../Storage.jsx";
import { UserCharactersHook } from "../agents/UserCharactersHook.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import { InstalledModelsHook } from "../providers/InstalledModelsHook.jsx";
import { useSession } from "../Session.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { AgentEditor } from "./AgentEditor.jsx";
import { AgentsMobileCategoryItemView } from "./AgentsMobileCategoryItemView.jsx";
import "./AgentsEmptyCreateButtonView.jsx";
import { TrainingExamples } from "./TrainingExamples.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { SaveAiCharacterChangesButton } from "../components/common/SaveAiCharacterChangesButton.jsx";
export function AgentLibrary({
  onCharacterSelected,
  systemCharacters,
  onShare,
  allowEditCreate = true,
  showAddCharacter,
  setShowAddCharacter,
  editingCharacter,
  setEditingCharacter,
}) {
  let value,
    { i18n } = useLingui(),
    { scheduleSync, syncStats } = useSession(),
    { installedModels, allModels } = InstalledModelsHook(),
    [value2, setValue2] = React.useState(""),
    debouncedValue = useDebouncedValue(value2, 300),
    [items, callback] = UserCharactersHook(null),
    {
      getCharacterVersions,
      recordNewCharacterVersion,
      deleteAllCharacterVersions,
    } =
      ((value = React.useCallback(
        async (value3) =>
          (await getAppStorage().get("CHARACTER_VERSIONS_" + value3)) || [],
        [],
      )),
      {
        getCharacterVersions: value,
        recordNewCharacterVersion: React.useCallback(
          async ({ characterID, versionData, revertedFromID }) => {
            let value3 = await getAppStorage().get(
                "CHARACTER_VERSIONS_" + characterID,
              ),
              items2 = [
                {
                  id: uuidv4(),
                  createdAt: Date.now(),
                  data: versionData,
                  revertedFromID,
                },
                ...(value3 || []),
              ];
            await getAppStorage().set(
              "CHARACTER_VERSIONS_" + characterID,
              items2,
            );
          },
          [],
        ),
        deleteAllCharacterVersions: React.useCallback(async (value3) => {
          await getAppStorage().del("CHARACTER_VERSIONS_" + value3);
        }, []),
      }),
    [deletedCharacterIDs, setDeletedCharacterIDs] = useDeletedCharacterIDs([]),
    [selectedCategory, setSelectedCategory] = React.useState("Your agents"),
    [characterSettings, setCharacterSettings] = useCharacterSettings({}),
    chatRuntimeContext = useChatRuntimeContext(),
    { chatFeatures } = chatRuntimeContext.serverHostConfig,
    [characterListSortBy, setCharacterListSortBy] =
      useCharacterListSortBy("title"),
    [flag, setFlag] = React.useState(false),
    [pinnedCharacterOrder, setPinnedCharacterOrder] =
      usePinnedCharacterOrder(null),
    [isOpen, setIsOpen] = React.useState(false),
    items3 = React.useMemo(() => getBuiltInAgents(), []),
    [isDisabled, setIsDisabled] = React.useState(false),
    [characterListLayout, setCharacterListLayout] =
      useCharacterListLayout("grid"),
    [knowledgeBaseTags, setKnowledgeBaseTags] = React.useState({
      loading: true,
    }),
    [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({}),
    { cloudTokenPayload, user } = useHostedUser(),
    [state, setState] = React.useState(null),
    [items4, setItems4] = React.useState([]),
    [memorySettings] = useMemorySettings({
      ...DEFAULT_MEMORY_SETTINGS,
    }),
    historyVersions = React.useMemo(
      () =>
        items4?.map((item) => ({
          id: item.id,
          createdAt: item.createdAt,
          revertedFromID: item.revertedFromID,
        })) || [],
      [items4],
    );
  React.useEffect(() => {
    let setTimeoutResult = setTimeout(() => {
      setFlag(true);
    }, 50);
    callback2();
    return () => clearTimeout(setTimeoutResult);
  }, []);
  let callback2 = async () => {
      try {
        let response = await fetch(
          resolveApiOrigin() + "/api/cloud/knowledge/tags",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
          },
        );
        if (response.status >= 400) {
          let data = await response.json();
          console.error(data);
          return;
        }
        if (!response.ok) return;
        let data2 = await response.json();
        setKnowledgeBaseTags({
          data: data2.tags,
          loading: false,
        });
      } catch (error) {
        console.error(error);
        setKnowledgeBaseTags({
          data: [],
          loading: false,
          error: error.message,
        });
      }
    },
    value4 = chatRuntimeContext.userCanUse("premiumCharacters"),
    { allPlugins } = SkillArchiveUtilities(),
    handleClick = (selectedCategory2) => {
      let element = document.getElementById(selectedCategory2);
      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        setSelectedCategory(selectedCategory2);
      }
    },
    value5 = React.useMemo(
      () =>
        !!(
          !user &&
          isChatFeatureEnabled("systemCharactersForOnlyMembers", chatFeatures)
        ),
      [user, chatFeatures],
    ),
    items5 = React.useMemo(
      () => [...(items || []), ...(systemCharacters || [])],
      [items, systemCharacters],
    ),
    isChatFeatureEnabledResult =
      allowEditCreate && isChatFeatureEnabled("addNewCharacters", chatFeatures),
    isChatFeatureEnabledResult2 =
      isChatFeatureEnabled("defaultCharacters", chatFeatures) && !value5,
    allowSettingModelParameters = isChatFeatureEnabled(
      "modelParametersSettings",
      chatFeatures,
    ),
    items6 = React.useMemo(
      () => filterAgentsBySearch(items5, debouncedValue),
      [debouncedValue, items5],
    ),
    handleUpdate = (value3) => {
      let options = {
        ...items.find((item) => item.id === value3.id),
        ...value3,
        syncedAt: null,
      };
      callback(items.map((item) => (item.id === value3.id ? options : item)));
      scheduleSync();
      recordNewCharacterVersion({
        characterID: options.id,
        versionData: options,
      });
    },
    userCategories = React.useMemo(
      () =>
        [...(items || []), ...(systemCharacters || [])]
          .reduce((accumulator, item) => {
            Array.isArray(item.categories) &&
              item.categories.forEach((category) => {
                accumulator.includes(category) || accumulator.push(category);
              });
            return accumulator;
          }, [])
          .filter(Boolean)
          .sort((left, right) => left.localeCompare(right)),
      [items, systemCharacters],
    ),
    items7 = React.useMemo(
      () =>
        items6
          .reduce(
            (accumulator, item) => {
              (item.categories?.length
                ? item.categories
                : [UNCATEGORIZED_CATEGORY]
              ).forEach((item2) => {
                let found = accumulator.find((item3) => item3.id === item2);
                if (!found) {
                  found = {
                    id: item2,
                    title: item2,
                    data: [],
                  };
                  accumulator.push(found);
                }
                found.data.push(item);
              });
              return accumulator;
            },
            [
              {
                id: UNCATEGORIZED_CATEGORY,
                title: CoreI18n._({
                  id: "b2vAoQ",
                }),
                data: [],
              },
            ],
          )
          .map((item) => {
            let filtered = item.data.filter(
              (item2, index, list) =>
                index ===
                list.findIndex(
                  (item3) =>
                    item3.id === item2.id || item3.sourceID === item2.id,
                ),
            );
            return {
              ...item,
              data: filtered,
            };
          })
          .filter((item) => item.data.length > 0)
          .sort((left, right) => {
            if (left.id === UNCATEGORIZED_CATEGORY) return -1;
            if (right.id === UNCATEGORIZED_CATEGORY) return 1;
            let index = AGENT_CATEGORY_ORDER.indexOf(left.id),
              index2 = AGENT_CATEGORY_ORDER.indexOf(right.id);
            return -1 === index && -1 === index2
              ? left.title.localeCompare(right.title)
              : -1 === index
                ? -1
                : -1 === index2
                  ? 1
                  : index - index2;
          }),
      [items6],
    ),
    Component = ({
      disabled,
      onClick,
      disabledContent,
      tooltipContent,
      icon: _Viewa,
      text,
    }) => (
      <button
        disabled={disabled}
        onClick={onClick}
        data-tooltip-content={disabled ? disabledContent : tooltipContent}
        {...(tooltipContent && {
          "data-tooltip-id": "global",
        })}
        className="relative group font-medium flex items-center justify-center gap-1 text-sm p-1.5 focus-visible:outline-blue-500 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:text-gray-200 dark:disabled:text-gray-600 disabled:select-none"
        aria-label={text || tooltipContent}
      >
        <_Viewa className="h-[18px] w-[18px] shrink-0 text-gray-400 group-hover:text-black dark:group-hover:text-white transition-all group-disabled:text-gray-200 dark:group-disabled:text-gray-600 group-disabled:select-none" />
        <span className="text-gray-600 dark:text-gray-200 group-hover:text-black dark:group-hover:text-white transition-all">
          {text}
        </span>
      </button>
    ),
    callback3 = ({ className }) => (
      <div className={className}>
        <Text as="h2" scale="xl3" weight="bold">
          <Trans id="8Uv5e6" />
        </Text>
        <Text as="p" tone="captionGray" scale="sm">
          <Trans id="AP0pC3" />
        </Text>
      </div>
    ),
    callback4 = ({ className }) => (
      <SearchInput
        containerClassName={className}
        data-element-id="search-characters"
        placeholder={CoreI18n._({
          id: "4IdIIf",
        })}
        value={value2}
        onChange={(event) => setValue2(event.target.value)}
        onKeyDown={(event) => {
          if ("Escape" === event.key && "" !== value2) {
            event.preventDefault();
            setValue2("");
          }
        }}
      />
    ),
    callback5 = async (items2 = []) => {
      let items8 = [];
      for (let item of items2) {
        let uploadAttachmentResult = await uploadAttachment(item);
        if (!uploadAttachmentResult)
          throw {
            userMessage: CoreI18n._({
              id: "TdwkIA",
              values: {
                0: item.metadata?.name,
              },
            }),
          };
        items8.push(uploadAttachmentResult);
      }
      return items8;
    },
    handleAdd = (value3) => {
      let options = {
        ...value3,
        id: "a-" + uuidv4(),
        type: "user",
        color: "#fff",
        createdAt: new Date(),
        lastUsedAt: new Date(),
        syncedAt: null,
      };
      callback([options, ...(items || [])]);
      scheduleSync();
      recordNewCharacterVersion({
        characterID: options.id,
        versionData: options,
      });
    },
    handleClick2 = () => {
      if (isDisabled) return;
      let element = document.createElement("input");
      element.type = "file";
      element.accept = "application/json";
      element.onchange = (event) => {
        let value3 = event.target.files[0],
          fileReader = new FileReader();
        fileReader.onload = async (event2) => {
          setIsDisabled(true);
          let value6 = toast.loading(
              CoreI18n._({
                id: "hdsaJo",
              }),
            ),
            result = event2.target.result;
          try {
            let parsed = JSON.parse(result),
              md5HashResult = md5Hash(JSON.stringify(parsed.data));
            if (parsed.checksum !== md5HashResult)
              return void toast.error(
                CoreI18n._({
                  id: "tea9y8",
                }),
              );
            let data = parsed.data,
              callback5Result = await callback5(data.trainingFiles || []);
            data.trainingFiles = callback5Result;
            handleAdd(data);
            toast.success(
              CoreI18n._({
                id: "PZkaBL",
              }),
            );
          } catch (error) {
            console.error("Failed to import AI agent from JSON", error);
            toast.error(error?.userMessage || i18n._(messageFWsBTs3));
          } finally {
            setIsDisabled(false);
            toast.dismiss(value6);
          }
        };
        fileReader.readAsText(value3);
      };
      element.click();
    },
    callback6 = () => (
      <Menu as="div" className="relative -ms-px block">
        <MenuButton
          data-element-id="create-chatacter"
          className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors p-2.5 rounded-xl rounded-s-none border-s border-black border-opacity-40 inline-flex justify-center items-center gap-2 overflow-hidden text-white bg-blue-600 hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600 h-10"
          disabled={isDisabled}
        >
          <Text as="span" srOnly>
            <Trans id="aR3Jrq" />
          </Text>
          <ChevronDownIcon className="w-6 h-6" aria-hidden="true" />
        </MenuButton>
        <MenuItems
          data-element-id="agents-create-menu"
          modal={false}
          className="absolute end-0 z-20 -me-1 mt-2 origin-top-right rounded-lg bg-white ring-1 shadow-md ring-black ring-opacity-5 dark:ring-white/[15%] focus:outline-none dark:bg-[--main-dark-popup-color]"
        >
          <div className="p-1">
            <MenuItem>
              <Button
                data-element-id="agents-import-json-menu-item"
                layout="row"
                gap="2"
                scale="sm"
                padding="md"
                wrap="nowrap"
                className="rounded-[5px] text-slate-900 justify-end hover:bg-slate-100 dark:text-white dark:hover:bg-white/20"
                onClick={handleClick2}
                disabled={isDisabled}
              >
                {isDisabled ? (
                  CoreI18n._({
                    id: "hdsaJo",
                  })
                ) : (
                  <Trans id="Owtkdq" />
                )}
              </Button>
            </MenuItem>
          </div>
        </MenuItems>
      </Menu>
    ),
    callback7 = React.useCallback(
      async (value3) => {
        setItems4(await getCharacterVersions(value3));
      },
      [getCharacterVersions],
    );
  React.useEffect(() => {
    editingCharacter ? callback7(editingCharacter.id) : setItems4([]);
  }, [editingCharacter, callback7]);
  return (
    <ReactJsxRuntime.Fragment>
      {showAddCharacter || editingCharacter ? (
        <div className="h-full">
          <AgentEditor
            userCategories={userCategories}
            showHeaderButtons={true}
            shouldSyncTrainingFiles={
              !!(
                cloudTokenPayload &&
                syncStats?.apis?.blobv2 &&
                (syncSettingsEnabledMap.characters ??
                  defaultExportSelections.characters) &&
                (syncSettingsEnabledMap.attachments ??
                  defaultExportSelections.attachments)
              )
            }
            showPreview={false}
            character={editingCharacter}
            showMemorySection={isChatFeatureEnabled("useMemory", chatFeatures)}
            showMemoryDisabledWarning={!memorySettings?.enableAgent}
            showTemporaryChatSection={isChatFeatureEnabled(
              "allowTemporaryChats",
              chatFeatures,
            )}
            onCancel={() => {
              setShowAddCharacter(false);
              setEditingCharacter(null);
            }}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            availableModels={installedModels}
            allowSelectModelAutoFill={isChatFeatureEnabled(
              "modelSettings",
              chatFeatures,
            )}
            showModelSection={isChatFeatureEnabled(
              "modelSettings",
              chatFeatures,
            )}
            allPlugins={allPlugins}
            instanceBaseURL={window.location.origin}
            allowSettingModelParameters={allowSettingModelParameters}
            knowledgeBaseTags={knowledgeBaseTags}
            showKnowledgeBaseSection={
              !chatRuntimeContext.serverHostConfig.managed ||
              chatRuntimeContext.serverHostConfig.allowUserAPIKey
            }
            showDynamicContextSection={isChatFeatureEnabled(
              "allowDynamicContext",
              chatFeatures,
            )}
            historyVersions={historyVersions}
            onSelectHistoryVersion={async (event) => {
              setState(items4.find((item) => item.id === event.id));
            }}
            showUpdateHistory={true}
          />
        </div>
      ) : (
        <div>
          <div
            data-element-id="character-list-header"
            className="z-10 px-6 py-4 hidden lg:flex items-center justify-between gap-5 lg:sticky top-0 bg-white dark:bg-[--main-dark-color]"
          >
            {callback3({
              className: "space-y-1",
            })}
            <Stack layout="row" gap="2">
              {callback4({
                className: "relative w-full",
              })}
              {isChatFeatureEnabledResult ? (
                <Stack
                  layout="row"
                  align="center"
                  justify="start"
                  rounded="xl"
                  className="antialiased"
                >
                  <Button
                    data-element-id="create-chatacter"
                    onClick={() => setShowAddCharacter(true)}
                    variant="solid"
                    rounded="xl"
                    weight="semibold"
                    layout="inlineCenter"
                    gap="2"
                    transition="colors"
                    scale="sm"
                    padding="wide"
                    align="center"
                    wrap="nowrap"
                    outlineOffset
                    className="py-2.5 sm:text-base leading-normal rounded-e-none h-10"
                  >
                    <Trans id="1DAtaq" />
                  </Button>
                  {callback6()}
                </Stack>
              ) : null}
              {isChatFeatureEnabledResult2 ? (
                <ThemedButton
                  data-element-id="agents-browse-button"
                  onClick={() => setIsOpen(true)}
                  type="button"
                  theme="slate"
                >
                  <Text as="span" nowrap>
                    <Trans id="kxIENU" />
                  </Text>
                </ThemedButton>
              ) : null}
            </Stack>
          </div>
          {callback3({
            className: "block lg:hidden px-6 pt-4 space-y-1",
          })}
          <div
            data-element-id="sticky-agent-header-mobile"
            className="block lg:hidden px-6 pt-4 pb-1.5 lg:py-4 bg-white dark:bg-[--main-dark-color] sticky top-0 w-full z-10 space-y-2"
          >
            <Stack layout="wrap" justify="between" gap="2">
              {callback4({
                className: "relative grow w-full",
              })}
              {isChatFeatureEnabledResult || isChatFeatureEnabledResult2 ? (
                <Stack layout="row" justify="end" gap="2" grow>
                  {isChatFeatureEnabledResult ? (
                    <Stack
                      layout="row"
                      align="center"
                      justify="start"
                      fullWidth
                      rounded="xl"
                      className="antialiased sm:w-fit"
                    >
                      <Button
                        data-element-id="create-chatacter"
                        onClick={() => setShowAddCharacter(true)}
                        variant="solid"
                        rounded="xl"
                        weight="semibold"
                        layout="inlineCenter"
                        gap="2"
                        fullWidth
                        transition="colors"
                        scale="sm"
                        padding="wide"
                        align="center"
                        wrap="nowrap"
                        outlineOffset
                        className="py-2.5 sm:text-base leading-normal rounded-e-none flex-grow self-stretch h-10"
                      >
                        <span>
                          <Trans id="1DAtaq" />
                        </span>
                      </Button>
                      {callback6()}
                    </Stack>
                  ) : null}
                  {isChatFeatureEnabledResult2 ? (
                    <ThemedButton
                      data-element-id="agents-browse-button"
                      onClick={() => setIsOpen(true)}
                      type="button"
                      theme="slate"
                    >
                      <Text as="span" nowrap>
                        <Trans id="kxIENU" />
                      </Text>
                    </ThemedButton>
                  ) : null}
                </Stack>
              ) : null}
            </Stack>
            {value5 || !flag ? null : (
              <AgentsMobileCategoryItemView
                items={items7}
                onClick={handleClick}
                selectedCategory={selectedCategory}
              />
            )}
          </div>
          <StaticCategoryNavigation
            em={value5}
            F={flag}
            ej={items7}
            eu={handleClick}
            selectedCategory={selectedCategory}
            setCharacterListLayout={setCharacterListLayout}
            characterListLayout={characterListLayout}
            characterListSortBy={characterListSortBy}
            setCharacterListSortBy={setCharacterListSortBy}
            setEditingCharacter={setEditingCharacter}
            eo={value4}
            ey={Component}
            S={callback}
            O={items}
            scheduleSync={scheduleSync}
            onShare={onShare}
            setDeletedCharacterIDs={setDeletedCharacterIDs}
            deleteAllCharacterVersions={deleteAllCharacterVersions}
            characterSettings={characterSettings}
            setCharacterSettings={setCharacterSettings}
            eb={handleUpdate}
            pinnedCharacterOrder={pinnedCharacterOrder}
            setPinnedCharacterOrder={setPinnedCharacterOrder}
            onCharacterSelected={onCharacterSelected}
            allowEditCreate={allowEditCreate}
            k={debouncedValue}
            eh={isChatFeatureEnabledResult}
            setShowAddCharacter={setShowAddCharacter}
          />
        </div>
      )}
      {isChatFeatureEnabledResult2 ? (
        <AgentsStoreDialogView
          open={isOpen}
          setOpen={setIsOpen}
          onSelected={(event) => {
            let mapped = event
              .map((item) => {
                let found = items3.find((item2) => item2.id === item);
                if (
                  !(items5 || []).find(
                    (item2) => item2.id === item || item2.sourceID === item,
                  )
                )
                  return found;
              })
              .filter(Boolean)
              .map((item) => ({
                ...item,
                id: "a-" + uuidv4(),
                sourceID: item.id,
              }));
            callback([...(items || []), ...mapped]);
            scheduleSync();
            mapped.forEach((item) => {
              recordNewCharacterVersion({
                characterID: item.id,
                versionData: item,
              });
            });
            toast.success(
              CoreI18n._({
                id: "lXxAVN",
              }),
            );
          }}
          installedIDs={
            items5
              ?.flatMap((item) => [item.id, item.sourceID])
              .filter(Boolean) || []
          }
        />
      ) : null}
      <AppDialog
        data-element-id="agents-history-version-dialog"
        max2={true}
        open={!!state}
        setOpen={() => {
          setState(null);
        }}
        showCloseButton={false}
      >
        <div className="min-h-screen">
          {state ? (
            <Stack layout="column" gap="4">
              <TrainingExamples
                character={state.data}
                showKnowledgeBaseSection={true}
                allModels={allModels}
              />
              <Stack layout="row" justify="center" gap="2">
                {state.id === historyVersions[0]?.id ? (
                  <SaveAiCharacterChangesButton
                    onClick={() => {
                      setState(null);
                    }}
                  >
                    <span>
                      <Trans id="yz7wBu" />
                    </span>
                  </SaveAiCharacterChangesButton>
                ) : (
                  <ReactJsxRuntime.Fragment>
                    <SaveAiCharacterChangesButton
                      onClick={() => {
                        if (!state || !editingCharacter) return;
                        let found = items.find(
                          (item) => item.id === editingCharacter.id,
                        );
                        if (!found) return;
                        let options = {
                          ...found,
                          ...state.data,
                          syncedAt: null,
                        };
                        callback((items2) =>
                          items2.map((item) =>
                            item.id === found.id ? options : item,
                          ),
                        );
                        scheduleSync();
                        recordNewCharacterVersion({
                          characterID: options.id,
                          versionData: options,
                          revertedFromID: state.id,
                        });
                        setShowAddCharacter(false);
                        setEditingCharacter(null);
                        setState(null);
                        toast.success(
                          CoreI18n._({
                            id: "sRepeD",
                          }),
                        );
                      }}
                    >
                      <span>
                        <Trans id="vHfdKp" />
                      </span>
                    </SaveAiCharacterChangesButton>
                    <button
                      data-element-id="agents-history-version-cancel-button"
                      onClick={() => {
                        setState(null);
                      }}
                      className="-me-2 sm:me-0 aspect-square h-fit sm:h-auto sm:aspect-auto inline-flex items-center p-2 sm:px-4 sm:py-2 border border-transparent text-sm font-medium rounded-md text-gray-900 sm:bg-gray-200 dark:text-white hover:bg-gray-300 dark:sm:bg-gray-700 dark:hover:bg-gray-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-600 disabled:bg-gray-100 dark:disabled:bg-gray-800 disabled:cursor-not-allowed dark:focus-visible:ring-offset-black transition-colors whitespace-nowrap gap-1"
                    >
                      <span>
                        <Trans id="dEgA5A" />
                      </span>
                    </button>
                  </ReactJsxRuntime.Fragment>
                )}
              </Stack>
            </Stack>
          ) : null}
        </div>
      </AppDialog>
    </ReactJsxRuntime.Fragment>
  );
}
