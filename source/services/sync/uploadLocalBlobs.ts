import { uploadChatFile } from "../../features/attachments/attachmentUploads.ts";
import { tryParseJson } from "../../shared/utils/data.ts";
import { getLocalStorage } from "../storage/Storage.ts";
import { chatStorage, getBlob, recordBlobUploadOnChat } from "../storage/ChatStorage.ts";
import PQueue from "p-queue";
import { captureException } from "@sentry/browser";
import { SyncUploadError, UnexpectedUploadError } from "./Session.ts";
import type { Chat } from "../../shared/types";
import type { Folder } from "../../shared/types";

/** A file kept on this device that still has to be uploaded, and the item it belongs to. */
interface LocalBlobUpload {
  localBlobID: string;
  source?: string;
  blobLocationDescription?: string;
  [key: string]: any;
}

export async function uploadLocalBlobs({
  eventEmitterRef,
  setFolderList,
}: {
  eventEmitterRef: { current: any };
  setFolderList: (nextStateOrUpdater: Folder[] | ((previousState: Folder[]) => Folder[])) => void;
}) {
  let uploadError;
  let total = 0;
  let uploaded = 0;
  let blobLocationDescription = "";
  try {
    const folderList = tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [];
    const items: LocalBlobUpload[] = [];
    await chatStorage.scanAllLocalBlobs(async (localBlob) => {
      items.push(localBlob);
    });
    const asyncPriorityQueue = new PQueue({
      concurrency: 2,
    });
    let maxUploadSize = Infinity;
    let isRateLimited = false;
    asyncPriorityQueue.on("error", (error) => {
      console.error("upload queue error:", error);
      captureException(error);
    });
    items.forEach((item) => {
      asyncPriorityQueue.add(async () => {
        try {
          const localBlobID = item.localBlobID;
          if (
            item.source === "blob_source_draft" ||
            (item.source === "blob_source_skill" && item.plugin?.skill?.sync?.blobID)
          )
            return;
          const blob = await getBlob(localBlobID);
          if (!blob) return;
          const file = new File([blob], item.metadata?.name || `file_${localBlobID}`, {
            type: blob.type,
          });
          if (!file.size) {
            console.warn("Found empty file, skip upload", item.metadata);
            return;
          }
          total += 1;
          const isTooLarge = file.size >= maxUploadSize;
          if (isRateLimited || isTooLarge) return;
          const { blobURL, error, errorMessage, blobID } = await uploadChatFile({
            file,
          });
          if (errorMessage) {
            if (error === "storage_limit_exceeded") {
              maxUploadSize = Math.min(maxUploadSize, file.size);
            } else if (error === "upload_rate_limited") {
              isRateLimited = true;
            }
            if (error) throw new SyncUploadError(errorMessage);
            throw new UnexpectedUploadError("Unexpected upload error: " + errorMessage);
          }
          uploaded += 1;
          if (item.source === "blob_source_chat") {
            const id = item.chat.id || item.chat.chatID;
            await chatStorage.bulkUpdateChatFields({
              [id]: (storedChat: Chat) => {
                const chat = {
                  ...storedChat,
                };
                if (
                  !recordBlobUploadOnChat({
                    chat,
                    localBlobID,
                    blobPath: item.path,
                    duplicateBlobPath: item.duplicatePath,
                    blobID,
                    blobURL,
                  })
                )
                  throw new SyncUploadError(
                    `Content not found for the blob source in plugin data, blobID: ${localBlobID}, chatID: ${id} `,
                  );
                chat.syncedAt = null;
                return chat;
              },
            });
            if (item.path[0] === "attachmentRegistry") {
              eventEmitterRef.current?.emit("syncChatAttachmentRegistryUpdated", id);
            }
          } else if (item.source === "blob_source_agent") {
            const agent = item.agent;
            const matchingTrainingFile = (agent.trainingFiles || []).find(
              (trainingFile: any) => trainingFile.metadata?.localBlobID === localBlobID,
            );
            if (!matchingTrainingFile)
              throw new SyncUploadError(
                "Training file not found for the blob source: " + localBlobID,
              );
            matchingTrainingFile.metadata.localBlobID = undefined;
            matchingTrainingFile.sync = {
              at: new Date(),
              blobID,
              url: blobURL,
            };
            agent.syncedAt = null;
            await chatStorage.bulkUpdateAgents({
              [agent.id]: agent,
            });
          } else if (item.source === "blob_source_project") {
            const projectFolder = folderList.find(
              (folder: Folder) => folder.id === item.project?.id,
            );
            const projectFile = (projectFolder?.settings?.files || []).find(
              (file: any) => file.metadata?.localBlobID === localBlobID,
            );
            if (!projectFile)
              throw new SyncUploadError("File not found for the blob source: " + localBlobID);
            projectFile.metadata.localBlobID = undefined;
            projectFile.sync = {
              at: new Date(),
              blobID,
              url: blobURL,
            };
            projectFolder.syncedAt = null;
            projectFolder.updatedAt = new Date();
            setFolderList(folderList);
          } else if (item.source === "blob_source_skill") {
            const uuid = item.plugin?.uuid;
            const skill = item.plugin?.skill;
            if (!uuid || !skill || skill.localBlobID !== localBlobID)
              throw new SyncUploadError(`Skill resource bundle not found for blob: ${localBlobID}`);
            await chatStorage.bulkUpdateInstalledPlugins({
              [uuid]: {
                skill: {
                  ...skill,
                  sync: {
                    at: new Date(),
                    blobID,
                    url: blobURL,
                  },
                },
                syncedAt: null,
              },
            });
          } else {
            captureException(Error("Unhandled blob source during sync upload"), {
              extra: {
                source: item.source,
                localBlobID,
                blobLocationDescription: item.blobLocationDescription,
              },
            });
            throw new SyncUploadError(
              `Unsupported blob source "${item.source}" — blob was uploaded but not linked.`,
            );
          }
        } catch (error) {
          uploadError = error;
          blobLocationDescription = item.blobLocationDescription!;
          if (!(error instanceof SyncUploadError)) {
            console.error("upload blob error", error);
            captureException(error, {
              extra: {
                source: "upload-blob-error",
              },
            });
          }
        }
      });
    });
    await asyncPriorityQueue.onIdle();
  } catch (error) {
    console.error("general upload blob error", error);
    uploadError = error;
  }
  return {
    pending: total - uploaded,
    total,
    uploaded,
    error: uploadError,
    blobLocationDescription,
  };
}
