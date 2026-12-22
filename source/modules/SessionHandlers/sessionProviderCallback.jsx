import { tryParseJson, uploadChatFile } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
import {
  chatStorage,
  getBlob,
  recordBlobUploadOnChat,
} from "../ChatStorage.jsx";
import PQueue from "p-queue";
import { captureException } from "@sentry/browser";
import { SyncUploadError, UnexpectedUploadError } from "../Session.jsx";
export async function sessionProviderCallback({ ref6, setFolderList }) {
  let value10,
    number = 0,
    number2 = 0,
    text4 = "";
  try {
    let folderList2 =
        tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [],
      items = [];
    await chatStorage.scanAllLocalBlobs(async (value11) => {
      items.push(value11);
    });
    let asyncPriorityQueue = new PQueue({
        concurrency: 2,
      }),
      number3 = 1 / 0,
      flag2 = false;
    asyncPriorityQueue.on("error", (value11) => {
      console.error("upload queue error:", value11);
      captureException(value11);
    });
    items.forEach((item) => {
      asyncPriorityQueue.add(async () => {
        try {
          let localBlobID = item.localBlobID;
          if (
            item.source === "blob_source_draft" ||
            (item.source === "blob_source_skill" &&
              item.plugin?.skill?.sync?.blobID)
          )
            return;
          let blob = await getBlob(localBlobID);
          if (!blob) return;
          let file = new File(
            [blob],
            item.metadata?.name || `file_${localBlobID}`,
            {
              type: blob.type,
            },
          );
          if (!file.size)
            return void console.warn(
              "Found empty file, skip upload",
              item.metadata,
            );
          number += 1;
          let matches = file.size >= number3;
          if (flag2 || matches) return;
          let { blobURL, error, errorMessage, blobID } = await uploadChatFile({
            file: file,
          });
          if (errorMessage) {
            error === "storage_limit_exceeded"
              ? (number3 = Math.min(number3, file.size))
              : error === "upload_rate_limited" && (flag2 = true);
            if (error) throw new SyncUploadError(errorMessage);
            throw new UnexpectedUploadError(
              "Unexpected upload error: " + errorMessage,
            );
          }
          number2 += 1;
          if (item.source === "blob_source_chat") {
            let id = item.chat.id || item.chat.chatID;
            await chatStorage.bulkUpdateChatFields({
              [id]: (value11) => {
                let result = {
                  ...value11,
                };
                if (
                  !recordBlobUploadOnChat({
                    chat: result,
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
                result.syncedAt = null;
                return result;
              },
            });
            item.path[0] === "attachmentRegistry" &&
              ref6.current?.emit("syncChatAttachmentRegistryUpdated", id);
          } else if (item.source === "blob_source_agent") {
            let agent = item.agent,
              found = (agent.trainingFiles || []).find(
                (item2) => item2.metadata?.localBlobID === localBlobID,
              );
            if (!found)
              throw new SyncUploadError(
                "Training file not found for the blob source: " + localBlobID,
              );
            found.metadata.localBlobID = undefined;
            found.sync = {
              at: new Date(),
              blobID,
              url: blobURL,
            };
            agent.syncedAt = null;
            await chatStorage.bulkUpdateAgents({
              [agent.id]: agent,
            });
          } else if (item.source === "blob_source_project") {
            let found = folderList2.find(
                (item2) => item2.id === item.project?.id,
              ),
              found2 = (found?.settings?.files || []).find(
                (item2) => item2.metadata?.localBlobID === localBlobID,
              );
            if (!found2)
              throw new SyncUploadError(
                "File not found for the blob source: " + localBlobID,
              );
            found2.metadata.localBlobID = undefined;
            found2.sync = {
              at: new Date(),
              blobID,
              url: blobURL,
            };
            found.syncedAt = null;
            found.updatedAt = new Date();
            setFolderList(folderList2);
          } else if (item.source === "blob_source_skill") {
            let uuid = item.plugin?.uuid,
              skill = item.plugin?.skill;
            if (!uuid || !skill || skill.localBlobID !== localBlobID)
              throw new SyncUploadError(
                `Skill resource bundle not found for blob: ${localBlobID}`,
              );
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
            captureException(
              Error("Unhandled blob source during sync upload"),
              {
                extra: {
                  source: item.source,
                  localBlobID,
                  blobLocationDescription: item.blobLocationDescription,
                },
              },
            );
            throw new SyncUploadError(
              `Unsupported blob source "${item.source}" — blob was uploaded but not linked.`,
            );
          }
        } catch (error) {
          value10 = error;
          text4 = item.blobLocationDescription;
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
    value10 = error;
  }
  return {
    pending: number - number2,
    total: number,
    uploaded: number2,
    error: value10,
    blobLocationDescription: text4,
  };
}
