import { ObjectPathPatcher } from "../../ui/ObjectPathPatcher.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import {
  message_nDSZq,
  exportSectionOptions,
  exportSectionDataGroups,
  ZipBatchWriter,
  collectBlobEntries,
  DELETE_ALL_CONFIRM_TEXT as e3,
  SettingsArchivedChatsViewButtonView,
} from "../../SettingsPanel.jsx";
import { fetchPresignedBlob } from "../../attachments/PresignedResourceFetch.jsx";
import { getAllBlobIDs, getBlob } from "../../ChatStorage.jsx";
import { IS_TYPINGMIND_MAC_APP } from "../../ChatUtilities.jsx";
import { readZipEntryAsString } from "../../ChatUtilities.jsx";
import {
  OpenInNewIcon,
  ImportIcon,
  ServerIcon,
  SaveDownloadIcon,
} from "../../icons/ReactIconsMediumPack.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { format } from "date-fns";
import sizeof from "object-sizeof";
import stableStringify from "fast-json-stable-stringify";
import { Heading } from "../../components/ui/Heading.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { ActionButton } from "../../components/ui/ActionButton.jsx";
import { LinkButton } from "../../components/ui/LinkButton.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { RedBlock } from "../../components/common/RedBlock.jsx";
import { TextLink } from "../../components/ui/TextLink.jsx";
import { Field } from "../../components/ui/Field.jsx";
import { Box } from "../../components/ui/Box.jsx";
import { Label } from "../../components/ui/Label.jsx";
export function SettingsDataCalculateButton({
  title,
  x: isDataCalculated,
  storedDataSummary,
  setFlag,
  refreshStoredData,
  p: isCalculating,
  setFlag2,
  eC: isProcessing,
  setFlag3,
  setText,
  onImportData,
  i18n,
  setFlag4,
  allowImportFromOpenAI,
  setFlag5,
  eb2: showOpenAIExportHelp,
  progressText,
  ef2: showExportSelections,
  exportSelections,
  setExportSelections,
  setItems,
  setText2,
  countStoredData,
  setState,
  d: chatRuntimeContext,
  exportedData,
  setFlag6,
  ek2: isCopied,
  downloadLinks,
  ec2: showDeleteConfirmation,
  confirmationText,
  setText3,
  clearAllLocalData,
  errorMessage,
  onViewArchivedChats,
}) {
  return (
    <div>
      {title ? (
        <Heading level={3} scale="xl" weight="bold" mb="4">
          {title}
        </Heading>
      ) : null}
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
        <LinkButton
          data-element-id="settings-data-calculate-button"
          onClick={() => {
            setFlag(true);
            setTimeout(() => {
              refreshStoredData();
            }, 500);
          }}
          weight="semibold"
          layout="inlineRow"
          gap="2"
          className="justify-start disabled:text-gray-500 disabled:hover:no-underline"
          disabled={isCalculating}
        >
          {isCalculating ? <LoadingSpinner /> : <span>→</span>}
          <span>
            <Trans id="k4hw1m" /* Click to calculate your data usage */ />
          </span>
        </LinkButton>
      )}
      <Row my="4" wrapItems gap="2">
        <ActionButton
          data-element-id="settings-data-export-button"
          onClick={() => setFlag2((wasOpen) => !wasOpen)}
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
            const element = document.createElement("input");
            element.type = "file";
            element.accept = ["application/json", "application/zip"];
            element.onchange = async (event) => {
              const attachmentsFile = event.target.files[0];
              if (attachmentsFile) {
                setFlag3(true);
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
                      setText(i18n._(message_nDSZq));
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
                        setText(i18n._(message_nDSZq));
                      } finally {
                        setFlag3(false);
                      }
                    };
                    fileReader.readAsText(attachmentsFile);
                    return;
                  }
                } catch (error) {
                  console.error(error);
                  setText(i18n._(message_nDSZq));
                } finally {
                  setFlag3(false);
                }
              }
            };
            element.click();
          }}
          transition="colors"
          padding="mini"
          disabledCursor
          disabled={isProcessing}
        >
          <ImportIcon className="w-4 h-4 me-2" />
          <span>
            <Trans id="l3s5ri" /* Import */ />
          </span>
        </ActionButton>
        <Button
          data-element-id="settings-data-delete-all-button"
          type="button"
          onClick={() => setFlag4(true)}
          rounded="md"
          weight="medium"
          layout="inlineRow"
          focusRing
          transition="colors"
          scale="sm"
          padding="mini"
          border
          disabledCursor
          tone="white"
          line="transparent"
          shadow="sm"
          disabledFill="gray"
          className="bg-orange-600 hover:bg-orange-700 focus:ring-orange-500"
          disabled={isProcessing}
        >
          <ServerIcon className="w-4 h-4 me-2" />
          <span>
            <Trans id="mP_ptm" /* Delete All Local Data */ />
          </span>
        </Button>
        {allowImportFromOpenAI ? (
          <Row fullWidth gap="2" wrapItems>
            <ActionButton
              data-element-id="settings-data-import-openai-button"
              type="button"
              onClick={() => {
                const element = document.createElement("input");
                element.type = "file";
                element.accept = "application/json";
                element.onchange = (event) => {
                  const file = event.target.files[0];
                  if (!file) return;
                  setFlag3(true);
                  setText("");
                  const fileReader = new FileReader();
                  fileReader.onload = (event) => {
                    const targetResult = event.target.result;
                    try {
                      const parsed = JSON.parse(targetResult);
                      const { failedChats, validChats } = ((items) => {
                        if (!items?.length)
                          throw Error("Invalid or empty data");
                        const mapped = items.map((item) => {
                          try {
                            const messages = [];
                            let error = item.mapping[item.current_node];
                            do {
                              const role = error.message.author.role;
                              const content = error.message.content;
                              const joined = content?.parts
                                ?.filter(Boolean)
                                .join("\n");
                              if (
                                ["user", "assistant"].includes(role) &&
                                joined
                              ) {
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
                              updatedAt: new Date(
                                1e3 * (item.update_time || item.create_time),
                              ),
                              messages,
                            };
                          } catch (error) {
                            console.error(
                              "import from openai failed:",
                              error,
                              item,
                            );
                            return {
                              failed: true,
                              item,
                            };
                          }
                        });
                        return {
                          failedChats: mapped
                            .filter((item) => item.failed)
                            .map((item) => item.item),
                          validChats: mapped.filter((item) => !item.failed),
                        };
                      })(parsed);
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
                      setText(i18n._(message_nDSZq));
                    } finally {
                      setFlag3(false);
                    }
                  };
                  fileReader.readAsText(file);
                };
                element.click();
              }}
              transition="colors"
              padding="mini"
              wrap="nowrap"
              disabledCursor
              disabled={isProcessing}
            >
              <ImportIcon className="w-4 h-4 me-2" />
              <span>
                <Trans id="-wwQdk" /* Import From OpenAI */ />
              </span>
            </ActionButton>
            <Button
              data-element-id="settings-data-openai-guide-button"
              onClick={() => setFlag5((wasOpen) => !wasOpen)}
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
          <WrappingRow mt="2" align="center" gapX="6" gapY="2">
            <img src="/assets/openai-guide/1.png" width={3136} height={1764} />
            <img src="/assets/openai-guide/2.png" width={3136} height={1764} />
            <img src="/assets/openai-guide/3.png" width={3136} height={1764} />
          </WrappingRow>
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
          <ResponsiveGrid
            columns={{
              base: 1,
              xs: 2,
            }}
            gapX={6}
            gapY={2}
            mt="2"
            fullWidth
          >
            {exportSectionOptions.map((exportSectionOption) => (
              <Label
                layout="row"
                align="center"
                spaceX="2"
                key={exportSectionOption.id}
              >
                <Field
                  data-element-id="settings-data-export-option-checkbox"
                  data-element-key={exportSectionOption.id}
                  type="checkbox"
                  check="blue"
                  disabledCursor="default"
                  className="disabled:bg-gray-400 disabled:hover:bg-gray-400"
                  checked={exportSelections[exportSectionOption.id] ?? false}
                  onChange={() => {
                    let id;
                    id = exportSectionOption.id;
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
          </ResponsiveGrid>
          <ActionButton
            data-element-id="settings-data-download-button"
            onClick={() => {
              setFlag3(true);
              setItems([]);
              setText("");
              setText2(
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
                      for (const item of (setText2(
                        CoreI18n._({
                          id: "HSySZo" /* Preparing attachments... */,
                        }),
                      ),
                      await getAllBlobIDs()))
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
                        setText2(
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
                      const items = ((
                        itemsToChunk,
                        { chunkSize = 500, maxJSONSize = 0x6400000 } = {},
                      ) => {
                        if (
                          !Array.isArray(itemsToChunk) ||
                          itemsToChunk.length === 0
                        )
                          return itemsToChunk;
                        const chunks = [];
                        let number = 0;
                        for (; number < itemsToChunk.length; ) {
                          let endIndex = Math.min(
                            number + chunkSize,
                            itemsToChunk.length,
                          );
                          let sliced = itemsToChunk.slice(number, endIndex);
                          let maxJSONSize2 = sizeof(sliced);
                          for (
                            ;
                            maxJSONSize2 > maxJSONSize && sliced.length > 1;

                          ) {
                            endIndex = number + Math.floor(sliced.length / 2);
                            sliced = itemsToChunk.slice(number, endIndex);
                            maxJSONSize2 = sizeof(sliced);
                          }
                          if (
                            maxJSONSize2 > maxJSONSize &&
                            sliced.length === 1
                          ) {
                            console.warn(
                              `Single item at index ${number} exceeds size limit (${maxJSONSize2} bytes)`,
                            );
                          }
                          chunks.push(sliced);
                          number = endIndex;
                        }
                        return chunks;
                      })(exportPayload.data.chats);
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
                          setText2(
                            CoreI18n._({
                              id: "C8nTYz" /* Preparing export files {processed}/{total}... */,
                              values: {
                                processed,
                                total,
                              },
                            }),
                          );
                        } else {
                          setText2(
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
                  setText(i18n._(message_nDSZq));
                } finally {
                  setText2("");
                  setFlag3(false);
                }
              }, 100);
            }}
            type="button"
            transition="colors"
            padding="mini"
            disabledCursor
            className="mt-3"
            disabled={isProcessing}
          >
            <SaveDownloadIcon className="w-4 h-4 me-2" />
            <span>
              <Trans id="IFNYKF" /* Download File */ />
            </span>
          </ActionButton>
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
                    setFlag6(true);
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
                DELETE_ALL_CONFIRM_TEXT: e3,
              }}
            />
          </Stack>
          <Stack my="2">
            <Field
              data-element-id="settings-data-delete-confirm-input"
              type="text"
              variant="raisedLight"
              scale="field"
              rounded="md"
              layout="none"
              placeholder={CoreI18n._({
                id: "lK8-TC" /* Type "{DELETE_ALL_CONFIRM_TEXT}" to confirm */,
                values: {
                  DELETE_ALL_CONFIRM_TEXT: e3,
                },
              })}
              value={confirmationText}
              onChange={(event) => setText3(event.target.value)}
            />
          </Stack>
          <ActionButton
            data-element-id="settings-data-delete-confirm-button"
            type="button"
            onClick={async () => {
              await clearAllLocalData();
              window.location.reload();
            }}
            variant="danger"
            transition="colors"
            padding="mini"
            disabledCursor
            disabled={confirmationText !== e3}
          >
            <ServerIcon className="w-4 h-4 me-2" />
            <span>
              <Trans id="lcqFCW" /* Delete everything */ />
            </span>
          </ActionButton>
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
