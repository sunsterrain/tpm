import { ObjectPathPatcher } from "../../shared/utils/ObjectPathPatcher.js";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import {
  exportSectionOptions,
  SettingsArchivedChatsViewButtonView,
} from "./SettingsPanelElements.jsx";
import {
  exportSectionDataGroups,
  ZipBatchWriter,
  collectBlobEntries,
  DELETE_ALL_CONFIRM_TEXT,
} from "./settingsPanelHelpers.js";
import { fetchPresignedBlob } from "../attachments/PresignedResourceFetch.js";
import { getAllBlobIDs, getBlob } from "../../services/storage/ChatStorage.jsx";
import { readZipEntryAsString } from "../../shared/utils/files.js";
import { IS_TYPINGMIND_MAC_APP } from "../../shared/utils/browser.js";
import {
  OpenInNewIcon,
  SaveDownloadIcon,
} from "../../shared/icons/ReactIconsMediumPack.js";
import { i18n as CoreI18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { format } from "date-fns";
import sizeof from "object-sizeof";
import stableStringify from "fast-json-stable-stringify";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Button } from "../../shared/ui/Button.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { RedBlock } from "../../shared/ui/common/RedBlock.jsx";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { Label } from "../../shared/ui/Label.jsx";
import { ButtonImportIcon } from "../../shared/ui/icons/ButtonImportIcon.jsx";
import { ButtonServerIcon } from "../../shared/ui/icons/ButtonServerIcon.jsx";
import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.jsx";
import { SettingsSmallButton } from "../../shared/ui/buttons/SettingsSmallButton.jsx";
import {
  DataSettingsHeading,
  ExportLogoRow,
  ExportOptionGrid,
  SettingsDataCalculateButtonFrame,
  SettingsDataDeleteAllButton,
  SettingsDataDeleteConfirmButton,
  SettingsDataExportOption,
  SettingsDataImportOpenaiButton,
} from "./SettingsDataCalculateButtonElements.jsx";

function getItems(
  itemsToChunk,
  { chunkSize = 500, maxJSONSize = 0x6400000 } = {},
) {
  if (!Array.isArray(itemsToChunk) || itemsToChunk.length === 0)
    return itemsToChunk;
  const chunks = [];
  let number = 0;
  for (; number < itemsToChunk.length; ) {
    let endIndex = Math.min(number + chunkSize, itemsToChunk.length);
    let sliced = itemsToChunk.slice(number, endIndex);
    let maxJSONSize2 = sizeof(sliced);
    for (; maxJSONSize2 > maxJSONSize && sliced.length > 1; ) {
      endIndex = number + Math.floor(sliced.length / 2);
      sliced = itemsToChunk.slice(number, endIndex);
      maxJSONSize2 = sizeof(sliced);
    }
    if (maxJSONSize2 > maxJSONSize && sliced.length === 1) {
      console.warn(
        `Single item at index ${number} exceeds size limit (${maxJSONSize2} bytes)`,
      );
    }
    chunks.push(sliced);
    number = endIndex;
  }
  return chunks;
}

function parseImportedChats(items) {
  if (!items?.length) throw Error("Invalid or empty data");
  const mapped = items.map((item) => {
    try {
      const messages = [];
      let error = item.mapping[item.current_node];
      do {
        const role = error.message.author.role;
        const content = error.message.content;
        const joined = content?.parts?.filter(Boolean).join("\n");
        if (["user", "assistant"].includes(role) && joined) {
          const createdAt = error.message.create_time
            ? new Date(1e3 * error.message.create_time)
            : new Date();
          const updatedAt = error.update_time
            ? new Date(1e3 * error.update_time)
            : createdAt;
          messages.unshift({
            id: error.id,
            role,
            content: joined,
            createdAt,
            updatedAt,
          });
        }
        error = item.mapping[error.parent];
      } while (error.parent);
      return {
        chatID: item.id,
        chatTitle: item.title,
        createdAt: new Date(1e3 * item.create_time),
        updatedAt: new Date(1e3 * (item.update_time || item.create_time)),
        messages,
      };
    } catch (error) {
      console.error("import from openai failed:", error, item);
      return {
        failed: true,
        item,
      };
    }
  });
  return {
    failedChats: mapped.filter((item) => item.failed).map((item) => item.item),
    validChats: mapped.filter((item) => !item.failed),
  };
}

export function SettingsDataCalculateButton({
  title,
  x: isDataCalculated,
  storedDataSummary,
  setFlag,
  refreshStoredData,
  p: isCalculating,
  setShowExportSelections,
  eC: isProcessing,
  setIsProcessing,
  setText,
  onImportData,
  i18n,
  setShowDeleteConfirmation,
  allowImportFromOpenAI,
  setShowOpenAIExportHelp,
  showOpenAIExportHelp,
  progressText,
  showExportSelections,
  exportSelections,
  setExportSelections,
  setItems,
  setProgressText,
  countStoredData,
  setState,
  d: chatRuntimeContext,
  exportedData,
  setIsCopied,
  isCopied,
  downloadLinks,
  ec2: showDeleteConfirmation,
  confirmationText,
  setConfirmationText,
  clearAllLocalData,
  errorMessage,
  onViewArchivedChats,
}) {
  return (
    <div>
      {title ? <DataSettingsHeading>{title}</DataSettingsHeading> : null}
      {isDataCalculated ? (
        <Stack
          mb="4"
          dangerouslySetInnerHTML={{
            __html:
              CoreI18n._({
                id: "tdX-tp" /* You have */,
              }) +
              " " +
              storedDataSummary.join(", "),
          }}
        />
      ) : (
        <SettingsDataCalculateButtonFrame
          data-element-id="settings-data-calculate-button"
          onClick={() => {
            setFlag(true);
            setTimeout(() => {
              refreshStoredData();
            }, 500);
          }}
          disabled={isCalculating}
        >
          {isCalculating ? <LoadingSpinner /> : <span>→</span>}
          <span>
            <Trans id="k4hw1m" /* Click to calculate your data usage */ />
          </span>
        </SettingsDataCalculateButtonFrame>
      )}
      <Row my="4" wrapItems gap="2">
        <ActionButton
          data-element-id="settings-data-export-button"
          onClick={() => setShowExportSelections((wasOpen) => !wasOpen)}
          type="button"
          transition="colors"
          padding="mini"
          disabledCursor
          disabled={isProcessing}
        >
          <OpenInNewIcon className="w-4 h-4 me-2" />
          <span>
            <Trans id="GS-Mus" /* Export */ />
          </span>
        </ActionButton>
        <ActionButton
          data-element-id="settings-data-import-button"
          type="button"
          onClick={() => {
            const inputElement = document.createElement("input");
            inputElement.type = "file";
            inputElement.accept = ["application/json", "application/zip"];
            inputElement.onchange = async (event) => {
              const attachmentsFile = event.target.files[0];
              if (attachmentsFile) {
                setIsProcessing(true);
                setText("");
                try {
                  if (
                    attachmentsFile.name.endsWith(".zip") ||
                    attachmentsFile.type === "application/zip"
                  ) {
                    const zipEntryAsString = await readZipEntryAsString(
                      attachmentsFile,
                      "data.json",
                    );
                    try {
                      const parsed = JSON.parse(zipEntryAsString);
                      if (parsed.data?.chats?.chunks) {
                        const items = [];
                        for (const chunk of parsed.data.chats.chunks) {
                          const zipEntryAsString = await readZipEntryAsString(
                            attachmentsFile,
                            chunk,
                          );
                          try {
                            const parsed = JSON.parse(zipEntryAsString);
                            if (Array.isArray(parsed)) {
                              items.push(...parsed);
                            } else {
                              console.warn(
                                "Invalid chunk data, expected array:",
                                parsed,
                              );
                            }
                          } catch (error) {
                            console.error(
                              "Failed to parse chunk JSON:",
                              error,
                              chunk,
                            );
                          }
                        }
                        parsed.data.chats = items;
                      }
                      onImportData({
                        success: parsed,
                        attachmentsFile,
                      });
                    } catch (error) {
                      console.error("import error", error);
                      setText(i18n._(somethingWentWrongMessage));
                    }
                  } else {
                    const fileReader = new FileReader();
                    fileReader.onload = (event) => {
                      const targetResult = event.target.result;
                      try {
                        const parsed = JSON.parse(targetResult);
                        onImportData({
                          success: parsed,
                        });
                      } catch (error) {
                        console.error(error);
                        setText(i18n._(somethingWentWrongMessage));
                      } finally {
                        setIsProcessing(false);
                      }
                    };
                    fileReader.readAsText(attachmentsFile);
                    return;
                  }
                } catch (error) {
                  console.error(error);
                  setText(i18n._(somethingWentWrongMessage));
                } finally {
                  setIsProcessing(false);
                }
              }
            };
            inputElement.click();
          }}
          transition="colors"
          padding="mini"
          disabledCursor
          disabled={isProcessing}
        >
          <ButtonImportIcon />
          <span>
            <Trans id="l3s5ri" /* Import */ />
          </span>
        </ActionButton>
        <SettingsDataDeleteAllButton
          data-element-id="settings-data-delete-all-button"
          type="button"
          onClick={() => setShowDeleteConfirmation(true)}
          disabled={isProcessing}
        >
          <ButtonServerIcon />
          <span>
            <Trans id="mP_ptm" /* Delete All Local Data */ />
          </span>
        </SettingsDataDeleteAllButton>
        {allowImportFromOpenAI ? (
          <Row fullWidth gap="2" wrapItems>
            <SettingsDataImportOpenaiButton
              data-element-id="settings-data-import-openai-button"
              type="button"
              onClick={() => {
                const inputElement = document.createElement("input");
                inputElement.type = "file";
                inputElement.accept = "application/json";
                inputElement.onchange = (event) => {
                  const file = event.target.files[0];
                  if (!file) return;
                  setIsProcessing(true);
                  setText("");
                  const fileReader = new FileReader();
                  fileReader.onload = (event) => {
                    const targetResult = event.target.result;
                    try {
                      const parsed = JSON.parse(targetResult);
                      const { failedChats, validChats } =
                        parseImportedChats(parsed);
                      onImportData({
                        success: {
                          data: {
                            chats: validChats,
                          },
                        },
                        fail: failedChats,
                      });
                    } catch (error) {
                      console.error(error);
                      setText(i18n._(somethingWentWrongMessage));
                    } finally {
                      setIsProcessing(false);
                    }
                  };
                  fileReader.readAsText(file);
                };
                inputElement.click();
              }}
              disabled={isProcessing}
            >
              <ButtonImportIcon />
              <span>
                <Trans id="-wwQdk" /* Import From OpenAI */ />
              </span>
            </SettingsDataImportOpenaiButton>
            <Button
              data-element-id="settings-data-openai-guide-button"
              onClick={() => setShowOpenAIExportHelp((wasOpen) => !wasOpen)}
              align="center"
              tone="accentLight"
              hoverTone="accentStrong"
            >
              <Trans id="IHD_ra" /* How to export data from OpenAI? */ />
            </Button>
          </Row>
        ) : null}
      </Row>
      {showOpenAIExportHelp && (
        <Stack my="4">
          <Heading level={3} weight="bold">
            <Trans id="7ONgDR" /* Export Data From OpenAI */ />
          </Heading>
          <ExportLogoRow>
            <img src="/assets/openai-guide/1.png" width={3136} height={1764} />
            <img src="/assets/openai-guide/2.png" width={3136} height={1764} />
            <img src="/assets/openai-guide/3.png" width={3136} height={1764} />
          </ExportLogoRow>
        </Stack>
      )}
      {isProcessing && progressText ? (
        <Stack my="2" textSize="sm" tone="accentLight">
          {progressText}
        </Stack>
      ) : null}
      {showExportSelections && (
        <Stack my="4">
          <Heading level={3} weight="bold">
            <Trans id="iTDzyV" /* Export Selections */ />
          </Heading>
          <ExportOptionGrid
            columns={{
              base: 1,
              xs: 2,
            }}
          >
            {exportSectionOptions.map((exportSectionOption) => (
              <Label
                layout="row"
                align="center"
                spaceX="2"
                key={exportSectionOption.id}
              >
                <SettingsDataExportOption
                  data-element-id="settings-data-export-option-checkbox"
                  data-element-key={exportSectionOption.id}
                  type="checkbox"
                  checked={exportSelections[exportSectionOption.id] ?? false}
                  onChange={() => {
                    const id = exportSectionOption.id;
                    setExportSelections({
                      ...exportSelections,
                      [id]: !(exportSelections[id] ?? true),
                    });
                  }}
                  disabled={isProcessing}
                />
                <span>{exportSectionOption.label}</span>
              </Label>
            ))}
          </ExportOptionGrid>
          <SettingsSmallButton
            data-element-id="settings-data-download-button"
            onClick={() => {
              setIsProcessing(true);
              setItems([]);
              setText("");
              setProgressText(
                CoreI18n._({
                  id: "lWjDDe" /* Preparing export... */,
                }),
              );
              setTimeout(async () => {
                try {
                  const eT2Result = await countStoredData();
                  const selectedData = {};
                  exportSectionDataGroups.forEach((exportSectionDataGroup) => {
                    if (exportSelections[exportSectionDataGroup.section]) {
                      exportSectionDataGroup.data.forEach((item) => {
                        selectedData[item] = eT2Result[item];
                      });
                    }
                  });
                  if (
                    !Object.keys(selectedData).some((item) =>
                      Array.isArray(selectedData[item])
                        ? selectedData[item].length > 0
                        : !!selectedData[item],
                    )
                  ) {
                    setText(
                      CoreI18n._({
                        id: "Amd0C9" /* Nothing to export. */,
                      }),
                    );
                    return;
                  }
                  const exportPayload = {
                    data: selectedData,
                  };
                  if (IS_TYPINGMIND_MAC_APP) setState(exportPayload);
                  else {
                    const date = new Date();
                    const text =
                      chatRuntimeContext.serverHostConfig?.displayBrand ===
                        "TypingMind" ||
                      chatRuntimeContext.serverHostConfig?.displayBrand ===
                        "Typing Mind"
                        ? "_typingmind"
                        : chatRuntimeContext.serverHostConfig?.subdomain
                          ? "_" + chatRuntimeContext.serverHostConfig?.subdomain
                          : "";
                    const filename = `${format(date, "yyyyMMdd_HHmmss")}${text}_export.zip`;
                    const zipBatchWriter = new ZipBatchWriter();
                    if (exportSelections.attachments) {
                      setProgressText(
                        CoreI18n._({
                          id: "HSySZo" /* Preparing attachments... */,
                        }),
                      );
                      for (const item of await getAllBlobIDs())
                        zipBatchWriter.queueFile(
                          `attachments/${item}.blob`,
                          async () => await getBlob(item),
                        );
                      const blobEntries = await collectBlobEntries(
                        exportPayload.data,
                      );
                      for (
                        let index = 0;
                        index < blobEntries.length;
                        index += 10
                      ) {
                        const length = blobEntries.length;
                        setProgressText(
                          CoreI18n._({
                            id: "EZadyq" /* Downloading synced files {batchStart}/{syncedAttachmentCount}... */,
                            values: {
                              batchStart: index,
                              syncedAttachmentCount: length,
                            },
                          }),
                        );
                        const sliced = blobEntries.slice(index, index + 10);
                        await Promise.all(
                          sliced.map(async (item) => {
                            if (!item.sync?.url) {
                              console.warn(
                                "Skipping synced attachment export because access URL is missing:",
                                item,
                              );
                              return;
                            }
                            try {
                              const presignedBlob = await fetchPresignedBlob(
                                item.sync.url,
                              );
                              const { localBlobID, metadata, blobPaths } = item;
                              for (const blobPath of blobPaths)
                                ObjectPathPatcher({
                                  object: exportPayload.data,
                                  path: blobPath,
                                  patch: () => ({
                                    metadata: {
                                      ...(metadata || {}),
                                      localBlobID,
                                    },
                                    sync: null,
                                  }),
                                });
                              zipBatchWriter.queueFile(
                                `attachments/${item.localBlobID}.blob`,
                                async () => presignedBlob,
                                {
                                  mimeType:
                                    item.metadata?.type ||
                                    "application/octet-stream",
                                },
                              );
                            } catch (error) {
                              console.warn(
                                "Skipping synced attachment export because download failed:",
                                item,
                                error,
                              );
                            }
                          }),
                        );
                      }
                    }
                    if (Array.isArray(exportPayload.data.chats)) {
                      const items = getItems(exportPayload.data.chats);
                      if (items.length > 1) {
                        exportPayload.data.chats = {
                          chunks: [],
                        };
                        items.forEach((item, index) => {
                          const chunk = `chunks/chats_part_${index + 1}.json`;
                          zipBatchWriter.queueFile(chunk, async () =>
                            JSON.stringify(item, null, 2),
                          );
                          exportPayload.data.chats.chunks.push(chunk);
                        });
                      }
                    }
                    zipBatchWriter.queueFile("data.json", async () =>
                      JSON.stringify(exportPayload, null, 2),
                    );
                    await zipBatchWriter.download({
                      filename,
                      onProgress: (progressEvent) => {
                        const { processed, total, percentage } = progressEvent;
                        if (progressEvent.phase === "processing") {
                          setProgressText(
                            CoreI18n._({
                              id: "C8nTYz" /* Preparing export files {processed}/{total}... */,
                              values: {
                                processed,
                                total,
                              },
                            }),
                          );
                        } else {
                          setProgressText(
                            CoreI18n._({
                              id: "9SHEAF" /* Building zip file {percentage}%... */,
                              values: {
                                percentage,
                              },
                            }),
                          );
                        }
                      },
                    });
                  }
                } catch (error) {
                  console.error(error);
                  setText(i18n._(somethingWentWrongMessage));
                } finally {
                  setProgressText("");
                  setIsProcessing(false);
                }
              }, 100);
            }}
            type="button"
            disabled={isProcessing}
          >
            <SaveDownloadIcon className="w-4 h-4 me-2" />
            <span>
              <Trans id="IFNYKF" /* Download File */ />
            </span>
          </SettingsSmallButton>
          {exportedData ? (
            <Stack mt="4">
              <RedBlock>
                <Trans
                  id="oyye2v" /* Click the button below to copy the exported data, then save it to a .json file. */
                />
              </RedBlock>
              <Stack mt="1">
                <ActionButton
                  data-element-id="settings-data-copy-button"
                  transition="colors"
                  padding="mini"
                  disabledCursor
                  onClick={() => {
                    navigator.clipboard.writeText(
                      stableStringify(exportedData, {
                        space: 2,
                      }),
                    );
                    setIsCopied(true);
                  }}
                >
                  {isCopied ? (
                    <span>
                      <Trans id="PiH3UR" /* Copied! */ />
                    </span>
                  ) : (
                    <span>
                      <Trans
                        id="CI0KMI" /* Copy export data to clipboard (JSON) */
                      />
                    </span>
                  )}
                </ActionButton>
              </Stack>
            </Stack>
          ) : null}
        </Stack>
      )}
      {downloadLinks.length ? (
        <div>
          <Heading level={3} weight="bold" tone="warning">
            <Trans
              id="MggrI5" /* The data is too large to export in one file. It will be split into multiple files. */
            />
          </Heading>
          <Stack as="ul" mt="2" space="2">
            {downloadLinks.map(({ url, fileName }, index) => (
              <li key={url}>
                <TextLink
                  data-element-id="settings-data-export-part-link"
                  data-element-key={fileName}
                  href={url}
                  download={fileName}
                  variant="link"
                  className="hover:text-blue-700"
                >
                  <Trans
                    id="Dr0LZI"
                    /* Part {0} */ values={{
                      0: index + 1,
                    }}
                  />
                </TextLink>
              </li>
            ))}
          </Stack>
        </div>
      ) : null}
      {showDeleteConfirmation ? (
        <Stack my="4">
          <Stack textSize="sm" tone="error" my="4">
            <Trans
              id="GQvvxI"
              /* This will delete all of your local data from this device, including your chat messages, pr... */ values={{
                DELETE_ALL_CONFIRM_TEXT: DELETE_ALL_CONFIRM_TEXT,
              }}
            />
          </Stack>
          <Stack my="2">
            <RaisedTextField
              data-element-id="settings-data-delete-confirm-input"
              type="text"
              placeholder={CoreI18n._({
                id: "lK8-TC" /* Type "{DELETE_ALL_CONFIRM_TEXT}" to confirm */,
                values: {
                  DELETE_ALL_CONFIRM_TEXT: DELETE_ALL_CONFIRM_TEXT,
                },
              })}
              value={confirmationText}
              onChange={(event) => setConfirmationText(event.target.value)}
            />
          </Stack>
          <SettingsDataDeleteConfirmButton
            data-element-id="settings-data-delete-confirm-button"
            type="button"
            onClick={async () => {
              await clearAllLocalData();
              window.location.reload();
            }}
            disabled={confirmationText !== DELETE_ALL_CONFIRM_TEXT}
          >
            <ButtonServerIcon />
            <span>
              <Trans id="lcqFCW" /* Delete everything */ />
            </span>
          </SettingsDataDeleteConfirmButton>
        </Stack>
      ) : null}
      {errorMessage && (
        <Box my="4" tone="error">
          {errorMessage}
        </Box>
      )}
      {onViewArchivedChats ? (
        <SettingsArchivedChatsViewButtonView
          onViewArchivedChats={onViewArchivedChats}
        />
      ) : null}
    </div>
  );
}
