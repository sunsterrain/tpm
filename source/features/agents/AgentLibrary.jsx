import { HistoryVersionDialog } from "./HistoryVersionDialog.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { SearchInput } from "../../shared/ui/SearchInput.jsx";
import { StaticCategoryNavigation } from "./StaticCategoryNavigation.jsx";
import {
  useDeletedCharacterIDs,
  useCharacterSettings,
  useCharacterListSortBy,
  usePinnedCharacterOrder,
  useCharacterListLayout,
  useMemorySettings,
} from "./agentPreferences.js";
import { useSyncSettingsEnabledMap } from "../backup/syncPreferences.js";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { AgentsStoreDialogView } from "./AgentsPageElements.jsx";

import { useAvailablePlugins } from "./SkillArchiveUtilities.js";
import { uploadAttachment } from "../attachments/attachmentUploads.js";
import { md5Hash } from "../../shared/utils/encryption.js";
import { defaultExportSelections } from "../backup/dataTypes.js";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { resolveApiOrigin } from "../../services/api/appUrls.js";
import { DEFAULT_MEMORY_SETTINGS } from "./MemoryCommandRuntime.js";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import {
  getBuiltInAgents,
  filterAgentsBySearch,
  UNCATEGORIZED_CATEGORY,
  AGENT_CATEGORY_ORDER,
} from "./BuiltInAgentRegistry.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { v4 as uuidv4 } from "uuid";
import { getAppStorage } from "../../services/storage/Storage.js";
import { useUserCharacters } from "./useUserCharacters.js";
import { useDebouncedValue } from "../../shared/hooks/InteractionHooks.js";
import { useInstalledModels } from "../models/useInstalledModels.js";
import { useSession } from "../../services/sync/Session.js";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { MenuItem } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AgentEditor } from "./AgentEditor.jsx";
import { MobileCategoryNavigation } from "./MobileCategoryNavigation.jsx";

import { Text } from "../../shared/ui/Text.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";

import { Dropdown } from "../../shared/ui/Dropdown.jsx";
import { WideSolidButton } from "./ui/WideSolidButton.jsx";
import {
  AgentsCreateMenu,
  AgentsImportJsonMenuItem,
  CharacterListHeader,
  CreateChatacterMenu,
  LibraryActionLabel,
  LibraryActionsRow,
  LibraryToolbarRow,
  StickyAgentHeaderMobileSection,
} from "./AgentLibraryElements.jsx";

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
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedValue = useDebouncedValue(searchQuery, 300);
  const [userCharacters, setUserCharacters] = useUserCharacters(null);
  const loadCharacterVersions = useCallback(
    async (characterID) => (await getAppStorage().get("CHARACTER_VERSIONS_" + characterID)) || [],
    [],
  );
  const { getCharacterVersions, recordNewCharacterVersion, deleteAllCharacterVersions } = {
    getCharacterVersions: loadCharacterVersions,
    recordNewCharacterVersion: useCallback(async ({ characterID, versionData, revertedFromID }) => {
      const versions = await getAppStorage().get("CHARACTER_VERSIONS_" + characterID);
      const nextVersions = [
        {
          id: uuidv4(),
          createdAt: Date.now(),
          data: versionData,
          revertedFromID,
        },
        ...(versions || []),
      ];
      await getAppStorage().set("CHARACTER_VERSIONS_" + characterID, nextVersions);
    }, []),
    deleteAllCharacterVersions: useCallback(async (characterID) => {
      await getAppStorage().del("CHARACTER_VERSIONS_" + characterID);
    }, []),
  };
  const [deletedCharacterIDs, setDeletedCharacterIDs] = useDeletedCharacterIDs([]);
  const [selectedCategory, setSelectedCategory] = useState("Your agents");
  const [characterSettings, setCharacterSettings] = useCharacterSettings({});
  const chatRuntimeContext = useChatRuntimeContext();
  const { chatFeatures } = chatRuntimeContext.serverHostConfig;
  const [characterListSortBy, setCharacterListSortBy] = useCharacterListSortBy("title");
  const [showAgents, setShowAgents] = useState(false);
  const [pinnedCharacterOrder, setPinnedCharacterOrder] = usePinnedCharacterOrder(null);
  const [isAgentsStoreDialogOpen, setIsAgentsStoreDialogOpen] = useState(false);
  const builtInAgents = useMemo(() => getBuiltInAgents(), []);
  const [isImportingFile, setIsImportingFile] = useState(false);
  const [characterListLayout, setCharacterListLayout] = useCharacterListLayout("grid");
  const [knowledgeBaseTags, setKnowledgeBaseTags] = useState({
    loading: true,
  });
  const [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({});
  const { cloudTokenPayload, user } = useHostedUser();
  const [matchingCharacterVersion, setMatchingCharacterVersion] = useState(null);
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
    const timeoutID = setTimeout(() => {
      setShowAgents(true);
    }, 50);
    updateKnowledgeBaseTags();
    return () => clearTimeout(timeoutID);
  }, []);
  const updateKnowledgeBaseTags = async () => {
    try {
      const response = await fetch(resolveApiOrigin() + "/api/cloud/knowledge/tags", {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
        },
      });
      if (response.status >= 400) {
        const json = await response.json();
        console.error(json);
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
  const canUsePremiumAgents = chatRuntimeContext.userCanUse("premiumCharacters");
  const { allPlugins } = useAvailablePlugins();
  const scrollToCategory = (selectedCategory) => {
    const elementById = document.getElementById(selectedCategory);
    if (elementById) {
      elementById.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setSelectedCategory(selectedCategory);
    }
  };
  const mustSignIn = useMemo(
    () => !!(!user && isChatFeatureEnabled("systemCharactersForOnlyMembers", chatFeatures)),
    [user, chatFeatures],
  );
  const allAgents = useMemo(
    () => [...(userCharacters || []), ...(systemCharacters || [])],
    [userCharacters, systemCharacters],
  );
  const canCreateCharacters =
    allowEditCreate && isChatFeatureEnabled("addNewCharacters", chatFeatures);
  const canUseDefaultCharacters =
    isChatFeatureEnabled("defaultCharacters", chatFeatures) && !mustSignIn;
  const allowSettingModelParameters = isChatFeatureEnabled("modelParametersSettings", chatFeatures);
  const matchingAgents = useMemo(
    () => filterAgentsBySearch(allAgents, debouncedValue),
    [debouncedValue, allAgents],
  );
  const saveCharacter = (character) => {
    const versionData = {
      ...userCharacters.find((userCharacter) => userCharacter.id === character.id),
      ...character,
      syncedAt: null,
    };
    setUserCharacters(
      userCharacters.map((userCharacter) =>
        userCharacter.id === character.id ? versionData : userCharacter,
      ),
    );
    scheduleSync();
    recordNewCharacterVersion({
      characterID: versionData.id,
      versionData,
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
      matchingAgents
        .reduce(
          (accumulator, item) => {
            (item.categories?.length ? item.categories : [UNCATEGORIZED_CATEGORY]).forEach(
              (category) => {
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
              },
            );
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
                (agent) => agent.id === candidate.id || agent.sourceID === candidate.id,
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
    [matchingAgents],
  );
  const renderAgentAction = ({
    disabled,
    onClick,
    disabledContent,
    tooltipContent,
    icon: Icon,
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
      <Icon className="h-[18px] w-[18px] shrink-0 text-gray-400 group-hover:text-black dark:group-hover:text-white transition-all group-disabled:text-gray-200 dark:group-disabled:text-gray-600 group-disabled:select-none" />
      <LibraryActionLabel>{text}</LibraryActionLabel>
    </button>
  );
  const renderLibraryHeader = ({ className }) => (
    <div className={className}>
      <Heading scale="xl3" weight="bold">
        <Trans id="8Uv5e6" /* Agents */ />
      </Heading>
      <Paragraph tone="captionGray" scale="sm">
        <Trans id="AP0pC3" /* Agents are pre-built AI assistants for specific tasks. */ />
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
      value={searchQuery}
      onChange={(event) => setSearchQuery(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === "Escape" && searchQuery !== "") {
          event.preventDefault();
          setSearchQuery("");
        }
      }}
    />
  );
  const importTrainingFiles = async (trainingFiles = []) => {
    const uploadedFiles = [];
    for (const trainingFile of trainingFiles) {
      const uploadedAttachment = await uploadAttachment(trainingFile);
      if (!uploadedAttachment)
        throw {
          userMessage: CoreI18n._({
            id: "TdwkIA" /* Some of the training files are not available: {0} */,
            values: {
              0: trainingFile.metadata?.name,
            },
          }),
        };
      uploadedFiles.push(uploadedAttachment);
    }
    return uploadedFiles;
  };
  const handleAdd = (character) => {
    const versionData = {
      ...character,
      id: "a-" + uuidv4(),
      type: "user",
      color: "#fff",
      createdAt: new Date(),
      lastUsedAt: new Date(),
      syncedAt: null,
    };
    setUserCharacters([versionData, ...(userCharacters || [])]);
    scheduleSync();
    recordNewCharacterVersion({
      characterID: versionData.id,
      versionData,
    });
  };
  const importAgentFile = () => {
    if (isImportingFile) return;
    const inputElement = document.createElement("input");
    inputElement.type = "file";
    inputElement.accept = "application/json";
    inputElement.onchange = (event) => {
      const file = event.target.files[0];
      const fileReader = new FileReader();
      fileReader.onload = async (event) => {
        setIsImportingFile(true);
        const toastID = toast.loading(
          CoreI18n._({
            id: "hdsaJo" /* Importing... */,
          }),
        );
        const fileContent = event.target.result;
        try {
          const parsed = JSON.parse(fileContent);
          const computedChecksum = md5Hash(JSON.stringify(parsed.data));
          if (parsed.checksum !== computedChecksum) {
            toast.error(
              CoreI18n._({
                id: "tea9y8" /* Failed to import because the file is corrupted */,
              }),
            );
            return;
          }
          const data = parsed.data;
          const importedTrainingFiles = await importTrainingFiles(data.trainingFiles || []);
          data.trainingFiles = importedTrainingFiles;
          handleAdd(data);
          toast.success(
            CoreI18n._({
              id: "PZkaBL" /* Imported successfully! */,
            }),
          );
        } catch (error) {
          console.error("Failed to import AI agent from JSON", error);
          toast.error(error?.userMessage || i18n._(somethingWentWrongMessage));
        } finally {
          setIsImportingFile(false);
          toast.dismiss(toastID);
        }
      };
      fileReader.readAsText(file);
    };
    inputElement.click();
  };
  const renderMenu = () => (
    <Dropdown position="relative" layout="block" joined>
      <CreateChatacterMenu data-element-id="create-chatacter" disabled={isImportingFile}>
        <ScreenReaderText>
          <Trans id="aR3Jrq" /* Open options */ />
        </ScreenReaderText>
        <ChevronDownIcon className="w-6 h-6" aria-hidden="true" />
      </CreateChatacterMenu>
      <AgentsCreateMenu data-element-id="agents-create-menu" modal={false}>
        <Stack padding="1">
          <MenuItem>
            <AgentsImportJsonMenuItem
              data-element-id="agents-import-json-menu-item"
              onClick={importAgentFile}
              disabled={isImportingFile}
            >
              {isImportingFile ? (
                CoreI18n._({
                  id: "hdsaJo" /* Importing... */,
                })
              ) : (
                <Trans id="Owtkdq" /* Import from JSON */ />
              )}
            </AgentsImportJsonMenuItem>
          </MenuItem>
        </Stack>
      </AgentsCreateMenu>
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
                (syncSettingsEnabledMap.characters ?? defaultExportSelections.characters) &&
                (syncSettingsEnabledMap.attachments ?? defaultExportSelections.attachments)
              )
            }
            showPreview={false}
            character={editingCharacter}
            showMemorySection={isChatFeatureEnabled("useMemory", chatFeatures)}
            showMemoryDisabledWarning={!memorySettings?.enableAgent}
            showTemporaryChatSection={isChatFeatureEnabled("allowTemporaryChats", chatFeatures)}
            onCancel={() => {
              setShowAddCharacter(false);
              setEditingCharacter(null);
            }}
            onAdd={handleAdd}
            onUpdate={saveCharacter}
            availableModels={installedModels}
            allowSelectModelAutoFill={isChatFeatureEnabled("modelSettings", chatFeatures)}
            showModelSection={isChatFeatureEnabled("modelSettings", chatFeatures)}
            allPlugins={allPlugins}
            instanceBaseURL={window.location.origin}
            allowSettingModelParameters={allowSettingModelParameters}
            knowledgeBaseTags={knowledgeBaseTags}
            showKnowledgeBaseSection={
              !chatRuntimeContext.serverHostConfig.managed ||
              chatRuntimeContext.serverHostConfig.allowUserAPIKey
            }
            showDynamicContextSection={isChatFeatureEnabled("allowDynamicContext", chatFeatures)}
            historyVersions={historyVersions}
            onSelectHistoryVersion={async (event) => {
              setMatchingCharacterVersion(
                characterVersions.find((characterVersion) => characterVersion.id === event.id),
              );
            }}
            showUpdateHistory={true}
          />
        </Stack>
      ) : (
        <div>
          <CharacterListHeader data-element-id="character-list-header">
            {renderLibraryHeader({
              className: "space-y-1",
            })}
            <Row gap="2" align="none">
              {renderSearchInput({
                className: "relative w-full",
              })}
              {canCreateCharacters ? (
                <Row antialiased rounded="xl" justify="start">
                  <WideSolidButton
                    data-element-id="create-chatacter"
                    onClick={() => setShowAddCharacter(true)}
                  >
                    <Trans id="1DAtaq" /* Create AI agent */ />
                  </WideSolidButton>
                  {renderMenu()}
                </Row>
              ) : null}
              {canUseDefaultCharacters ? (
                <ThemedButton
                  data-element-id="agents-browse-button"
                  onClick={() => setIsAgentsStoreDialogOpen(true)}
                  type="button"
                  theme="slate"
                >
                  <Text nowrap>
                    <Trans id="kxIENU" /* Browse agents */ />
                  </Text>
                </ThemedButton>
              ) : null}
            </Row>
          </CharacterListHeader>
          {renderLibraryHeader({
            className: "block lg:hidden px-6 pt-4 space-y-1",
          })}
          <StickyAgentHeaderMobileSection data-element-id="sticky-agent-header-mobile">
            <SplitRow gap="2" wrapItems align="none">
              {renderSearchInput({
                className: "relative grow w-full",
              })}
              {canCreateCharacters || canUseDefaultCharacters ? (
                <LibraryActionsRow>
                  {canCreateCharacters ? (
                    <LibraryToolbarRow>
                      <WideSolidButton
                        data-element-id="create-chatacter"
                        onClick={() => setShowAddCharacter(true)}
                        fullWidth
                        className="flex-grow self-stretch"
                      >
                        <span>
                          <Trans id="1DAtaq" /* Create AI agent */ />
                        </span>
                      </WideSolidButton>
                      {renderMenu()}
                    </LibraryToolbarRow>
                  ) : null}
                  {canUseDefaultCharacters ? (
                    <ThemedButton
                      data-element-id="agents-browse-button"
                      onClick={() => setIsAgentsStoreDialogOpen(true)}
                      type="button"
                      theme="slate"
                    >
                      <Text nowrap>
                        <Trans id="kxIENU" /* Browse agents */ />
                      </Text>
                    </ThemedButton>
                  ) : null}
                </LibraryActionsRow>
              ) : null}
            </SplitRow>
            {mustSignIn || !showAgents ? null : (
              <MobileCategoryNavigation
                items={filteredAgents}
                onClick={scrollToCategory}
                selectedCategory={selectedCategory}
              />
            )}
          </StickyAgentHeaderMobileSection>
          <StaticCategoryNavigation
            mustSignIn={mustSignIn}
            showAgents={showAgents}
            filteredAgents={filteredAgents}
            handleSelectAgent={scrollToCategory}
            selectedCategory={selectedCategory}
            setCharacterListLayout={setCharacterListLayout}
            characterListLayout={characterListLayout}
            characterListSortBy={characterListSortBy}
            setCharacterListSortBy={setCharacterListSortBy}
            setEditingCharacter={setEditingCharacter}
            canUsePremiumAgents={canUsePremiumAgents}
            renderAgentAction={renderAgentAction}
            setUserCharacters={setUserCharacters}
            userCharacters={userCharacters}
            scheduleSync={scheduleSync}
            onShare={onShare}
            setDeletedCharacterIDs={setDeletedCharacterIDs}
            deleteAllCharacterVersions={deleteAllCharacterVersions}
            characterSettings={characterSettings}
            setCharacterSettings={setCharacterSettings}
            handleUpdate={saveCharacter}
            pinnedCharacterOrder={pinnedCharacterOrder}
            setPinnedCharacterOrder={setPinnedCharacterOrder}
            onCharacterSelected={onCharacterSelected}
            allowEditCreate={allowEditCreate}
            debouncedValue={debouncedValue}
            canAddNew={canCreateCharacters}
            setShowAddCharacter={setShowAddCharacter}
          />
        </div>
      )}
      {canUseDefaultCharacters ? (
        <AgentsStoreDialogView
          open={isAgentsStoreDialogOpen}
          setOpen={setIsAgentsStoreDialogOpen}
          onSelected={(event) => {
            const importedAgents = event
              .map((id) => {
                const matchingBuiltInAgent = builtInAgents.find(
                  (builtInAgent) => builtInAgent.id === id,
                );
                if (!(allAgents || []).find((agent) => agent.id === id || agent.sourceID === id))
                  return matchingBuiltInAgent;
              })
              .filter(Boolean)
              .map((item) => ({
                ...item,
                id: "a-" + uuidv4(),
                sourceID: item.id,
              }));
            setUserCharacters([...(userCharacters || []), ...importedAgents]);
            scheduleSync();
            importedAgents.forEach((versionData) => {
              recordNewCharacterVersion({
                characterID: versionData.id,
                versionData,
              });
            });
            toast.success(
              CoreI18n._({
                id: "lXxAVN" /* Added to your agents */,
              }),
            );
          }}
          installedIDs={
            allAgents?.flatMap((agent) => [agent.id, agent.sourceID]).filter(Boolean) || []
          }
        />
      ) : null}
      <HistoryVersionDialog
        matchingCharacterVersion={matchingCharacterVersion}
        setMatchingCharacterVersion={setMatchingCharacterVersion}
        allModels={allModels}
        historyVersions={historyVersions}
        editingCharacter={editingCharacter}
        userCharacters={userCharacters}
        setUserCharacters={setUserCharacters}
        scheduleSync={scheduleSync}
        recordNewCharacterVersion={recordNewCharacterVersion}
        setShowAddCharacter={setShowAddCharacter}
        setEditingCharacter={setEditingCharacter}
      />
    </>
  );
}
