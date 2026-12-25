import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.jsx";
import { ConfigurableToggleSwitch } from "../../../shared/ui/ConfigurableToggleSwitch.jsx";
import { revokeBlobUrls } from "../../../shared/utils/revokeBlobUrls.js";
import { useMemorySettings } from "../../agents/agentPreferences.js";
import { useSyncSettingsEnabledMap } from "../../backup/syncPreferences.js";
import { DynamicContextEndpointEditor } from "../../agents/DynamicContextEndpointEditor.jsx";
import { AttachmentAndImageViewer } from "../../attachments/AttachmentAndImageViewer.jsx";
import { TrainingDataFileUploader } from "../../attachments/TrainingDataFileUploader.jsx";
import { ModelSelector } from "../../models/ModelSelector.jsx";
import { FeatureUpgradeNotice } from "../../account/FeatureUpgradeNotice.jsx";
import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.js";
import { saveBlob } from "../../../services/storage/ChatStorage.js";
import { v4 as uuidv4 } from "uuid";
import { useUserCharacters } from "../../agents/useUserCharacters.js";
import { useInstalledModels } from "../../models/useInstalledModels.js";
import { defaultExportSelections } from "../../backup/dataTypes.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { DEFAULT_MEMORY_SETTINGS } from "../../agents/MemoryCommandRuntime.js";
import { useHostedUser } from "../../account/HostedUserProvider.jsx";
import { useSession } from "../../../services/sync/Session.js";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { Trans } from "@lingui/react";
import { useEffect, useEffectEvent, useMemo, useState } from "react";
import { AgentSelector } from "../../agents/AgentSelector.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { InlineRow } from "../../../shared/ui/InlineRow.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.jsx";
import { AmberNotice } from "../../../shared/ui/common/AmberNotice.jsx";
import { OrangeSmallNote } from "../../../shared/ui/common/OrangeSmallNote.jsx";
import { Box } from "../../../shared/ui/Box.jsx";
import { AttachmentChipRow } from "../../../shared/ui/layout/AttachmentChipRow.jsx";
import {
  DynamicContextCard,
  NewSystemInstructionTextArea,
  ProjectFieldTitle,
  ProjectIconEditMark,
  ProjectSettingsFolderIcon,
  ProjectSettingsTitle,
  ProjectSettingsTitleEditButton,
} from "./ProjectSettingsElements.jsx";

export function ProjectSettings({
  folder,
  onSaved,
  showDynamicContextSection = true,
  showMemorySection,
}) {
  const chatRuntimeContext = useChatRuntimeContext();
  const { scheduleSync, syncStats } = useSession();
  const [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({});
  const { cloudTokenPayload } = useHostedUser();
  const systemMessage = folder?.settings?.systemMessage || "";
  const savedModel = folder?.settings?.model || null;
  const savedFiles = folder?.settings?.files || [];
  const assignedAgentID = folder?.settings?.assignedAgentID || null;
  const savedDynamicContextEndpoints = folder?.settings?.dynamicContextEndpoints || [];
  const hasMemoryEnabled = !!folder?.settings?.memoryEnabled;
  const [draftSystemMessage, setDraftSystemMessage] = useState(systemMessage);
  const [model, setModel] = useState(savedModel);
  const [files, setFiles] = useState(savedFiles);
  const [selectedAgentID, setSelectedAgentID] = useState(assignedAgentID);
  const [dynamicContextEndpoints, setDynamicContextEndpoints] = useState(
    savedDynamicContextEndpoints,
  );
  const [memoryEnabled, setMemoryEnabled] = useState(hasMemoryEnabled);
  const [folderTitle, setFolderTitle] = useState(folder?.title || "");
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [memorySettings] = useMemorySettings({
    ...DEFAULT_MEMORY_SETTINGS,
  });
  const enableProject = memorySettings?.enableProject ?? DEFAULT_MEMORY_SETTINGS.enableProject;
  const handleRevokeBlobUrls = useEffectEvent(() => {
    revokeBlobUrls(files);
  });
  useEffect(
    () => () => {
      handleRevokeBlobUrls();
    },
    [],
  );
  const forceUploadFile =
    syncStats?.apis?.blobv2 &&
    cloudTokenPayload &&
    (syncSettingsEnabledMap.attachments ?? defaultExportSelections.attachments);
  const isModelSettingsEnabled = isChatFeatureEnabled(
    "modelSettings",
    chatRuntimeContext.serverHostConfig?.chatFeatures,
  );
  const { installedModels } = useInstalledModels();
  const [items] = useUserCharacters(null);
  const getSystemCharacters = useMemo(
    () => chatRuntimeContext?.serverHostConfig?.systemCharacters || [],
    [chatRuntimeContext?.serverHostConfig?.systemCharacters],
  );
  const getGetSystemCharacters = useMemo(
    () => (items ? [...items, ...getSystemCharacters] : getSystemCharacters),
    [items, getSystemCharacters],
  );
  const uploadFiles = async () => {
    const memoryBlobURLs = [];
    return {
      files: await Promise.all(
        files.map(async (file) => {
          let blob;
          const memoryBlobURL = file.metadata?.memoryBlobURL;
          if (!memoryBlobURL) return file;
          const localBlobID = file.metadata?.localBlobID || file.id || uuidv4();
          const name =
            file.metadata?.name ||
            i18n._({
              id: "-K1Lj4" /* Unknown file */,
            });
          if (!memoryBlobURL.startsWith("blob:"))
            throw {
              userMessage: i18n._({
                id: "e0KUgA" /* The project document "{fileName}" is no longer available or invalid. Please remove it and... */,
                values: {
                  fileName: name,
                },
              }),
            };
          try {
            const response = await fetch(memoryBlobURL);
            blob = await response.blob();
          } catch (error) {
            console.error("Failed to load memory blob:", error);
          }
          if (!blob || (file.metadata?.size > 0 && blob.size === 0))
            throw {
              userMessage: i18n._({
                id: "e0KUgA" /* The project document "{fileName}" is no longer available or invalid. Please remove it and... */,
                values: {
                  fileName: name,
                },
              }),
            };
          await saveBlob({
            id: localBlobID,
            blob,
          });
          memoryBlobURLs.push(memoryBlobURL);
          return {
            ...file,
            metadata: {
              ...file.metadata,
              localBlobID,
              memoryBlobURL: undefined,
            },
          };
        }),
      ),
      memoryBlobURLs,
    };
  };
  const saveProjectSettings = async () => {
    if (
      (dynamicContextEndpoints || []).some(
        (dynamicContextEndpoint) =>
          !dynamicContextEndpoint.name ||
          (dynamicContextEndpoint?.source !== "static" && !dynamicContextEndpoint.url),
      )
    ) {
      toast.error(
        i18n._({
          id: "NdMF3Q" /* All Dynamic Context Endpoints must have a name and a URL */,
        }),
      );
      return;
    }
    try {
      const { files, memoryBlobURLs } = await uploadFiles();
      onSaved({
        title: folderTitle,
        settings: {
          systemMessage: draftSystemMessage,
          model: isModelSettingsEnabled ? model : savedModel,
          files,
          assignedAgentID: selectedAgentID,
          dynamicContextEndpoints,
          memoryEnabled,
        },
      });
      revokeBlobUrls(memoryBlobURLs);
      scheduleSync();
    } catch (error) {
      console.error("Error saving project settings:", error);
      toast.error(
        error.userMessage ||
          error.message ||
          i18n._({
            id: "TXBwm_" /* Error saving project */,
          }),
      );
    }
  };
  const getIds = (files) => files.map((file) => file.id).join("");
  const hasUnsavedChanges =
    folderTitle !== (folder?.title || "") ||
    draftSystemMessage !== systemMessage ||
    (isModelSettingsEnabled && model !== savedModel) ||
    selectedAgentID !== assignedAgentID ||
    getIds(files) !== getIds(savedFiles) ||
    JSON.stringify(dynamicContextEndpoints) !== JSON.stringify(savedDynamicContextEndpoints) ||
    memoryEnabled !== hasMemoryEnabled;
  if (!folder) return null;
  const locked = !chatRuntimeContext.userCanUse("project");
  const renderFieldHeading = ({ title, description }) => (
    <Column gap="1" antialiased>
      <ProjectFieldTitle>{title}</ProjectFieldTitle>
      <Paragraph tone="body" scale="xs">
        {description}
      </Paragraph>
    </Column>
  );
  return (
    <Column gapY="4">
      <Row justify="start" gap="2">
        <ProjectSettingsFolderIcon aria-hidden="true" />
        <Stack grow minZero>
          <Box tone="body" textSize="xs">
            <Trans id="e0NrBM" /* Project */ />
          </Box>
          {isEditingTitle ? (
            <ProjectSettingsTitle
              data-element-id="project-settings-title-input"
              type="text"
              value={folderTitle}
              onChange={(event) => setFolderTitle(event.target.value)}
              onBlur={() => setIsEditingTitle(false)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  setIsEditingTitle(false);
                }
                if (event.key === "Escape") {
                  setFolderTitle(folder?.title || "");
                  setIsEditingTitle(false);
                }
              }}
              autoFocus={true}
            />
          ) : (
            <ProjectSettingsTitleEditButton
              data-element-id="project-settings-title-edit-button"
              onClick={() => !locked && setIsEditingTitle(true)}
            >
              {folderTitle && folderTitle !== folder.title
                ? folderTitle
                : localizeExamplesFolderTitle(folder)}
              <ProjectIconEditMark />
            </ProjectSettingsTitleEditButton>
          )}
        </Stack>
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
          {renderFieldHeading({
            title: i18n._({
              id: "XC1WDF" /* Project context & instructions */,
            }),
            description: i18n._({
              id: "g6OdIQ" /* This will be appended to the system instruction for all chats in this project. Note that t... */,
            }),
          })}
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
              {renderFieldHeading({
                title: i18n._({
                  id: "473JrP" /* Starting model */,
                }),
                description: i18n._({
                  id: "6b-97c" /* The model to start new chats with. When you create a new chat within this project, it will... */,
                }),
              })}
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
                  },
                  ...installedModels,
                ]}
              />
            </Column>
          ) : null}
          <Column gap="2">
            {renderFieldHeading({
              title: i18n._({
                id: "c8gY9W" /* Assigned AI agent */,
              }),
              description: isModelSettingsEnabled
                ? i18n._({
                    id: "XYFDKq" /* If selected, new chats within this project will start with the selected AI agent. You can... */,
                  })
                : i18n._({
                    id: "ehOKt_" /* If selected, new chats within this project will start with the selected AI agent. You can... */,
                  }),
            })}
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
                ...getGetSystemCharacters,
              ]}
              size="small"
            />
          </Column>
          {showMemorySection ? (
            <Column gap="2">
              {renderFieldHeading({
                title: (
                  <InlineRow gap="1">
                    <Trans id="v8o-Rn" /* Memory */ />
                  </InlineRow>
                ),
                description: i18n._({
                  id: "rPHtpe" /* Allow this project to use memories shared across its chats. */,
                }),
              })}
              <ConfigurableToggleSwitch
                data-element-id="project-settings-memory-toggle"
                className="w-full"
                allowShrink={true}
                size="small"
                labelClassName="text-sm font-medium"
                label={i18n._({
                  id: "m66F3F" /* Use memory for this project */,
                })}
                enabled={memoryEnabled}
                setEnabled={setMemoryEnabled}
                locked={locked}
              />
              {enableProject ? null : (
                <AmberNotice>
                  <Trans
                    id="nQ0KdV" /* Project scoped memory is not enabled. Go to Memory > Settings and enable it to use this fe... */
                  />
                </AmberNotice>
              )}
            </Column>
          ) : null}
          <Column gap="2">
            {renderFieldHeading({
              title: i18n._({
                id: "IK1rrU" /* Project documents */,
              }),
              description: i18n._({
                id: "vadr8e" /* These files will be embeded directly to the system instruction for all chats in this proje... */,
              }),
            })}
            <Stack textAlign="start">
              <TrainingDataFileUploader
                forceUploadFile={forceUploadFile}
                storeAsMemoryBlob={!forceUploadFile}
                disabled={locked}
                onAttachmentsParsed={(event) => {
                  setFiles((previousState) => [
                    ...previousState,
                    ...event.map((item) => ({
                      id: uuidv4(),
                      ...item,
                    })),
                  ]);
                }}
              />
            </Stack>
            {files.length > 0 ? (
              <AttachmentChipRow>
                {files.map((attachmentFile, index) => (
                  <AttachmentAndImageViewer
                    attachmentFile={attachmentFile}
                    showDownload={true}
                    onRemove={() => {
                      revokeBlobUrls([attachmentFile]);
                      setFiles((previousState) =>
                        previousState.filter((file, fileIndex) => fileIndex !== index),
                      );
                    }}
                    key={attachmentFile.id}
                  />
                ))}
              </AttachmentChipRow>
            ) : null}
          </Column>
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
      <Row justify="end" gap="2">
        {hasUnsavedChanges ? (
          <OrangeSmallNote>
            <Trans id="TKppIR" /* You have unsaved changes. */ />
          </OrangeSmallNote>
        ) : null}
        {hasUnsavedChanges ? (
          <ConfirmationButton
            data-element-id="project-settings-discard-button"
            onConfirmed={() => {
              revokeBlobUrls(files);
              setFolderTitle(folder?.title || "");
              setDraftSystemMessage(systemMessage);
              setModel(savedModel);
              setFiles(savedFiles);
              setDynamicContextEndpoints(savedDynamicContextEndpoints);
              setSelectedAgentID(assignedAgentID);
              setMemoryEnabled(hasMemoryEnabled);
              setIsEditingTitle(false);
            }}
            hoverFill="redPressed"
            rounded="xl"
            weight="semibold"
            scale="sm"
            padding="wide"
            wrap="nowrap"
            antialiased
            tone="white"
            fill="redStrong"
            h="10"
            scaleSm="base"
            confirmText={() => (
              <span
                data-tooltip-id="global"
                data-tooltip-content={i18n._({
                  id: "GdhD7H" /* Click again to confirm */,
                })}
              >
                <Trans id="Aqw8Kb" /* Sure? */ />
              </span>
            )}
          >
            <span>
              <Trans id="3EbjfR" /* Discard changes */ />
            </span>
          </ConfirmationButton>
        ) : null}
        <ThemedButton
          data-element-id="project-settings-save-button"
          onClick={saveProjectSettings}
          theme="slate"
          size="size10"
        >
          <span>
            <Trans id="tfDRzk" /* Save */ />
          </span>
        </ThemedButton>
      </Row>
    </Column>
  );
}
