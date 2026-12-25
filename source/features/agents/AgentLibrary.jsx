import { renderAgentAction } from "./renderAgentAction.jsx";
import {
  AgentLibraryHeading,
  AgentSearchInput,
  CreateAgentOptionsMenu,
} from "./AgentLibraryHeaderParts.jsx";
import { HistoryVersionDialog } from "./HistoryVersionDialog.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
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
import { AgentsStoreDialogView } from "./AgentsPageElements.jsx";

import { useAvailablePlugins } from "./SkillArchiveUtilities.js";
import { defaultExportSelections } from "../backup/dataTypes.js";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { DEFAULT_MEMORY_SETTINGS } from "./MemoryCommandRuntime.js";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { getBuiltInAgents } from "./BuiltInAgentRegistry.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { v4 as uuidv4 } from "uuid";
import { useUserCharacters } from "./useUserCharacters.js";
import { useInstalledModels } from "../models/useInstalledModels.js";
import { useSession } from "../../services/sync/Session.js";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { useEffect, useMemo, useState } from "react";
import { AgentEditor } from "./AgentEditor.jsx";
import { MobileCategoryNavigation } from "./MobileCategoryNavigation.jsx";

import { Text } from "../../shared/ui/Text.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";

import { WideSolidButton } from "./ui/WideSolidButton.jsx";
import {
  CharacterListHeader,
  LibraryActionsRow,
  LibraryToolbarRow,
  StickyAgentHeaderMobileSection,
} from "./AgentLibraryElements.jsx";
import { useAgentFilter } from "./useAgentFilter.js";
import { useCharacterVersions } from "./useCharacterVersions.js";
import { useKnowledgeBaseTags } from "./useKnowledgeBaseTags.js";
import { useAgentImport } from "./useAgentImport.js";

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
  const [searchQuery, setSearchQuery] = useState("");
  const [userCharacters, setUserCharacters] = useUserCharacters(null);
  const { cloudTokenPayload, user } = useHostedUser();
  const chatRuntimeContext = useChatRuntimeContext();
  const { chatFeatures } = chatRuntimeContext.serverHostConfig;
  const mustSignIn = useMemo(
    () => !!(!user && isChatFeatureEnabled("systemCharactersForOnlyMembers", chatFeatures)),
    [user, chatFeatures],
  );
  const { debouncedValue, allAgents, userCategories, filteredAgents } = useAgentFilter({
    searchQuery,
    userCharacters,
    systemCharacters,
  });
  const {
    recordNewCharacterVersion,
    deleteAllCharacterVersions,
    characterVersions,
    historyVersions,
  } = useCharacterVersions(editingCharacter);
  const knowledgeBaseTags = useKnowledgeBaseTags();
  const { isImportingFile, saveCharacter, handleAdd, importAgentFile } = useAgentImport({
    userCharacters,
    setUserCharacters,
    scheduleSync,
    recordNewCharacterVersion,
    i18n,
  });
  useEffect(() => {
    const timeoutID = setTimeout(() => {
      setShowAgents(true);
    }, 50);
    return () => clearTimeout(timeoutID);
  }, []);
  const { installedModels, allModels } = useInstalledModels();
  const [deletedCharacterIDs, setDeletedCharacterIDs] = useDeletedCharacterIDs([]);
  const [selectedCategory, setSelectedCategory] = useState("Your agents");
  const [characterSettings, setCharacterSettings] = useCharacterSettings({});
  const [characterListSortBy, setCharacterListSortBy] = useCharacterListSortBy("title");
  const [showAgents, setShowAgents] = useState(false);
  const [pinnedCharacterOrder, setPinnedCharacterOrder] = usePinnedCharacterOrder(null);
  const [isAgentsStoreDialogOpen, setIsAgentsStoreDialogOpen] = useState(false);
  const builtInAgents = useMemo(() => getBuiltInAgents(), []);
  const [characterListLayout, setCharacterListLayout] = useCharacterListLayout("grid");
  const [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({});
  const [matchingCharacterVersion, setMatchingCharacterVersion] = useState(null);
  const [memorySettings] = useMemorySettings({
    ...DEFAULT_MEMORY_SETTINGS,
  });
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
  const canCreateCharacters =
    allowEditCreate && isChatFeatureEnabled("addNewCharacters", chatFeatures);
  const canUseDefaultCharacters =
    isChatFeatureEnabled("defaultCharacters", chatFeatures) && !mustSignIn;
  const allowSettingModelParameters = isChatFeatureEnabled("modelParametersSettings", chatFeatures);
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
            <AgentLibraryHeading className="space-y-1" />
            <Row gap="2" align="none">
              <AgentSearchInput
                className="relative w-full"
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              />
              {canCreateCharacters ? (
                <Row antialiased rounded="xl" justify="start">
                  <WideSolidButton
                    data-element-id="create-chatacter"
                    onClick={() => setShowAddCharacter(true)}
                  >
                    <Trans id="1DAtaq" /* Create AI agent */ />
                  </WideSolidButton>
                  <CreateAgentOptionsMenu
                    importAgentFile={importAgentFile}
                    isImportingFile={isImportingFile}
                  />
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
          <AgentLibraryHeading className="block lg:hidden px-6 pt-4 space-y-1" />
          <StickyAgentHeaderMobileSection data-element-id="sticky-agent-header-mobile">
            <SplitRow gap="2" wrapItems align="none">
              <AgentSearchInput
                className="relative grow w-full"
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              />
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
                      <CreateAgentOptionsMenu
                        importAgentFile={importAgentFile}
                        isImportingFile={isImportingFile}
                      />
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
