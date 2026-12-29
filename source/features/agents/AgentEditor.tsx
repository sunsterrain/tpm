import { AgentHeader } from "./editor/AgentHeader.tsx";
import { AgentIdentity } from "./editor/AgentIdentity.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";
import { createAgentEditorRenderers } from "./editor/createAgentEditorRenderers.tsx";
import { useAgentEditorState } from "./editor/useAgentEditorState.ts";
import { Box } from "../../shared/ui/Box.tsx";
import {
  ChatExperienceGrid,
  EditorBadgeLabel,
  EditorSectionDivider,
} from "./AgentEditorElements.tsx";
import { AgentPreviewHeading } from "./editor/AgentPreviewHeading.tsx";
import { AgentSettingsColumn } from "./editor/AgentSettingsColumn.tsx";

export function AgentEditor(editorOptions: any) {
  const {
    editorClassName = "",
    editorHeaderClassName = "",
    character,
    userCategories = [],
    onCancel,
    onAdd,
    onUpdate,
    isUpdating,
    showPreview = true,
    showUserTags = false,
    orgUserGroups = [],
    showOrgUserVisibilityLabel = false,
    availableModels,
    allPlugins,
    isOrgAdmin,
    showModelSection = true,
    showUpdateHistory,
    historyVersions,
    onSelectHistoryVersion,
    uploadAvatarAsPublic,
    allowSelectModelAutoFill = true,
  } = editorOptions;

  const editor = useAgentEditorState({
    allPlugins,
    allowSelectModelAutoFill,
    availableModels,
    character,
    isUpdating,
    onAdd,
    onCancel,
    onUpdate,
    showModelSection,
    showUserTags,
    userCategories,
  });
  const {
    _,
    handleSaveAgent,
    handleUpdate,
    closeIfConfirmed,
    renderFieldset,
    overrideSystemInstruction,
    isGeneratingFields,
    isAvatarUploading,
    isAvatarShuffling,
    isLoadingLimits,
    handleKeyDown,
    inputRef,
    isExistingCharacter,
    tagSuggestions,
    setOverrideSystemInstruction,
    setIsAvatarUploading,
    setIsAvatarShuffling,
    setAgentTitle,
    setAssignedPlugins,
    setPinned,
    setAvatarURL,
    setCharacterDescription,
    setInstruction,
    setTags,
    agentTitle,
    assignedPlugins,
    pinned,
    avatarURL,
    characterDescription,
    instruction,
    tags,
    textareaRef,
  } = editor;
  const renderDivider = () => <EditorSectionDivider />;
  const renderBadgeLabel = (label: string | number | null) => (
    <EditorBadgeLabel>{label}</EditorBadgeLabel>
  );
  const { renderPluginChoice, agentEditorRenderers }: any = createAgentEditorRenderers({
    setAssignedPlugins,
    assignedPlugins,
  });
  return (
    <Stack fullHeight>
      {showPreview ? <AgentPreviewHeading editor={editor} /> : null}
      <Box
        fullHeight
        fill="white"
        className={joinClassNames("dark:bg-transparent", editorClassName || "overflow-y-auto")}
      >
        <AgentHeader
          editorHeaderClassName={editorHeaderClassName}
          avatarURL={avatarURL}
          agentTitle={agentTitle}
          _={_}
          setPinned={setPinned}
          pinned={pinned}
          isExistingCharacter={isExistingCharacter}
          showUpdateHistory={showUpdateHistory}
          historyVersions={historyVersions}
          onSelectHistoryVersion={onSelectHistoryVersion}
          handleUpdate={handleUpdate}
          isGeneratingFields={isGeneratingFields}
          isUpdating={isUpdating}
          isAvatarUploading={isAvatarUploading}
          isLoadingLimits={isLoadingLimits}
          handleSaveAgent={handleSaveAgent}
          closeIfConfirmed={closeIfConfirmed}
        />
        <ContainerBox>
          <ChatExperienceGrid
            columns={{
              "@700": 2,
            }}
          >
            <AgentIdentity
              agentEditorRenderers={agentEditorRenderers}
              inputRef={inputRef}
              _={_}
              handleKeyDown={handleKeyDown}
              agentTitle={agentTitle}
              setAgentTitle={setAgentTitle}
              isGeneratingFields={isGeneratingFields}
              isUpdating={isUpdating}
              renderFieldset={renderFieldset}
              characterDescription={characterDescription}
              setCharacterDescription={setCharacterDescription}
              tags={tags}
              setTags={setTags}
              suggestions={tagSuggestions}
              avatarURL={avatarURL}
              isAvatarUploading={isAvatarUploading}
              isAvatarShuffling={isAvatarShuffling}
              setIsAvatarShuffling={setIsAvatarShuffling}
              setAvatarURL={setAvatarURL}
              setIsAvatarUploading={setIsAvatarUploading}
              uploadAvatarAsPublic={uploadAvatarAsPublic}
              textareaRef={textareaRef}
              instruction={instruction}
              renderBadgeLabel={renderBadgeLabel}
              showOrgUserVisibilityLabel={showOrgUserVisibilityLabel}
              setInstruction={setInstruction}
              isOrgAdmin={isOrgAdmin}
              overrideSystemInstruction={overrideSystemInstruction}
              setOverrideSystemInstruction={setOverrideSystemInstruction}
            />
            <AgentSettingsColumn
              renderBadgeLabel={renderBadgeLabel}
              agentEditorRenderers={agentEditorRenderers}
              renderDivider={renderDivider}
              renderPluginChoice={renderPluginChoice}
              orgUserGroups={orgUserGroups}
              editor={editor}
              editorOptions={editorOptions}
            />
          </ChatExperienceGrid>
        </ContainerBox>
      </Box>
    </Stack>
  );
}
