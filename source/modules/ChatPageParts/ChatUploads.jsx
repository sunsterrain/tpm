import { ChatUploadError } from "../ChatPage.jsx";
import { handleUrlBlob } from "../attachments/PresignedResourceFetch.jsx";
import { getBlobAsFile } from "../ChatStorage.jsx";
import { dataUrlToFile } from "../attachments/AttachmentContentBuilders.jsx";
import { handleTextFilename, uploadChatFile } from "../ChatUtilities.jsx";
import PQueue from "p-queue";
export function createChatUploads() {
  return class ChatUploads {
    constructor({ chatID, uploadEndpoint }) {
      this.queue = new PQueue({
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
    addToPending(attachment) {
      if (!this.pendingAttachmentSet.size) {
        this.uploadProgressByAttachment.clear();
      }
      this.pendingAttachmentSet.add(attachment.id);
      this.updateProgress({
        attachment,
        progress: 0,
      });
      this.onPendingCallback?.(this.pendingAttachmentSet);
    }
    updateProgress({
      attachment,
      progress,
      total = attachment.metadata?.size || 0,
    }) {
      const uploadProgress = this.uploadProgressByAttachment.get(attachment.id);
      if (
        uploadProgress?.total !== total ||
        Math.floor(100 * uploadProgress.progress) !== Math.floor(100 * progress)
      ) {
        this.uploadProgressByAttachment.set(attachment.id, {
          progress,
          total,
        });
        this.onProgressCallback?.(new Map(this.uploadProgressByAttachment));
      }
    }
    removeFromPending(attachment, { completed = false } = {}) {
      if (completed)
        this.updateProgress({
          attachment,
          progress: 1,
          total: this.uploadProgressByAttachment.get(attachment.id)?.total,
        });
      else {
        this.uploadProgressByAttachment.delete(attachment.id);
        this.onProgressCallback?.(new Map(this.uploadProgressByAttachment));
      }
      this.pendingAttachmentSet.delete(attachment.id);
      this.onPendingCallback?.(this.pendingAttachmentSet);
    }
    cancelUpload(attachment) {
      const uploadController = this.uploadControllers.get(attachment.id);
      if (uploadController) {
        uploadController.abort();
        this.uploadControllers.delete(attachment.id);
        this.removeFromPending(attachment);
      }
    }
    queueUpload(attachment, options) {
      if (this.pendingAttachmentSet.has(attachment.id)) return;
      const abortController = new AbortController();
      const { signal } = abortController;
      this.uploadControllers.set(attachment.id, abortController);
      this.addToPending(attachment);
      this.queue.add(async () => {
        if (!signal.aborted) {
          try {
            const { url, errorMessage, error, blobID } = await this.uploadFile(
              attachment,
              {
                ...options,
                signal,
              },
            );
            if (signal.aborted) return;
            this.uploadControllers.delete(attachment.id);
            if (errorMessage) {
              this.onErrorCallback?.(errorMessage, error);
              this.onUploadFailedCallback?.({
                attachment,
                errorMessage,
                error,
              });
              this.removeFromPending(attachment);
              return;
            }
            this.onAttachmentUploadedCallback?.({
              attachment,
              url,
              blobID,
            });
            this.removeFromPending(attachment, {
              completed: true,
            });
          } catch (error) {
            if (signal.aborted) return;
            this.uploadControllers.delete(attachment.id);
            const text =
              error instanceof ChatUploadError
                ? `${attachment.metadata?.name} is not available on this device.`
                : "Unexpected upload error: " + error.message;
            this.onUploadFailedCallback?.({
              attachment,
              errorMessage: text,
            });
            this.onErrorCallback?.(text);
            this.removeFromPending(attachment);
            throw error;
          }
        }
      });
    }
    async onUploaded(onAttachmentUploadedCallback) {
      this.onAttachmentUploadedCallback = onAttachmentUploadedCallback;
    }
    async onUploadFailed(onUploadFailedCallback) {
      this.onUploadFailedCallback = onUploadFailedCallback;
    }
    async onError(onErrorCallback) {
      this.onErrorCallback = onErrorCallback;
    }
    async onPendingAttachmentsChanged(onPendingCallback) {
      this.onPendingCallback = onPendingCallback;
    }
    onProgress(onProgressCallback) {
      this.onProgressCallback = onProgressCallback;
    }
    async uploadFile(attachment, { temporary, signal } = {}) {
      let handleTextFilenameResult;
      if (attachment.type === "tm_text_file")
        handleTextFilenameResult = handleTextFilename({
          text: attachment.text,
          filename: attachment.metadata.name + ".txt",
          type: attachment.metadata.type,
        });
      else if (attachment.metadata.base64) {
        const base64 = attachment.metadata.base64;
        handleTextFilenameResult = dataUrlToFile(
          base64,
          attachment.metadata?.name,
        );
      } else if (attachment.metadata.localBlobID) {
        handleTextFilenameResult = await getBlobAsFile(
          attachment.metadata.localBlobID,
          attachment.metadata?.name,
        );
        if (!handleTextFilenameResult) throw new ChatUploadError();
      } else throw Error("Invalid attachment");
      if (signal?.aborted) throw Error("Upload aborted");
      this.updateProgress({
        attachment,
        progress: 0,
        total: handleTextFilenameResult.size,
      });
      const { blobURL, errorMessage, error, blobID } = await uploadChatFile({
        file: handleTextFilenameResult,
        chatID: this.chatID,
        uploadEndpoint: this.uploadEndpoint,
        temporary,
        signal,
        onProgress: (fraction) => {
          if (!signal?.aborted) {
            this.updateProgress({
              attachment,
              progress: Math.min(0.99, Math.max(0, fraction)),
              total: handleTextFilenameResult.size,
            });
          }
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
