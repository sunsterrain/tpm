import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import {
  useSyncSettingsEnabledMap2,
  useMemorySettings2,
  revokeBlobUrls,
  FolderOpenIcon,
} from "../ChatPage.jsx";
import { DynamicContextEndpointEditor } from "../agents/DynamicContextEndpointEditor.jsx";
import { AttachmentAndImageViewer } from "../chat/AttachmentAndImageViewer.jsx";
import { TrainingDataFileUploader } from "../attachments/TrainingDataFileUploader.jsx";
import { ModelSelector } from "../providers/ModelSelector.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import { localizeExamplesFolderTitle } from "../chat/ExamplesFolderLocalization.jsx";
import { saveBlob } from "../ChatStorage.jsx";
import { v4 as uuidv4 } from "uuid";
import { useUserCharacters } from "../agents/UserCharactersHook.jsx";
import { useInstalledModels } from "../providers/InstalledModelsHook.jsx";
import {
  defaultExportSelections,
  isChatFeatureEnabled,
} from "../ChatUtilities.jsx";
import { DEFAULT_MEMORY_SETTINGS } from "../agents/MemoryCommandRuntime.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useSession } from "../Session.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { Trans } from "@lingui/react";
import { useEffect, useEffectEvent, useMemo, useState } from "react";
import { AgentSelector } from "./AgentSelector.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { AmberNotice } from "../components/common/AmberNotice.jsx";
import { OrangeSmallNote } from "../components/common/OrangeSmallNote.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Field } from "../components/ui/Field.jsx";
import { TextAreaField } from "../components/ui/TextAreaField.jsx";
export function ProjectSettings({
  folder,
  onSaved,
  showDynamicContextSection = true,
  showMemorySection,
}) {
  const chatRuntimeContext = useChatRuntimeContext();
  const { scheduleSync, syncStats } = useSession();
  const [syncSettingsEnabledMap] = useSyncSettingsEnabledMap2({});
  const { cloudTokenPayload } = useHostedUser();
  const systemMessage = folder?.settings?.systemMessage || "";
  const model2 = folder?.settings?.model || null;
  const files2 = folder?.settings?.files || [];
  const assignedAgentID = folder?.settings?.assignedAgentID || null;
  const dynamicContextEndpoints2 =
    folder?.settings?.dynamicContextEndpoints || [];
  const enabled2 = !!folder?.settings?.memoryEnabled;
  const [systemMessage2, setSystemMessage2] = useState(systemMessage);
  const [model, setModel] = useState(model2);
  const [files, setFiles] = useState(files2);
  const [selectedAgentID, setSelectedAgentID] = useState(assignedAgentID);
  const [dynamicContextEndpoints, setDynamicContextEndpoints] = useState(
    dynamicContextEndpoints2,
  );
  const [enabled, setEnabled] = useState(enabled2);
  const [folderTitle, setFolderTitle] = useState(folder?.title || "");
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [memorySettings] = useMemorySettings2({
    ...DEFAULT_MEMORY_SETTINGS,
  });
  const enableProject =
    memorySettings?.enableProject ?? DEFAULT_MEMORY_SETTINGS.enableProject;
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
  const isChatFeatureEnabledResult = isChatFeatureEnabled(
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
  const handleClick = async () => {
    if (
      (dynamicContextEndpoints || []).some(
        (dynamicContextEndpoint) =>
          !dynamicContextEndpoint.name ||
          (dynamicContextEndpoint?.source !== "static" &&
            !dynamicContextEndpoint.url),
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
          systemMessage: systemMessage2,
          model: isChatFeatureEnabledResult ? model : model2,
          files,
          assignedAgentID: selectedAgentID,
          dynamicContextEndpoints,
          memoryEnabled: enabled,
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
  const matches =
    folderTitle !== (folder?.title || "") ||
    systemMessage2 !== systemMessage ||
    (isChatFeatureEnabledResult && model !== model2) ||
    selectedAgentID !== assignedAgentID ||
    getIds(files) !== getIds(files2) ||
    JSON.stringify(dynamicContextEndpoints) !==
      JSON.stringify(dynamicContextEndpoints2) ||
    enabled !== enabled2;
  if (!folder) return null;
  const isMissing = !chatRuntimeContext.userCanUse("project");
  const renderColumn = ({ title, description }) => (
    <Column gap="1" antialiased>
      <Paragraph scale="sm" weight="semibold" leading="6" tone="strong">
        {title}
      </Paragraph>
      <Paragraph tone="body" scale="xs">
        {description}
      </Paragraph>
    </Column>
  );
  return (
    <Column gapY="4">
      <Row justify="start" gap="2">
        <FolderOpenIcon
          className="text-slate-600 dark:text-slate-400 h-8 w-8 flex-shrink-0"
          aria-hidden="true"
        />
        <Stack grow minZero>
          <Box tone="body" textSize="xs">
            <Trans id="e0NrBM" /* Project */ />
          </Box>
          {isEditingTitle ? (
            <Field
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
              tone="strong"
              rounded="md"
              fullWidth
              text="base"
              weight="semibold"
              fill="clear"
              px="2"
              className="py-0.5 border-b border-blue-500 outline-none"
            />
          ) : (
            <Row
              data-element-id="project-settings-title-edit-button"
              textSize="base"
              weight="semibold"
              tone="strong"
              cursor="pointer"
              extraClassName="hover:text-blue-600 dark:hover:text-blue-400"
              group
              gap="1"
              onClick={() => !isMissing && setIsEditingTitle(true)}
            >
              {folderTitle && folderTitle !== folder.title
                ? folderTitle
                : localizeExamplesFolderTitle(folder)}
              <EditPencilIcon className="w-4 h-4 text-slate-600 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
            </Row>
          )}
        </Stack>
      </Row>
      <Box tone="body">
        <Trans
          id="0_N6LP" /* Every chat within the project will have access to the system instructions and documents as... */
        />
      </Box>
      {isMissing ? <FeatureUpgradeNotice /> : null}
      <ResponsiveGrid
        columns={{
          base: 1,
          lg: 2,
        }}
        gap={6}
      >
        <Column gap="2">
          {renderColumn({
            title: i18n._({
              id: "XC1WDF" /* Project context & instructions */,
            }),
            description: i18n._({
              id: "g6OdIQ" /* This will be appended to the system instruction for all chats in this project. Note that t... */,
            }),
          })}
          <TextAreaField
            data-element-id="new-system-instruction"
            placeholder={i18n._({
              id: "ktuiaA" /* E.g., Use ReactJS/TailwindCSS for all code output. */,
            })}
            variant="soft15"
            layout="filled"
            dimmedWhenDisabled="dark"
            text="fine"
            greyWhenDisabled
            rounded="xl"
            fullWidth
            font="normal"
            mt="2"
            leading="normal"
            block
            growWide
            className="p-2.5 min-h-[280px] max-h-[400px]"
            value={systemMessage2}
            onChange={(event) => setSystemMessage2(event.target.value)}
            disabled={isMissing}
          />
        </Column>
        <Column gap="4">
          {isChatFeatureEnabledResult ? (
            <Column gap="2">
              {renderColumn({
                title: i18n._({
                  id: "473JrP" /* Starting model */,
                }),
                description: i18n._({
                  id: "6b-97c" /* The model to start new chats with. When you create a new chat within this project, it will... */,
                }),
              })}
              <ModelSelector
                size="small"
                disabled={isMissing}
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
            {renderColumn({
              title: i18n._({
                id: "c8gY9W" /* Assigned AI agent */,
              }),
              description: isChatFeatureEnabledResult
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
              disabled={isMissing}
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
              {renderColumn({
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
                enabled={enabled}
                setEnabled={setEnabled}
                locked={isMissing}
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
            {renderColumn({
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
                disabled={isMissing}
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
              <Row justify="start" gap="2" wrapItems mt="2">
                {files.map((attachmentFile, index) => (
                  <AttachmentAndImageViewer
                    attachmentFile={attachmentFile}
                    showDownload={true}
                    onRemove={() => {
                      revokeBlobUrls([attachmentFile]);
                      setFiles((previousState) =>
                        previousState.filter(
                          (file, fileIndex) => fileIndex !== index,
                        ),
                      );
                    }}
                    key={attachmentFile.id}
                  />
                ))}
              </Row>
            ) : null}
          </Column>
          {showDynamicContextSection ? (
            <div>
              <Box
                tone="strong"
                textSize="sm"
                weight="semibold"
                antialiased
                leading="6"
              >
                <Trans id="tonI3H" /* Dynamic context */ />
              </Box>
              <DynamicContextEndpointEditor
                disabled={isMissing}
                dynamicContextEndpoints={dynamicContextEndpoints}
                setDynamicContextEndpoints={setDynamicContextEndpoints}
                hasCharacterIDVariable={false}
              />
            </div>
          ) : null}
        </Column>
      </ResponsiveGrid>
      <Row justify="end" gap="2">
        {matches ? (
          <OrangeSmallNote>
            <Trans id="TKppIR" /* You have unsaved changes. */ />
          </OrangeSmallNote>
        ) : null}
        {matches ? (
          <ConfirmationButton
            data-element-id="project-settings-discard-button"
            onConfirmed={() =>
              void (revokeBlobUrls(files),
              setFolderTitle(folder?.title || ""),
              setSystemMessage2(systemMessage),
              setModel(model2),
              setFiles(files2),
              setDynamicContextEndpoints(dynamicContextEndpoints2),
              setSelectedAgentID(assignedAgentID),
              setEnabled(enabled2),
              setIsEditingTitle(false))
            }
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
          onClick={handleClick}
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
