import { AgentEditor } from "../AgentEditor.jsx";
import { defaultExportSelections } from "../../backup/dataTypes.ts";
import { isChatFeatureEnabled } from "../../chat/chatFeatures.ts";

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
}) {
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
      onSelectHistoryVersion={async (event) => {
        setMatchingCharacterVersion(
          characterVersions.find((characterVersion) => characterVersion.id === event.id),
        );
      }}
      showUpdateHistory={true}
    />
  );
}
