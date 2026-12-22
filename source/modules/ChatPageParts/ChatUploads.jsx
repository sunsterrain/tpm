import { ChatUploadError } from "../ChatPage.jsx";
import { handleUrlBlob } from "../attachments/PresignedResourceFetch.jsx";
import { getBlobAsFile } from "../ChatStorage.jsx";
import { dataUrlToFile } from "../attachments/AttachmentContentBuilders.jsx";
import { handleTextFilename, uploadChatFile } from "../ChatUtilities.jsx";
import { AsyncPriorityQueue } from "../state/AsyncPriorityQueue.jsx";
export function createChatUploads() {
  return class ChatUploads {
    constructor({ chatID, uploadEndpoint }) {
      this.queue = new AsyncPriorityQueue({
        concurrency: 3,
      });
      this.chatID = chatID;
      this.pendingAttachmentSet = new Set();
      this.uploadProgressByAttachment = new Map();
      this.uploadControllers = new Map();
      this.onErrorCallback = null;
      this.onAttachmentUploadedCallback = null;
      this.onPendingCallback = null;
      this.onUploadFailedCallback = null;
      this.onProgressCallback = null;
      this.uploadEndpoint = uploadEndpoint;
    }
    addToPending(value) {
      this.pendingAttachmentSet.size || this.uploadProgressByAttachment.clear();
      this.pendingAttachmentSet.add(value.id);
      this.updateProgress({
        attachment: value,
        progress: 0,
      });
      this.onPendingCallback?.(this.pendingAttachmentSet);
    }
    updateProgress({
      attachment,
      progress,
      total = attachment.metadata?.size || 0,
    }) {
      let value = this.uploadProgressByAttachment.get(attachment.id);
      if (
        value?.total !== total ||
        Math.floor(100 * value.progress) !== Math.floor(100 * progress)
      ) {
        this.uploadProgressByAttachment.set(attachment.id, {
          progress,
          total,
        });
        this.onProgressCallback?.(new Map(this.uploadProgressByAttachment));
      }
    }
    removeFromPending(value, { completed = false } = {}) {
      if (completed)
        this.updateProgress({
          attachment: value,
          progress: 1,
          total: this.uploadProgressByAttachment.get(value.id)?.total,
        });
      else {
        this.uploadProgressByAttachment.delete(value.id);
        this.onProgressCallback?.(new Map(this.uploadProgressByAttachment));
      }
      this.pendingAttachmentSet.delete(value.id);
      this.onPendingCallback?.(this.pendingAttachmentSet);
    }
    cancelUpload(value) {
      let value2 = this.uploadControllers.get(value.id);
      if (value2) {
        value2.abort();
        this.uploadControllers.delete(value.id);
        this.removeFromPending(value);
      }
    }
    queueUpload(value, value2) {
      if (this.pendingAttachmentSet.has(value.id)) return;
      let abortController = new AbortController(),
        { signal } = abortController;
      this.uploadControllers.set(value.id, abortController);
      this.addToPending(value);
      this.queue.add(async () => {
        if (!signal.aborted)
          try {
            let { url, errorMessage, error, blobID } = await this.uploadFile(
              value,
              {
                ...value2,
                signal,
              },
            );
            if (signal.aborted) return;
            this.uploadControllers.delete(value.id);
            if (errorMessage) {
              this.onErrorCallback?.(errorMessage, error);
              this.onUploadFailedCallback?.({
                attachment: value,
                errorMessage,
                error,
              });
              this.removeFromPending(value);
              return;
            }
            this.onAttachmentUploadedCallback?.({
              attachment: value,
              url,
              blobID,
            });
            this.removeFromPending(value, {
              completed: true,
            });
          } catch (error) {
            if (signal.aborted) return;
            this.uploadControllers.delete(value.id);
            let text =
              error instanceof ChatUploadError
                ? `${value.metadata?.name} is not available on this device.`
                : "Unexpected upload error: " + error.message;
            this.onUploadFailedCallback?.({
              attachment: value,
              errorMessage: text,
            });
            this.onErrorCallback?.(text);
            this.removeFromPending(value);
            throw error;
          }
      });
    }
    async onUploaded(value) {
      this.onAttachmentUploadedCallback = value;
    }
    async onUploadFailed(value) {
      this.onUploadFailedCallback = value;
    }
    async onError(value) {
      this.onErrorCallback = value;
    }
    async onPendingAttachmentsChanged(value) {
      this.onPendingCallback = value;
    }
    onProgress(value) {
      this.onProgressCallback = value;
    }
    async uploadFile(value, { temporary, signal } = {}) {
      let handleTextFilenameResult;
      if (value.type === "tm_text_file")
        handleTextFilenameResult = handleTextFilename({
          text: value.text,
          filename: value.metadata.name + ".txt",
          type: value.metadata.type,
        });
      else if (value.metadata.base64) {
        let base64 = value.metadata.base64;
        handleTextFilenameResult = dataUrlToFile(base64, value.metadata?.name);
      } else if (value.metadata.localBlobID) {
        if (
          !(handleTextFilenameResult = await getBlobAsFile(
            value.metadata.localBlobID,
            value.metadata?.name,
          ))
        )
          throw new ChatUploadError();
      } else throw Error("Invalid attachment");
      if (signal?.aborted) throw Error("Upload aborted");
      this.updateProgress({
        attachment: value,
        progress: 0,
        total: handleTextFilenameResult.size,
      });
      let { blobURL, errorMessage, error, blobID } = await uploadChatFile({
        file: handleTextFilenameResult,
        chatID: this.chatID,
        uploadEndpoint: this.uploadEndpoint,
        temporary,
        signal,
        onProgress: (value2) => {
          signal?.aborted ||
            this.updateProgress({
              attachment: value,
              progress: Math.min(0.99, Math.max(0, value2)),
              total: handleTextFilenameResult.size,
            });
        },
      });
      return errorMessage
        ? {
            errorMessage,
            error,
          }
        : (signal?.aborted ||
            (await handleUrlBlob({
              url: blobURL,
              blob: handleTextFilenameResult,
            })),
          {
            url: blobURL,
            blobID,
          });
    }
    clearCallbacks() {
      this.onAttachmentUploadedCallback = null;
      this.onErrorCallback = null;
      this.onPendingCallback = null;
      this.onUploadFailedCallback = null;
      this.onProgressCallback = null;
    }
  };
}
