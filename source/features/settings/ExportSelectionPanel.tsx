import type { ChatRuntime } from "../chat/ChatRuntimeContext.tsx";
import { SettingsSmallButton } from "./ui/SettingsSmallButton.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import {
  exportSectionDataGroups,
  ZipBatchWriter,
  collectBlobEntries,
} from "./settingsPanelHelpers.ts";
import { IS_TYPINGMIND_MAC_APP } from "../../shared/utils/browser.ts";
import { format } from "date-fns";
import { getAllBlobIDs, getBlob } from "../../services/storage/ChatStorage.ts";
import { fetchPresignedBlob } from "../attachments/PresignedResourceFetch.ts";
import { ObjectPathPatcher } from "../../shared/utils/ObjectPathPatcher.ts";
import { splitIntoExportParts } from "./splitIntoExportParts.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { SaveDownloadIcon } from "../../shared/icons/libraryIcons.ts";
import { Trans } from "@lingui/react";
import type { Dispatch, SetStateAction } from "react";

interface ExportSelectionPanelProps {
  setIsProcessing: Dispatch<SetStateAction<boolean>>;
  setItems: (value: any[]) => void;
  setErrorMessage: Dispatch<SetStateAction<string>>;
  setProgressText: Dispatch<SetStateAction<string>>;
  countStoredData: () => any;
  exportSelections: Record<string, boolean>;
  setExportedData: (next: any) => void;
  chatRuntimeContext: ChatRuntime;
  i18n: any;
  isProcessing: boolean;
}

export function ExportSelectionPanel({
  setIsProcessing,
  setItems,
  setErrorMessage,
  setProgressText,
  countStoredData,
  exportSelections,
  setExportedData,
  chatRuntimeContext,
  i18n,
  isProcessing,
}: ExportSelectionPanelProps) {
  return (
    <SettingsSmallButton
      icon={<SaveDownloadIcon className="w-4 h-4 me-2" />}
      data-element-id="settings-data-download-button"
      onClick={() => {
        setIsProcessing(true);
        setItems([]);
        setErrorMessage("");
        setProgressText(
          CoreI18n._({
            id: "lWjDDe" /* Preparing export... */,
          }),
        );
        setTimeout(async () => {
          try {
            const storedCounts = await countStoredData();
            const selectedData: Record<string, any> = {};
            exportSectionDataGroups.forEach((exportSectionDataGroup) => {
              if (exportSelections[exportSectionDataGroup.section]) {
                exportSectionDataGroup.data.forEach((item) => {
                  selectedData[item] = storedCounts[item];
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
              setErrorMessage(
                CoreI18n._({
                  id: "Amd0C9" /* Nothing to export. */,
                }),
              );
              return;
            }
            const exportPayload: Record<string, any> = {
              data: selectedData,
            };
            if (IS_TYPINGMIND_MAC_APP) setExportedData(exportPayload);
            else {
              const date = new Date();
              const text =
                chatRuntimeContext.serverHostConfig?.displayBrand === "TypingMind" ||
                chatRuntimeContext.serverHostConfig?.displayBrand === "Typing Mind"
                  ? "_typingmind"
                  : chatRuntimeContext.serverHostConfig?.subdomain
                    ? "_" + chatRuntimeContext.serverHostConfig?.subdomain
                    : "";
              const filename = `${format(date, "yyyyMMdd_HHmmss")}${text}_export.zip`;
              const zipBatchWriter: any = new ZipBatchWriter();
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
                const blobEntries = await collectBlobEntries(exportPayload.data);
                for (let index = 0; index < blobEntries.length; index += 10) {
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
                  const blobBatch = blobEntries.slice(index, index + 10);
                  await Promise.all(
                    blobBatch.map(async (item) => {
                      if (!item.sync?.url) {
                        console.warn(
                          "Skipping synced attachment export because access URL is missing:",
                          item,
                        );
                        return;
                      }
                      try {
                        const presignedBlob = await fetchPresignedBlob(item.sync.url);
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
                            mimeType: item.metadata?.type || "application/octet-stream",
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
                const exportParts = splitIntoExportParts(exportPayload.data.chats);
                if (exportParts.length > 1) {
                  exportPayload.data.chats = {
                    chunks: [],
                  };
                  exportParts.forEach((item, index) => {
                    const chunk = `chunks/chats_part_${index + 1}.json`;
                    zipBatchWriter.queueFile(chunk, async () => JSON.stringify(item, null, 2));
                    exportPayload.data.chats.chunks.push(chunk);
                  });
                }
              }
              zipBatchWriter.queueFile("data.json", async () =>
                JSON.stringify(exportPayload, null, 2),
              );
              await zipBatchWriter.download({
                filename,
                onProgress: (progressEvent: any) => {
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
            setErrorMessage(i18n._(somethingWentWrongMessage));
          } finally {
            setProgressText("");
            setIsProcessing(false);
          }
        }, 100);
      }}
      type="button"
      disabled={isProcessing}
    >
      <Trans id="IFNYKF" /* Download File */ />
    </SettingsSmallButton>
  );
}
