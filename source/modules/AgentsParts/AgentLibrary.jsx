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
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.jsx";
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
import { v4 as uuidv4 } from "uuid";
import { getAppStorage } from "../Storage.jsx";
import { useUserCharacters } from "../agents/UserCharactersHook.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import { useInstalledModels } from "../providers/InstalledModelsHook.jsx";
import { useSession } from "../Session.jsx";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { MenuItem } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AgentEditor } from "./AgentEditor.jsx";
import { AgentsMobileCategoryItem } from "./AgentsMobileCategoryItem.jsx";
import "./AgentsEmptyCreateButton.jsx";
import { TrainingExamples } from "./TrainingExamples.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Button } from "../components/ui/Button.jsx";
import { SaveAiCharacterChangesButton } from "../components/common/SaveAiCharacterChangesButton.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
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
  const { i18n } = useLingui();
  const { scheduleSync, syncStats } = useSession();
  const { installedModels, allModels } = useInstalledModels();
  const [elevenAPIKey, setElevenAPIKey] = useState("");
  const debouncedValue = useDebouncedValue(elevenAPIKey, 300);
  const [userCharacters, setUserCharacters] = useUserCharacters(null);
  const getCharacterVersions2 = useCallback(
    async (characterID) =>
      (await getAppStorage().get("CHARACTER_VERSIONS_" + characterID)) || [],
    [],
  );
  const {
    getCharacterVersions,
    recordNewCharacterVersion,
    deleteAllCharacterVersions,
  } = {
    getCharacterVersions: getCharacterVersions2,
    recordNewCharacterVersion: useCallback(
      async ({ characterID, versionData, revertedFromID }) => {
        const versions = await getAppStorage().get(
          "CHARACTER_VERSIONS_" + characterID,
        );
        const nextVersions = [
          {
            id: uuidv4(),
            createdAt: Date.now(),
            data: versionData,
            revertedFromID,
          },
          ...(versions || []),
        ];
        await getAppStorage().set(
          "CHARACTER_VERSIONS_" + characterID,
          nextVersions,
        );
      },
      [],
    ),
    deleteAllCharacterVersions: useCallback(async (characterID) => {
      await getAppStorage().del("CHARACTER_VERSIONS_" + characterID);
    }, []),
  };
  const [deletedCharacterIDs, setDeletedCharacterIDs] = useDeletedCharacterIDs(
    [],
  );
  const [selectedCategory, setSelectedCategory] = useState("Your agents");
  const [characterSettings, setCharacterSettings] = useCharacterSettings({});
  const chatRuntimeContext = useChatRuntimeContext();
  const { chatFeatures } = chatRuntimeContext.serverHostConfig;
  const [characterListSortBy, setCharacterListSortBy] =
    useCharacterListSortBy("title");
  const [showAgents, setShowAgents] = useState(false);
  const [pinnedCharacterOrder, setPinnedCharacterOrder] =
    usePinnedCharacterOrder(null);
  const [isOpen, setIsOpen] = useState(false);
  const getBuilt = useMemo(() => getBuiltInAgents(), []);
  const [isDisabled, setIsDisabled] = useState(false);
  const [characterListLayout, setCharacterListLayout] =
    useCharacterListLayout("grid");
  const [knowledgeBaseTags, setKnowledgeBaseTags] = useState({
    loading: true,
  });
  const [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({});
  const { cloudTokenPayload, user } = useHostedUser();
  const [state, setState] = useState(null);
  const [characterVersions, setCharacterVersions] = useState([]);
  const [memorySettings] = useMemorySettings({
    ...DEFAULT_MEMORY_SETTINGS,
  });
  const historyVersions = useMemo(
    () =>
      characterVersions?.map((characterVersion) => ({
        id: characterVersion.id,
        createdAt: characterVersion.createdAt,
        revertedFromID: characterVersion.revertedFromID,
      })) || [],
    [characterVersions],
  );
  useEffect(() => {
    const setTimeoutResult = setTimeout(() => {
      setShowAgents(true);
    }, 50);
    updateKnowledgeBaseTags();
    return () => clearTimeout(setTimeoutResult);
  }, []);
  const updateKnowledgeBaseTags = async () => {
    try {
      const response = await fetch(
        resolveApiOrigin() + "/api/cloud/knowledge/tags",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
          },
        },
      );
      if (response.status >= 400) {
        const data = await response.json();
        console.error(data);
        return;
      }
      if (!response.ok) return;
      const responseData = await response.json();
      setKnowledgeBaseTags({
        data: responseData.tags,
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
  };
  const canUsePremiumAgents =
    chatRuntimeContext.userCanUse("premiumCharacters");
  const { allPlugins } = useAvailablePlugins();
  const handleClick = (selectedCategory) => {
    const element = document.getElementById(selectedCategory);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setSelectedCategory(selectedCategory);
    }
  };
  const mustSignIn = useMemo(
    () =>
      !!(
        !user &&
        isChatFeatureEnabled("systemCharactersForOnlyMembers", chatFeatures)
      ),
    [user, chatFeatures],
  );
  const allAgents = useMemo(
    () => [...(userCharacters || []), ...(systemCharacters || [])],
    [userCharacters, systemCharacters],
  );
  const isChatFeatureEnabledResult =
    allowEditCreate && isChatFeatureEnabled("addNewCharacters", chatFeatures);
  const isChatFeatureEnabledResult2 =
    isChatFeatureEnabled("defaultCharacters", chatFeatures) && !mustSignIn;
  const allowSettingModelParameters = isChatFeatureEnabled(
    "modelParametersSettings",
    chatFeatures,
  );
  const handleFilterAgentsBySearch = useMemo(
    () => filterAgentsBySearch(allAgents, debouncedValue),
    [debouncedValue, allAgents],
  );
  const handleUpdate = (character) => {
    const options = {
      ...userCharacters.find((item) => item.id === character.id),
      ...character,
      syncedAt: null,
    };
    setUserCharacters(
      userCharacters.map((item) => (item.id === character.id ? options : item)),
    );
    scheduleSync();
    recordNewCharacterVersion({
      characterID: options.id,
      versionData: options,
    });
  };
  const userCategories = useMemo(
    () =>
      [...(userCharacters || []), ...(systemCharacters || [])]
        .reduce((accumulator, item) => {
          if (Array.isArray(item.categories)) {
            item.categories.forEach((category) => {
              if (!accumulator.includes(category)) {
                accumulator.push(category);
              }
            });
          }
          return accumulator;
        }, [])
        .filter(Boolean)
        .sort((left, right) => left.localeCompare(right)),
    [userCharacters, systemCharacters],
  );
  const filteredAgents = useMemo(
    () =>
      handleFilterAgentsBySearch
        .reduce(
          (accumulator, item) => {
            (item.categories?.length
              ? item.categories
              : [UNCATEGORIZED_CATEGORY]
            ).forEach((category) => {
              let found = accumulator.find((group) => group.id === category);
              if (!found) {
                found = {
                  id: category,
                  title: category,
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
                id: "b2vAoQ" /* Uncategorized */,
              }),
              data: [],
            },
          ],
        )
        .map((item) => {
          const filtered = item.data.filter(
            (candidate, index, list) =>
              index ===
              list.findIndex(
                (agent) =>
                  agent.id === candidate.id || agent.sourceID === candidate.id,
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
          const index = AGENT_CATEGORY_ORDER.indexOf(left.id);
          const rightIndex = AGENT_CATEGORY_ORDER.indexOf(right.id);
          if (index === -1 && rightIndex === -1) {
            return left.title.localeCompare(right.title);
          }
          if (index === -1) return -1;
          if (rightIndex === -1) return 1;
          return index - rightIndex;
        }),
    [handleFilterAgentsBySearch],
  );
  const Component = ({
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
      <Text
        tone="grayQuiet"
        transition="all"
        className="group-hover:text-black dark:group-hover:text-white"
      >
        {text}
      </Text>
    </button>
  );
  const renderDiv = ({ className }) => (
    <div className={className}>
      <Heading scale="xl3" weight="bold">
        <Trans id="8Uv5e6" /* Agents */ />
      </Heading>
      <Paragraph tone="captionGray" scale="sm">
        <Trans
          id="AP0pC3" /* Agents are pre-built AI assistants for specific tasks. */
        />
      </Paragraph>
    </div>
  );
  const renderSearchInput = ({ className }) => (
    <SearchInput
      containerClassName={className}
      data-element-id="search-characters"
      placeholder={CoreI18n._({
        id: "4IdIIf" /* Search AI agents... */,
      })}
      value={elevenAPIKey}
      onChange={(event) => setElevenAPIKey(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === "Escape" && elevenAPIKey !== "") {
          event.preventDefault();
          setElevenAPIKey("");
        }
      }}
    />
  );
  const importTrainingFiles = async (trainingFiles = []) => {
    const uploadedFiles = [];
    for (const trainingFile of trainingFiles) {
      const uploadAttachmentResult = await uploadAttachment(trainingFile);
      if (!uploadAttachmentResult)
        throw {
          userMessage: CoreI18n._({
            id: "TdwkIA" /* Some of the training files are not available: {0} */,
            values: {
              0: trainingFile.metadata?.name,
            },
          }),
        };
      uploadedFiles.push(uploadAttachmentResult);
    }
    return uploadedFiles;
  };
  const handleAdd = (character) => {
    const options = {
      ...character,
      id: "a-" + uuidv4(),
      type: "user",
      color: "#fff",
      createdAt: new Date(),
      lastUsedAt: new Date(),
      syncedAt: null,
    };
    setUserCharacters([options, ...(userCharacters || [])]);
    scheduleSync();
    recordNewCharacterVersion({
      characterID: options.id,
      versionData: options,
    });
  };
  const handleClick2 = () => {
    if (isDisabled) return;
    const element = document.createElement("input");
    element.type = "file";
    element.accept = "application/json";
    element.onchange = (event) => {
      const file = event.target.files[0];
      const fileReader = new FileReader();
      fileReader.onload = async (event) => {
        setIsDisabled(true);
        const toastID = toast.loading(
          CoreI18n._({
            id: "hdsaJo" /* Importing... */,
          }),
        );
        const targetResult = event.target.result;
        try {
          const parsed = JSON.parse(targetResult);
          const md5HashResult = md5Hash(JSON.stringify(parsed.data));
          if (parsed.checksum !== md5HashResult) {
            toast.error(
              CoreI18n._({
                id: "tea9y8" /* Failed to import because the file is corrupted */,
              }),
            );
            return;
          }
          const data = parsed.data;
          const importTrainingFilesResult = await importTrainingFiles(
            data.trainingFiles || [],
          );
          data.trainingFiles = importTrainingFilesResult;
          handleAdd(data);
          toast.success(
            CoreI18n._({
              id: "PZkaBL" /* Imported successfully! */,
            }),
          );
        } catch (error) {
          console.error("Failed to import AI agent from JSON", error);
          toast.error(error?.userMessage || i18n._(messageFWsBTs3));
        } finally {
          setIsDisabled(false);
          toast.dismiss(toastID);
        }
      };
      fileReader.readAsText(file);
    };
    element.click();
  };
  const renderMenu = () => (
    <Dropdown position="relative" layout="block" joined>
      <MenuTrigger
        data-element-id="create-chatacter"
        variant="solid"
        layout="inlineCenter"
        rounded="xl"
        gap="2"
        transition="colors"
        overflowHidden
        outlineOffset
        h="10"
        joined="end"
        sideLine="start"
        className="p-2.5 border-black border-opacity-40"
        disabled={isDisabled}
      >
        <ScreenReaderText>
          <Trans id="aR3Jrq" /* Open options */ />
        </ScreenReaderText>
        <ChevronDownIcon className="w-6 h-6" aria-hidden="true" />
      </MenuTrigger>
      <MenuPanel
        data-element-id="agents-create-menu"
        modal={false}
        ring="black"
        placement="end"
        fill="popup"
        rounded="lg"
        offset="2"
        layer="20"
        grow="topEnd"
        quiet
        shadow="md"
        className="-me-1 dark:ring-white/[15%]"
      >
        <Stack padding="1">
          <MenuItem>
            <Button
              data-element-id="agents-import-json-menu-item"
              layout="row"
              gap="2"
              scale="sm"
              padding="md"
              wrap="nowrap"
              tone="strong"
              className="rounded-[5px] justify-end hover:bg-slate-100 dark:hover:bg-white/20"
              onClick={handleClick2}
              disabled={isDisabled}
            >
              {isDisabled ? (
                CoreI18n._({
                  id: "hdsaJo" /* Importing... */,
                })
              ) : (
                <Trans id="Owtkdq" /* Import from JSON */ />
              )}
            </Button>
          </MenuItem>
        </Stack>
      </MenuPanel>
    </Dropdown>
  );
  const updateItems = useCallback(
    async (editingCharacterID) => {
      setCharacterVersions(await getCharacterVersions(editingCharacterID));
    },
    [getCharacterVersions],
  );
  useEffect(() => {
    if (editingCharacter) {
      updateItems(editingCharacter.id);
    } else {
      setCharacterVersions([]);
    }
  }, [editingCharacter, updateItems]);
  return (
    <>
      {showAddCharacter || editingCharacter ? (
        <Stack fullHeight>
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
              setState(
                characterVersions.find(
                  (characterVersion) => characterVersion.id === event.id,
                ),
              );
            }}
            showUpdateHistory={true}
          />
        </Stack>
      ) : (
        <div>
          <Box
            data-element-id="character-list-header"
            fill="main"
            align="center"
            justify="between"
            gap="5"
            px="6"
            py="4"
            hidden
            layer="10"
            insetTo="top"
            className="lg:flex lg:sticky"
          >
            {renderDiv({
              className: "space-y-1",
            })}
            <Row gap="2" align="none">
              {renderSearchInput({
                className: "relative w-full",
              })}
              {isChatFeatureEnabledResult ? (
                <Row antialiased rounded="xl" justify="start">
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
                    h="10"
                    py="2.5"
                    scaleSm="base"
                    leading="normal"
                    joined="start"
                  >
                    <Trans id="1DAtaq" /* Create AI agent */ />
                  </Button>
                  {renderMenu()}
                </Row>
              ) : null}
              {isChatFeatureEnabledResult2 ? (
                <ThemedButton
                  data-element-id="agents-browse-button"
                  onClick={() => setIsOpen(true)}
                  type="button"
                  theme="slate"
                >
                  <Text nowrap>
                    <Trans id="kxIENU" /* Browse agents */ />
                  </Text>
                </ThemedButton>
              ) : null}
            </Row>
          </Box>
          {renderDiv({
            className: "block lg:hidden px-6 pt-4 space-y-1",
          })}
          <Stack
            data-element-id="sticky-agent-header-mobile"
            fill="main"
            layout="block"
            space="2"
            fullWidth
            position="sticky"
            pyLg="4"
            pb="1.5"
            pt="4"
            px="6"
            layer="10"
            insetTo="top"
            className="lg:hidden"
          >
            <SplitRow gap="2" wrapItems align="none">
              {renderSearchInput({
                className: "relative grow w-full",
              })}
              {isChatFeatureEnabledResult || isChatFeatureEnabledResult2 ? (
                <Row justify="end" gap="2" grow align="none">
                  {isChatFeatureEnabledResult ? (
                    <Row
                      antialiased
                      rounded="xl"
                      justify="start"
                      fullWidth
                      className="sm:w-fit"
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
                        h="10"
                        py="2.5"
                        scaleSm="base"
                        leading="normal"
                        joined="start"
                        className="flex-grow self-stretch"
                      >
                        <span>
                          <Trans id="1DAtaq" /* Create AI agent */ />
                        </span>
                      </Button>
                      {renderMenu()}
                    </Row>
                  ) : null}
                  {isChatFeatureEnabledResult2 ? (
                    <ThemedButton
                      data-element-id="agents-browse-button"
                      onClick={() => setIsOpen(true)}
                      type="button"
                      theme="slate"
                    >
                      <Text nowrap>
                        <Trans id="kxIENU" /* Browse agents */ />
                      </Text>
                    </ThemedButton>
                  ) : null}
                </Row>
              ) : null}
            </SplitRow>
            {mustSignIn || !showAgents ? null : (
              <AgentsMobileCategoryItem
                items={filteredAgents}
                onClick={handleClick}
                selectedCategory={selectedCategory}
              />
            )}
          </Stack>
          <StaticCategoryNavigation
            mustSignIn={mustSignIn}
            showAgents={showAgents}
            filteredAgents={filteredAgents}
            handleClick={handleClick}
            selectedCategory={selectedCategory}
            setCharacterListLayout={setCharacterListLayout}
            characterListLayout={characterListLayout}
            characterListSortBy={characterListSortBy}
            setCharacterListSortBy={setCharacterListSortBy}
            setEditingCharacter={setEditingCharacter}
            canUsePremiumAgents={canUsePremiumAgents}
            renderAgentAction={Component}
            setUserCharacters={setUserCharacters}
            userCharacters={userCharacters}
            scheduleSync={scheduleSync}
            onShare={onShare}
            setDeletedCharacterIDs={setDeletedCharacterIDs}
            deleteAllCharacterVersions={deleteAllCharacterVersions}
            characterSettings={characterSettings}
            setCharacterSettings={setCharacterSettings}
            handleUpdate={handleUpdate}
            pinnedCharacterOrder={pinnedCharacterOrder}
            setPinnedCharacterOrder={setPinnedCharacterOrder}
            onCharacterSelected={onCharacterSelected}
            allowEditCreate={allowEditCreate}
            debouncedValue={debouncedValue}
            isChatFeatureEnabledResult={isChatFeatureEnabledResult}
            setShowAddCharacter={setShowAddCharacter}
          />
        </div>
      )}
      {isChatFeatureEnabledResult2 ? (
        <AgentsStoreDialogView
          open={isOpen}
          setOpen={setIsOpen}
          onSelected={(event) => {
            const mapped = event
              .map((id) => {
                const found = getBuilt.find(
                  (builtInAgent) => builtInAgent.id === id,
                );
                if (
                  !(allAgents || []).find(
                    (agent) => agent.id === id || agent.sourceID === id,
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
            setUserCharacters([...(userCharacters || []), ...mapped]);
            scheduleSync();
            mapped.forEach((item) => {
              recordNewCharacterVersion({
                characterID: item.id,
                versionData: item,
              });
            });
            toast.success(
              CoreI18n._({
                id: "lXxAVN" /* Added to your agents */,
              }),
            );
          }}
          installedIDs={
            allAgents
              ?.flatMap((agent) => [agent.id, agent.sourceID])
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
            <Column gap="4">
              <TrainingExamples
                character={state.data}
                showKnowledgeBaseSection={true}
                allModels={allModels}
              />
              <Row gap="2" justify="center" align="none">
                {state.id === historyVersions[0]?.id ? (
                  <SaveAiCharacterChangesButton
                    onClick={() => {
                      setState(null);
                    }}
                  >
                    <span>
                      <Trans id="yz7wBu" /* Close */ />
                    </span>
                  </SaveAiCharacterChangesButton>
                ) : (
                  <>
                    <SaveAiCharacterChangesButton
                      onClick={() => {
                        if (!state || !editingCharacter) return;
                        const found = userCharacters.find(
                          (item) => item.id === editingCharacter.id,
                        );
                        if (!found) return;
                        const options = {
                          ...found,
                          ...state.data,
                          syncedAt: null,
                        };
                        setUserCharacters((previousUserCharacters) =>
                          previousUserCharacters.map((previousUserCharacter) =>
                            previousUserCharacter.id === found.id
                              ? options
                              : previousUserCharacter,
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
                            id: "sRepeD" /* Successfully rolled back to the previous version of the AI agent */,
                          }),
                        );
                      }}
                    >
                      <span>
                        <Trans id="vHfdKp" /* Rollback */ />
                      </span>
                    </SaveAiCharacterChangesButton>
                    <Button
                      data-element-id="agents-history-version-cancel-button"
                      onClick={() => {
                        setState(null);
                      }}
                      layout="inlineRow"
                      tone="grayStrong"
                      rounded="md"
                      weight="medium"
                      gap="1"
                      transition="colors"
                      scale="sm"
                      padding="iconMd"
                      box="square"
                      wrap="nowrap"
                      border
                      blockedWhenDisabled
                      line="transparent"
                      className="-me-2 sm:me-0 h-fit sm:h-auto sm:aspect-auto sm:px-4 sm:py-2 sm:bg-gray-200 hover:bg-gray-300 dark:sm:bg-gray-700 dark:hover:bg-gray-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-600 disabled:bg-gray-100 dark:disabled:bg-gray-800 dark:focus-visible:ring-offset-black"
                    >
                      <span>
                        <Trans id="dEgA5A" /* Cancel */ />
                      </span>
                    </Button>
                  </>
                )}
              </Row>
            </Column>
          ) : null}
        </div>
      </AppDialog>
    </>
  );
}
