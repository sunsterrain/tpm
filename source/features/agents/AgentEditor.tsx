import type { ComponentProps } from "react";

import { AgentHeader } from "./editor/AgentHeader.tsx";
import { AgentIdentity } from "./editor/AgentIdentity.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import { createAgentEditorRenderers } from "./editor/createAgentEditorRenderers.tsx";
import { useAgentEditorState } from "./editor/useAgentEditorState.ts";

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
    translate,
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
  const renderDivider = () => <span className="mb-2.5 w-full bg-gray-100 dark:bg-zinc-700 h-px" />;
  const renderBadgeLabel = (label: string | number | null) => (
    <EditorBadgeLabel>{label}</EditorBadgeLabel>
  );
  const { renderPluginChoice, agentEditorRenderers }: any = createAgentEditorRenderers({
    setAssignedPlugins,
    assignedPlugins,
  });
  return (
    <div className="h-full">
      {showPreview ? <AgentPreviewHeading editor={editor} /> : null}
      <div
        className={`h-full bg-white ${joinClassNames("dark:bg-transparent", editorClassName || "overflow-y-auto")}`}
      >
        <AgentHeader
          editorHeaderClassName={editorHeaderClassName}
          avatarURL={avatarURL}
          agentTitle={agentTitle}
          translate={translate}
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
        <div className="@container">
          <div className="grid @[700px]:grid-cols-2 @[700px]:divide-y-0 @[700px]:divide-x flex-1 dark:divide-zinc-700 divide-y divide-x-0 h-auto sm:h-full pt-16 sm:pt-0">
            <AgentIdentity
              agentEditorRenderers={agentEditorRenderers}
              inputRef={inputRef}
              translate={translate}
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
          </div>
        </div>
      </div>
    </div>
  );
}

function EditorBadgeLabel(props: ComponentProps<"span">) {
  return (
    <span
      className="text-gray-600 dark:text-gray-300 inline-flex items-center text-xs font-medium rounded-md px-2 py-0.5 ms-1 sm:ms-2 bg-gray-500/10 dark:bg-gray-700"
      {...props}
    />
  );
}
