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
    addToPending(e) {
      this.pendingAttachmentSet.size || this.uploadProgressByAttachment.clear();
      this.pendingAttachmentSet.add(e.id);
      this.updateProgress({
        attachment: e,
        progress: 0,
      });
      this.onPendingCallback?.(this.pendingAttachmentSet);
    }
    updateProgress({
      attachment,
      progress,
      total = attachment.metadata?.size || 0,
    }) {
      let a = this.uploadProgressByAttachment.get(attachment.id);
      if (
        a?.total !== total ||
        Math.floor(100 * a.progress) !== Math.floor(100 * progress)
      ) {
        this.uploadProgressByAttachment.set(attachment.id, {
          progress,
          total,
        });
        this.onProgressCallback?.(new Map(this.uploadProgressByAttachment));
      }
    }
    removeFromPending(e, { completed = false } = {}) {
      if (completed)
        this.updateProgress({
          attachment: e,
          progress: 1,
          total: this.uploadProgressByAttachment.get(e.id)?.total,
        });
      else {
        this.uploadProgressByAttachment.delete(e.id);
        this.onProgressCallback?.(new Map(this.uploadProgressByAttachment));
      }
      this.pendingAttachmentSet.delete(e.id);
      this.onPendingCallback?.(this.pendingAttachmentSet);
    }
    cancelUpload(e) {
      let t = this.uploadControllers.get(e.id);
      if (t) {
        t.abort();
        this.uploadControllers.delete(e.id);
        this.removeFromPending(e);
      }
    }
    queueUpload(e, t) {
      if (this.pendingAttachmentSet.has(e.id)) return;
      let abortController = new AbortController(),
        { signal } = abortController;
      this.uploadControllers.set(e.id, abortController);
      this.addToPending(e);
      this.queue.add(async () => {
        if (!signal.aborted)
          try {
            let { url, errorMessage, error, blobID } = await this.uploadFile(
              e,
              {
                ...t,
                signal,
              },
            );
            if (signal.aborted) return;
            this.uploadControllers.delete(e.id);
            if (errorMessage) {
              this.onErrorCallback?.(errorMessage, error);
              this.onUploadFailedCallback?.({
                attachment: e,
                errorMessage,
                error,
              });
              this.removeFromPending(e);
              return;
            }
            this.onAttachmentUploadedCallback?.({
              attachment: e,
              url,
              blobID,
            });
            this.removeFromPending(e, {
              completed: true,
            });
          } catch (error) {
            if (signal.aborted) return;
            this.uploadControllers.delete(e.id);
            let t =
              error instanceof ChatUploadError
                ? `${e.metadata?.name} is not available on this device.`
                : "Unexpected upload error: " + error.message;
            this.onUploadFailedCallback?.({
              attachment: e,
              errorMessage: t,
            });
            this.onErrorCallback?.(t);
            this.removeFromPending(e);
            throw error;
          }
      });
    }
    async onUploaded(e) {
      this.onAttachmentUploadedCallback = e;
    }
    async onUploadFailed(e) {
      this.onUploadFailedCallback = e;
    }
    async onError(e) {
      this.onErrorCallback = e;
    }
    async onPendingAttachmentsChanged(e) {
      this.onPendingCallback = e;
    }
    onProgress(e) {
      this.onProgressCallback = e;
    }
    async uploadFile(e, { temporary, signal } = {}) {
      let a;
      if ("tm_text_file" === e.type)
        a = handleTextFilename({
          text: e.text,
          filename: e.metadata.name + ".txt",
          type: e.metadata.type,
        });
      else if (e.metadata.base64) {
        let base64 = e.metadata.base64;
        a = dataUrlToFile(base64, e.metadata?.name);
      } else if (e.metadata.localBlobID) {
        if (
          !(a = await getBlobAsFile(e.metadata.localBlobID, e.metadata?.name))
        )
          throw new ChatUploadError();
      } else throw Error("Invalid attachment");
      if (signal?.aborted) throw Error("Upload aborted");
      this.updateProgress({
        attachment: e,
        progress: 0,
        total: a.size,
      });
      let { blobURL, errorMessage, error, blobID } = await uploadChatFile({
        file: a,
        chatID: this.chatID,
        uploadEndpoint: this.uploadEndpoint,
        temporary,
        signal,
        onProgress: (t) => {
          signal?.aborted ||
            this.updateProgress({
              attachment: e,
              progress: Math.min(0.99, Math.max(0, t)),
              total: a.size,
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
              blob: a,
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
