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
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { UserCharactersHook } from "../agents/UserCharactersHook.jsx";
import { InstalledModelsHook } from "../providers/InstalledModelsHook.jsx";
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
import * as React from "react";
import { AgentSelector } from "./AgentSelector.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { AmberNotice } from "../components/common/AmberNotice.jsx";
import { OrangeSmallNote } from "../components/common/OrangeSmallNote.jsx";
export function ProjectSettings({
  folder,
  onSaved,
  showDynamicContextSection = true,
  showMemorySection,
}) {
  let chatRuntimeContext = useChatRuntimeContext(),
    { scheduleSync, syncStats } = useSession(),
    [syncSettingsEnabledMap2] = useSyncSettingsEnabledMap2({}),
    { cloudTokenPayload } = useHostedUser(),
    systemMessage = folder?.settings?.systemMessage || "",
    model2 = folder?.settings?.model || null,
    files2 = folder?.settings?.files || [],
    assignedAgentID = folder?.settings?.assignedAgentID || null,
    dynamicContextEndpoints2 = folder?.settings?.dynamicContextEndpoints || [],
    enabled2 = !!folder?.settings?.memoryEnabled,
    [value, setValue] = React.useState(systemMessage),
    [model, setModel] = React.useState(model2),
    [state, setState] = React.useState(files2),
    [selectedAgentID, setSelectedAgentID] = React.useState(assignedAgentID),
    [dynamicContextEndpoints, setDynamicContextEndpoints] = React.useState(
      dynamicContextEndpoints2,
    ),
    [enabled, setEnabled] = React.useState(enabled2),
    [value2, setValue2] = React.useState(folder?.title || ""),
    [flag, setFlag] = React.useState(false),
    [memorySettings2] = useMemorySettings2({
      ...DEFAULT_MEMORY_SETTINGS,
    }),
    enableProject =
      memorySettings2?.enableProject ?? DEFAULT_MEMORY_SETTINGS.enableProject,
    callback = React.useEffectEvent(() => {
      revokeBlobUrls(state);
    });
  React.useEffect(
    () => () => {
      callback();
    },
    [],
  );
  let forceUploadFile =
      syncStats?.apis?.blobv2 &&
      cloudTokenPayload &&
      (syncSettingsEnabledMap2.attachments ??
        defaultExportSelections.attachments),
    isChatFeatureEnabledResult = isChatFeatureEnabled(
      "modelSettings",
      chatRuntimeContext.serverHostConfig?.chatFeatures,
    ),
    { installedModels } = InstalledModelsHook(),
    [items] = UserCharactersHook(null),
    items2 = React.useMemo(
      () => chatRuntimeContext?.serverHostConfig?.systemCharacters || [],
      [chatRuntimeContext?.serverHostConfig?.systemCharacters],
    ),
    items3 = React.useMemo(
      () => (items ? [...items, ...items2] : items2),
      [items, items2],
    ),
    callback2 = async () => {
      let items4 = [];
      return {
        files: await Promise.all(
          state.map(async (item) => {
            let value3,
              memoryBlobURL = item.metadata?.memoryBlobURL;
            if (!memoryBlobURL) return item;
            let localBlobID = item.metadata?.localBlobID || item.id || uuidv4(),
              name =
                item.metadata?.name ||
                i18n._({
                  id: "-K1Lj4",
                });
            if (!memoryBlobURL.startsWith("blob:"))
              throw {
                userMessage: i18n._({
                  id: "e0KUgA",
                  values: {
                    fileName: name,
                  },
                }),
              };
            try {
              let response = await fetch(memoryBlobURL);
              value3 = await response.blob();
            } catch (error) {
              console.error("Failed to load memory blob:", error);
            }
            if (!value3 || (item.metadata?.size > 0 && value3.size === 0))
              throw {
                userMessage: i18n._({
                  id: "e0KUgA",
                  values: {
                    fileName: name,
                  },
                }),
              };
            await saveBlob({
              id: localBlobID,
              blob: value3,
            });
            items4.push(memoryBlobURL);
            return {
              ...item,
              metadata: {
                ...item.metadata,
                localBlobID: localBlobID,
                memoryBlobURL: undefined,
              },
            };
          }),
        ),
        memoryBlobURLs: items4,
      };
    },
    handleClick = async () => {
      if (
        (dynamicContextEndpoints || []).some(
          (item) => !item.name || (item?.source !== "static" && !item.url),
        )
      )
        return void toast.error(
          i18n._({
            id: "NdMF3Q",
          }),
        );
      try {
        let { files, memoryBlobURLs } = await callback2();
        onSaved({
          title: value2,
          settings: {
            systemMessage: value,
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
              id: "TXBwm_",
            }),
        );
      }
    },
    callback3 = (items4) => items4.map((item) => item.id).join(""),
    matches =
      value2 !== (folder?.title || "") ||
      value !== systemMessage ||
      (isChatFeatureEnabledResult && model !== model2) ||
      selectedAgentID !== assignedAgentID ||
      callback3(state) !== callback3(files2) ||
      JSON.stringify(dynamicContextEndpoints) !==
        JSON.stringify(dynamicContextEndpoints2) ||
      enabled !== enabled2;
  if (!folder) return null;
  let isMissing = !chatRuntimeContext.userCanUse("project"),
    callback4 = ({ title: title2, description }) => (
      <Stack layout="column" gap="1" antialiased>
        <Text
          as="p"
          scale="sm"
          weight="semibold"
          className="leading-6"
          tone="strong"
        >
          {title2}
        </Text>
        <Text as="p" tone="body" scale="xs">
          {description}
        </Text>
      </Stack>
    );
  return (
    <Stack layout="column" gapY="4">
      <Stack layout="row" align="center" justify="start" gap="2">
        <FolderOpenIcon
          className="text-slate-600 dark:text-slate-400 h-8 w-8 flex-shrink-0"
          aria-hidden="true"
        />
        <Stack grow minZero>
          <div className="text-slate-600 dark:text-slate-400 text-xs">
            <Trans id="e0NrBM" />
          </div>
          {flag ? (
            <input
              data-element-id="project-settings-title-input"
              type="text"
              value={value2}
              onChange={(event) => setValue2(event.target.value)}
              onBlur={() => setFlag(false)}
              onKeyDown={(event) => {
                event.key === "Enter" && setFlag(false);
                if (event.key === "Escape") {
                  setValue2(folder?.title || "");
                  setFlag(false);
                }
              }}
              autoFocus={true}
              className="px-2 py-0.5 text-base font-semibold text-slate-900 dark:text-white bg-transparent border-b border-blue-500 outline-none rounded-md w-full"
            />
          ) : (
            <Stack
              data-element-id="project-settings-title-edit-button"
              textSize="base"
              weight="semibold"
              className="text-slate-900 dark:text-white"
              cursor="pointer"
              extraClassName="hover:text-blue-600 dark:hover:text-blue-400"
              group
              layout="row"
              align="center"
              gap="1"
              onClick={() => !isMissing && setFlag(true)}
            >
              {value2 && value2 !== folder.title
                ? value2
                : localizeExamplesFolderTitle(folder)}
              <EditPencilIcon className="w-4 h-4 text-slate-600 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
            </Stack>
          )}
        </Stack>
      </Stack>
      <div className="text-slate-600 dark:text-slate-400">
        <Trans id="0_N6LP" />
      </div>
      {isMissing ? <FeatureUpgradeNotice /> : null}
      <ResponsiveGrid
        columns={{
          base: 1,
          lg: 2,
        }}
        gap={6}
      >
        <Stack layout="column" gap="2">
          {callback4({
            title: i18n._({
              id: "XC1WDF",
            }),
            description: i18n._({
              id: "g6OdIQ",
            }),
          })}
          <textarea
            data-element-id="new-system-instruction"
            placeholder={i18n._({
              id: "ktuiaA",
            })}
            className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 border-none w-full focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-white/15 rounded-xl p-2.5 text-slate-900 dark:text-white dark:placeholder:text-slate-400 placeholder:text-slate-600 text-base sm:text-sm font-normal leading-normal mt-2 flex-grow min-h-[280px] max-h-[400px] block"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            disabled={isMissing}
          />
        </Stack>
        <Stack layout="column" gap="4">
          {isChatFeatureEnabledResult ? (
            <Stack layout="column" gap="2">
              {callback4({
                title: i18n._({
                  id: "473JrP",
                }),
                description: i18n._({
                  id: "6b-97c",
                }),
              })}
              <ModelSelector
                size="small"
                disabled={isMissing}
                model={model}
                setModel={(model3) => {
                  setModel(model3);
                }}
                allModels={[
                  {
                    id: "",
                    title: i18n._({
                      id: "vAKr5N",
                    }),
                  },
                  ...installedModels,
                ]}
              />
            </Stack>
          ) : null}
          <Stack layout="column" gap="2">
            {callback4({
              title: i18n._({
                id: "c8gY9W",
              }),
              description: isChatFeatureEnabledResult
                ? i18n._({
                    id: "XYFDKq",
                  })
                : i18n._({
                    id: "ehOKt_",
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
                    id: "GJ5Aft",
                  }),
                },
                ...items3,
              ]}
              size="small"
            />
          </Stack>
          {showMemorySection ? (
            <Stack layout="column" gap="2">
              {callback4({
                title: (
                  <Text layout="row" gap="1">
                    <Trans id="v8o-Rn" />
                  </Text>
                ),
                description: i18n._({
                  id: "rPHtpe",
                }),
              })}
              <ConfigurableToggleSwitch
                data-element-id="project-settings-memory-toggle"
                className="w-full"
                allowShrink={true}
                size="small"
                labelClassName="text-sm font-medium"
                label={i18n._({
                  id: "m66F3F",
                })}
                enabled={enabled}
                setEnabled={setEnabled}
                locked={isMissing}
              />
              {enableProject ? null : (
                <AmberNotice>
                  <Trans id="nQ0KdV" />
                </AmberNotice>
              )}
            </Stack>
          ) : null}
          <Stack layout="column" gap="2">
            {callback4({
              title: i18n._({
                id: "IK1rrU",
              }),
              description: i18n._({
                id: "vadr8e",
              }),
            })}
            <Stack textAlign="start">
              <TrainingDataFileUploader
                forceUploadFile={forceUploadFile}
                storeAsMemoryBlob={!forceUploadFile}
                disabled={isMissing}
                onAttachmentsParsed={(event) => {
                  setState((previousState) => [
                    ...previousState,
                    ...event.map((item) => ({
                      id: uuidv4(),
                      ...item,
                    })),
                  ]);
                }}
              />
            </Stack>
            {state.length > 0 ? (
              <Stack
                layout="row"
                align="center"
                justify="start"
                gap="2"
                wrapItems
                mt="2"
              >
                {state.map((item, index) => (
                  <AttachmentAndImageViewer
                    attachmentFile={item}
                    showDownload={true}
                    onRemove={() => {
                      revokeBlobUrls([item]);
                      setState((previousState) =>
                        previousState.filter(
                          (item2, index2) => index2 !== index,
                        ),
                      );
                    }}
                    key={item.id}
                  />
                ))}
              </Stack>
            ) : null}
          </Stack>
          {showDynamicContextSection ? (
            <div>
              <div className="text-sm font-semibold leading-6 text-slate-900 dark:text-white antialiased">
                <Trans id="tonI3H" />
              </div>
              <DynamicContextEndpointEditor
                disabled={isMissing}
                dynamicContextEndpoints={dynamicContextEndpoints}
                setDynamicContextEndpoints={setDynamicContextEndpoints}
                hasCharacterIDVariable={false}
              />
            </div>
          ) : null}
        </Stack>
      </ResponsiveGrid>
      <Stack layout="row" align="center" justify="end" gap="2">
        {matches ? (
          <OrangeSmallNote>
            <Trans id="TKppIR" />
          </OrangeSmallNote>
        ) : null}
        {matches ? (
          <ConfirmationButton
            data-element-id="project-settings-discard-button"
            onConfirmed={() =>
              void (revokeBlobUrls(state),
              setValue2(folder?.title || ""),
              setValue(systemMessage),
              setModel(model2),
              setState(files2),
              setDynamicContextEndpoints(dynamicContextEndpoints2),
              setSelectedAgentID(assignedAgentID),
              setEnabled(enabled2),
              setFlag(false))
            }
            className="text-sm sm:text-base whitespace-nowrap antialiased h-10 px-4 rounded-xl bg-red-600 text-white hover:bg-red-600/80 active:bg-red-600/75 font-semibold"
            confirmText={() => (
              <span
                data-tooltip-id="global"
                data-tooltip-content={i18n._({
                  id: "GdhD7H",
                })}
              >
                <Trans id="Aqw8Kb" />
              </span>
            )}
          >
            <span>
              <Trans id="3EbjfR" />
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
            <Trans id="tfDRzk" />
          </span>
        </ThemedButton>
      </Stack>
    </Stack>
  );
}
