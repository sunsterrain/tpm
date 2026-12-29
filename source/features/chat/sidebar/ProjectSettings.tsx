import type { FieldProps } from "../../../shared/ui/Field.tsx";
import { TextAreaField } from "../../../shared/ui/TextAreaField.tsx";
import { FolderOpenIcon } from "./FolderOpenIcon.tsx";
import { useMemorySettings } from "../../agents/agentPreferences.ts";
import { useSyncSettingsEnabledMap } from "../../backup/syncPreferences.ts";
import { DynamicContextEndpointEditor } from "../../agents/DynamicContextEndpointEditor.tsx";
import { ModelSelector } from "../../models/ModelSelector.tsx";
import { FeatureUpgradeNotice } from "../../account/FeatureUpgradeNotice.tsx";
import { useUserCharacters } from "../../agents/useUserCharacters.ts";
import { useInstalledModels } from "../../models/useInstalledModels.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { DEFAULT_MEMORY_SETTINGS } from "../../agents/MemoryCommandRuntime.ts";
import { useHostedUser } from "../../account/HostedUserProvider.tsx";
import { useSession } from "../../../services/sync/Session.ts";
import { useChatRuntimeContext } from "../ChatRuntimeContext.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useMemo } from "react";
import { AgentSelector } from "../../agents/AgentSelector.tsx";

import { ProjectFieldHeading } from "./ProjectFieldHeading.tsx";
import { useProjectSettingsForm } from "./useProjectSettingsForm.ts";
import { ProjectTitleField } from "./ProjectTitleField.tsx";
import { ProjectFilesField } from "./ProjectFilesField.tsx";
import { ProjectMemoryField } from "./ProjectMemoryField.tsx";
import { ProjectSettingsFooter } from "./ProjectSettingsFooter.tsx";
import type { Folder, Model } from "../../../shared/types";

interface ProjectSettingsProps {
  folder: Folder;
  onSaved: (...args: any[]) => void;
  showDynamicContextSection?: boolean;
  showMemorySection: boolean;
}

export function ProjectSettings({
  folder,
  onSaved,
  showDynamicContextSection = true,
  showMemorySection,
}: ProjectSettingsProps) {
  const chatRuntimeContext = useChatRuntimeContext();
  const { scheduleSync, syncStats } = useSession();
  const [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({});
  const { cloudTokenPayload } = useHostedUser();
  const [memorySettings] = useMemorySettings({
    ...DEFAULT_MEMORY_SETTINGS,
  });
  const enableProject = memorySettings?.enableProject ?? DEFAULT_MEMORY_SETTINGS.enableProject;
  const isModelSettingsEnabled = isChatFeatureEnabled(
    "modelSettings",
    chatRuntimeContext.serverHostConfig?.chatFeatures,
  );
  const { installedModels } = useInstalledModels();
  const [userCharacters] = useUserCharacters(null);
  const systemCharacters = useMemo(
    () => chatRuntimeContext?.serverHostConfig?.systemCharacters || [],
    [chatRuntimeContext?.serverHostConfig?.systemCharacters],
  );
  const allAgents = useMemo(
    () => (userCharacters ? [...userCharacters, ...systemCharacters] : systemCharacters),
    [userCharacters, systemCharacters],
  );
  const {
    draftSystemMessage,
    setDraftSystemMessage,
    model,
    setModel,
    files,
    setFiles,
    selectedAgentID,
    setSelectedAgentID,
    dynamicContextEndpoints,
    setDynamicContextEndpoints,
    memoryEnabled,
    setMemoryEnabled,
    folderTitle,
    setFolderTitle,
    isEditingTitle,
    setIsEditingTitle,
    forceUploadFile,
    saveProjectSettings,
    discardChanges,
    hasUnsavedChanges,
  } = useProjectSettingsForm({
    folder,
    syncStats,
    cloudTokenPayload,
    syncSettingsEnabledMap,
    onSaved,
    isModelSettingsEnabled,
    scheduleSync,
  });
  if (!folder) return null;
  const locked = !chatRuntimeContext.userCanUse("project");
  return (
    <div className="flex flex-col gap-y-4">
      <div className="flex items-center justify-start gap-2">
        <FolderOpenIcon
          className="text-slate-600 dark:text-slate-400 h-8 w-8 flex-shrink-0"
          aria-hidden="true"
        />
        <ProjectTitleField
          isEditingTitle={isEditingTitle}
          folderTitle={folderTitle}
          setFolderTitle={setFolderTitle}
          setIsEditingTitle={setIsEditingTitle}
          folder={folder}
          locked={locked}
        />
      </div>
      <div className="text-slate-600 dark:text-slate-400">
        <Trans id="Every chat within the project will have access to the system instructions and documents assigned below." />
      </div>
      {locked ? <FeatureUpgradeNotice /> : null}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <ProjectFieldHeading
            title={i18n._("Project context & instructions")}
            description={i18n._(
              'This will be appended to the system instruction for all chats in this project. Note that this does not override, but "appended" on top of the global system instruction and agent-specific instructions.',
            )}
          />
          <NewSystemInstructionTextArea
            data-element-id="new-system-instruction"
            placeholder={i18n._("E.g., Use ReactJS/TailwindCSS for all code output.")}
            value={draftSystemMessage}
            onChange={(event) => setDraftSystemMessage(event.target.value)}
            disabled={locked}
          />
        </div>
        <div className="flex flex-col gap-4">
          {isModelSettingsEnabled ? (
            <div className="flex flex-col gap-2">
              <ProjectFieldHeading
                title={i18n._("Starting model")}
                description={i18n._(
                  "The model to start new chats with. When you create a new chat within this project, it will start with this model. You can change to another model manually anytime.",
                )}
              />
              <ModelSelector
                size="small"
                disabled={locked}
                model={model}
                setModel={(model) => {
                  setModel(model);
                }}
                allModels={[
                  {
                    id: "",
                    title: i18n._("Use global default"),
                  } as Model,
                  ...installedModels,
                ]}
              />
            </div>
          ) : null}
          <div className="flex flex-col gap-2">
            <ProjectFieldHeading
              title={i18n._("Assigned AI agent")}
              description={
                isModelSettingsEnabled
                  ? i18n._(
                      "If selected, new chats within this project will start with the selected AI agent. You can still change the AI agent for each individual chat if needed. Note: if the AI agent already has an assigned model, it will override the starting model setting.",
                    )
                  : i18n._(
                      "If selected, new chats within this project will start with the selected AI agent. You can still change the AI agent for each individual chat if needed.",
                    )
              }
            />
            <AgentSelector
              selectedAgentID={selectedAgentID}
              setSelectedAgentID={setSelectedAgentID}
              disabled={locked}
              allAgents={[
                {
                  id: "",
                  title: i18n._("(No assigned AI agent)"),
                },
                ...allAgents,
              ]}
              size="small"
            />
          </div>
          {showMemorySection ? (
            <ProjectMemoryField
              memoryEnabled={memoryEnabled}
              setMemoryEnabled={setMemoryEnabled}
              locked={locked}
              enableProject={enableProject}
            />
          ) : null}
          <ProjectFilesField
            forceUploadFile={forceUploadFile}
            locked={locked}
            setFiles={setFiles}
            files={files}
          />
          {showDynamicContextSection ? (
            <div>
              <div className="text-slate-900 dark:text-white text-sm font-semibold antialiased leading-6">
                <Trans id="Dynamic context" />
              </div>
              <DynamicContextEndpointEditor
                disabled={locked}
                dynamicContextEndpoints={dynamicContextEndpoints}
                setDynamicContextEndpoints={setDynamicContextEndpoints}
                hasCharacterIDVariable={false}
              />
            </div>
          ) : null}
        </div>
      </div>
      <ProjectSettingsFooter
        hasUnsavedChanges={hasUnsavedChanges}
        discardChanges={discardChanges}
        saveProjectSettings={saveProjectSettings}
      />
    </div>
  );
}

function NewSystemInstructionTextArea(props: FieldProps) {
  return (
    <TextAreaField
      variant="soft15"
      layout="filled"
      className="dark:disabled:bg-gray-700 dark:disabled:text-neutral-500 dark:disabled:opacity-50 text-base sm:text-sm disabled:bg-gray-200 disabled:text-neutral-400 rounded-xl w-full font-normal mt-2 leading-normal block flex-grow p-2.5 min-h-[280px] max-h-[400px]"
      {...props}
    />
  );
}
