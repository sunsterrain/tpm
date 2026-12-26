import { HistoryVersionDialog } from "./HistoryVersionDialog.jsx";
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

import { useAvailablePlugins } from "./SkillArchiveUtilities.js";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { DEFAULT_MEMORY_SETTINGS } from "./MemoryCommandRuntime.js";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { getBuiltInAgents } from "./BuiltInAgentRegistry.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useUserCharacters } from "./useUserCharacters.js";
import { useInstalledModels } from "../models/useInstalledModels.js";
import { useSession } from "../../services/sync/Session.js";
import { useLingui } from "@lingui/react";
import { useEffect, useMemo, useState } from "react";

import { Stack } from "../../shared/ui/Stack.jsx";

import { useAgentFilter } from "./useAgentFilter.js";
import { useCharacterVersions } from "./useCharacterVersions.js";
import { useKnowledgeBaseTags } from "./useKnowledgeBaseTags.js";
import { useAgentImport } from "./useAgentImport.js";
import { LibraryAgentEditor } from "./library/LibraryAgentEditor.jsx";
import { AgentLibraryHeader } from "./library/AgentLibraryHeader.jsx";
import { AgentStoreImportDialog } from "./library/AgentStoreImportDialog.jsx";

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
    const categorySection = document.getElementById(selectedCategory);
    if (categorySection) {
      categorySection.scrollIntoView({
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
          <LibraryAgentEditor
            userCategories={userCategories}
            cloudTokenPayload={cloudTokenPayload}
            syncStats={syncStats}
            syncSettingsEnabledMap={syncSettingsEnabledMap}
            editingCharacter={editingCharacter}
            chatFeatures={chatFeatures}
            memorySettings={memorySettings}
            setShowAddCharacter={setShowAddCharacter}
            setEditingCharacter={setEditingCharacter}
            handleAdd={handleAdd}
            saveCharacter={saveCharacter}
            installedModels={installedModels}
            allPlugins={allPlugins}
            allowSettingModelParameters={allowSettingModelParameters}
            knowledgeBaseTags={knowledgeBaseTags}
            chatRuntimeContext={chatRuntimeContext}
            historyVersions={historyVersions}
            setMatchingCharacterVersion={setMatchingCharacterVersion}
            characterVersions={characterVersions}
          />
        </Stack>
      ) : (
        <div>
          <AgentLibraryHeader
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            canCreateCharacters={canCreateCharacters}
            setShowAddCharacter={setShowAddCharacter}
            importAgentFile={importAgentFile}
            isImportingFile={isImportingFile}
            canUseDefaultCharacters={canUseDefaultCharacters}
            setIsAgentsStoreDialogOpen={setIsAgentsStoreDialogOpen}
            mustSignIn={mustSignIn}
            showAgents={showAgents}
            filteredAgents={filteredAgents}
            scrollToCategory={scrollToCategory}
            selectedCategory={selectedCategory}
          />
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
            setUserCharacters={setUserCharacters}
            userCharacters={userCharacters}
            scheduleSync={scheduleSync}
            onShare={onShare}
            setDeletedCharacterIDs={setDeletedCharacterIDs}
            deleteAllCharacterVersions={deleteAllCharacterVersions}
            characterSettings={characterSettings}
            setCharacterSettings={setCharacterSettings}
            saveCharacter={saveCharacter}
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
        <AgentStoreImportDialog
          isAgentsStoreDialogOpen={isAgentsStoreDialogOpen}
          setIsAgentsStoreDialogOpen={setIsAgentsStoreDialogOpen}
          builtInAgents={builtInAgents}
          allAgents={allAgents}
          setUserCharacters={setUserCharacters}
          userCharacters={userCharacters}
          scheduleSync={scheduleSync}
          recordNewCharacterVersion={recordNewCharacterVersion}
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
