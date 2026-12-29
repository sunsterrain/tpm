import { HistoryVersionDialog } from "./HistoryVersionDialog.tsx";
import { StaticCategoryNavigation } from "./StaticCategoryNavigation.tsx";
import {
  useDeletedCharacterIDs,
  useCharacterSettings,
  useCharacterListSortBy,
  usePinnedCharacterOrder,
  useCharacterListLayout,
  useMemorySettings,
} from "./agentPreferences.ts";
import { useSyncSettingsEnabledMap } from "../backup/syncPreferences.ts";

import { useAvailablePlugins } from "./SkillArchiveUtilities.ts";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { DEFAULT_MEMORY_SETTINGS } from "./MemoryCommandRuntime.ts";
import { useHostedUser } from "../account/HostedUserProvider.tsx";
import { getBuiltInAgents } from "./BuiltInAgentRegistry.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useUserCharacters } from "./useUserCharacters.ts";
import { useInstalledModels } from "../models/useInstalledModels.ts";
import { useSession } from "../../services/sync/Session.ts";
import { useLingui } from "@lingui/react";
import { useEffect, useMemo, useState } from "react";

import { Stack } from "../../shared/ui/Stack.tsx";

import { useAgentFilter } from "./useAgentFilter.ts";
import { useCharacterVersions } from "./useCharacterVersions.ts";
import { useKnowledgeBaseTags } from "./useKnowledgeBaseTags.ts";
import { useAgentImport } from "./useAgentImport.ts";
import { LibraryAgentEditor } from "./library/LibraryAgentEditor.tsx";
import { AgentLibraryHeader } from "./library/AgentLibraryHeader.tsx";
import { AgentStoreImportDialog } from "./library/AgentStoreImportDialog.tsx";
import type { Agent } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface AgentLibraryProps {
  onCharacterSelected?: (agent: Agent) => void;
  systemCharacters: Agent[] | undefined;
  onShare: (character: Agent | null | undefined) => void;
  allowEditCreate?: boolean;
  showAddCharacter: boolean;
  setShowAddCharacter: Dispatch<SetStateAction<boolean>>;
  editingCharacter: boolean;
  setEditingCharacter: (character: Agent | null) => void;
}

export function AgentLibrary({
  onCharacterSelected,
  systemCharacters,
  onShare,
  allowEditCreate = true,
  showAddCharacter,
  setShowAddCharacter,
  editingCharacter,
  setEditingCharacter,
}: AgentLibraryProps) {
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
    userCharacters: userCharacters as any,
    systemCharacters: systemCharacters as any,
  });
  const {
    recordNewCharacterVersion,
    deleteAllCharacterVersions,
    characterVersions,
    historyVersions,
  }: any = useCharacterVersions(editingCharacter);
  const knowledgeBaseTags = useKnowledgeBaseTags();
  const { isImportingFile, saveCharacter, handleAdd, importAgentFile } = useAgentImport({
    userCharacters: userCharacters as any,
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
  const [matchingCharacterVersion, setMatchingCharacterVersion] = useState<
    ((value: null) => void) | null | undefined
  >(null);
  const [memorySettings] = useMemorySettings({
    ...DEFAULT_MEMORY_SETTINGS,
  });
  const canUsePremiumAgents = chatRuntimeContext.userCanUse("premiumCharacters");
  const { allPlugins } = useAvailablePlugins();
  const scrollToCategory = (selectedCategory: string) => {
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
            onCharacterSelected={onCharacterSelected!}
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
