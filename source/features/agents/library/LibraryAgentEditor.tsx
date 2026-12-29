import type { ChatRuntime } from "../../chat/ChatRuntimeContext.tsx";
import type { AgentVersion } from "../../../shared/types";
import type { Plugin, Model } from "../../../shared/types";
import { AgentEditor } from "../AgentEditor.tsx";
import { defaultExportSelections } from "../../backup/dataTypes.ts";
import { isChatFeatureEnabled } from "../../chat/chatFeatures.ts";
import type { Agent, MemorySettings, SyncStats } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface LibraryAgentEditorProps {
  userCategories: any[];
  cloudTokenPayload: Record<string, any> | null;
  syncStats: SyncStats | null;
  syncSettingsEnabledMap: Record<string, boolean>;
  editingCharacter: boolean;
  chatFeatures: Record<string, any> | null | undefined;
  memorySettings: MemorySettings;
  setShowAddCharacter: Dispatch<SetStateAction<boolean>>;
  setEditingCharacter: (character: null) => void;
  handleAdd: (character: Agent) => void;
  saveCharacter: (character: Agent) => void;
  installedModels: Model[];
  allPlugins: Plugin[];
  allowSettingModelParameters: boolean;
  knowledgeBaseTags: any;
  chatRuntimeContext: ChatRuntime;
  historyVersions: { id: string; createdAt: any; revertedFromID: string }[];
  setMatchingCharacterVersion: Dispatch<any>;
  characterVersions: AgentVersion[];
}

/** The agent editor with the options that apply inside the agent library. */
export function LibraryAgentEditor({
  userCategories,
  cloudTokenPayload,
  syncStats,
  syncSettingsEnabledMap,
  editingCharacter,
  chatFeatures,
  memorySettings,
  setShowAddCharacter,
  setEditingCharacter,
  handleAdd,
  saveCharacter,
  installedModels,
  allPlugins,
  allowSettingModelParameters,
  knowledgeBaseTags,
  chatRuntimeContext,
  historyVersions,
  setMatchingCharacterVersion,
  characterVersions,
}: LibraryAgentEditorProps) {
  return (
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
      onSelectHistoryVersion={async (event: any) => {
        setMatchingCharacterVersion(
          characterVersions.find((characterVersion) => characterVersion.id === event.id),
        );
      }}
      showUpdateHistory={true}
    />
  );
}
