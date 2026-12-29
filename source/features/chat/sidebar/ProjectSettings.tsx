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
import { Column } from "../../../shared/ui/Column.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import {
  DynamicContextCard,
  NewSystemInstructionTextArea,
  ProjectSettingsFolderIcon,
} from "./ProjectSettingsElements.tsx";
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
    <Column gapY="4">
      <Row justify="start" gap="2">
        <ProjectSettingsFolderIcon aria-hidden="true" />
        <ProjectTitleField
          isEditingTitle={isEditingTitle}
          folderTitle={folderTitle}
          setFolderTitle={setFolderTitle}
          setIsEditingTitle={setIsEditingTitle}
          folder={folder}
          locked={locked}
        />
      </Row>
      <Box tone="body">
        <Trans
          id="0_N6LP" /* Every chat within the project will have access to the system instructions and documents as... */
        />
      </Box>
      {locked ? <FeatureUpgradeNotice /> : null}
      <ResponsiveGrid
        columns={{
          base: 1,
          lg: 2,
        }}
        gap={6}
      >
        <Column gap="2">
          <ProjectFieldHeading
            title={i18n._({
              id: "XC1WDF" /* Project context & instructions */,
            })}
            description={i18n._({
              id: "g6OdIQ" /* This will be appended to the system instruction for all chats in this project. Note that t... */,
            })}
          />
          <NewSystemInstructionTextArea
            data-element-id="new-system-instruction"
            placeholder={i18n._({
              id: "ktuiaA" /* E.g., Use ReactJS/TailwindCSS for all code output. */,
            })}
            value={draftSystemMessage}
            onChange={(event) => setDraftSystemMessage(event.target.value)}
            disabled={locked}
          />
        </Column>
        <Column gap="4">
          {isModelSettingsEnabled ? (
            <Column gap="2">
              <ProjectFieldHeading
                title={i18n._({
                  id: "473JrP" /* Starting model */,
                })}
                description={i18n._({
                  id: "6b-97c" /* The model to start new chats with. When you create a new chat within this project, it will... */,
                })}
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
                    title: i18n._({
                      id: "vAKr5N" /* Use global default */,
                    }),
                  } as Model,
                  ...installedModels,
                ]}
              />
            </Column>
          ) : null}
          <Column gap="2">
            <ProjectFieldHeading
              title={i18n._({
                id: "c8gY9W" /* Assigned AI agent */,
              })}
              description={
                isModelSettingsEnabled
                  ? i18n._({
                      id: "XYFDKq" /* If selected, new chats within this project will start with the selected AI agent. You can... */,
                    })
                  : i18n._({
                      id: "ehOKt_" /* If selected, new chats within this project will start with the selected AI agent. You can... */,
                    })
              }
            />
            <AgentSelector
              selectedAgentID={selectedAgentID}
              setSelectedAgentID={setSelectedAgentID}
              disabled={locked}
              allAgents={[
                {
                  id: "",
                  title: i18n._({
                    id: "GJ5Aft" /* (No assigned AI agent) */,
                  }),
                },
                ...allAgents,
              ]}
              size="small"
            />
          </Column>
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
              <DynamicContextCard>
                <Trans id="tonI3H" /* Dynamic context */ />
              </DynamicContextCard>
              <DynamicContextEndpointEditor
                disabled={locked}
                dynamicContextEndpoints={dynamicContextEndpoints}
                setDynamicContextEndpoints={setDynamicContextEndpoints}
                hasCharacterIDVariable={false}
              />
            </div>
          ) : null}
        </Column>
      </ResponsiveGrid>
      <ProjectSettingsFooter
        hasUnsavedChanges={hasUnsavedChanges}
        discardChanges={discardChanges}
        saveProjectSettings={saveProjectSettings}
      />
    </Column>
  );
}
