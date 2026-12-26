import type { Attachment } from "../../../shared/types";
import { cacheUploadedBlob } from "../../attachments/PresignedResourceFetch.ts";
import { getBlobAsFile } from "../../../services/storage/ChatStorage.ts";
import { dataUrlToFile } from "../../attachments/AttachmentContentBuilders.ts";
import { createTextFile } from "../../../shared/utils/files.ts";
import { uploadChatFile } from "../../attachments/attachmentUploads.ts";
import PQueue from "p-queue";

class ChatUploadError extends Error {}

export class ChatUploads {
  declare chatID: string;
  declare onAttachmentUploadedCallback: any;
  declare onErrorCallback: any;
  declare onPendingCallback: any;
  declare onProgressCallback: any;
  declare onUploadFailedCallback: any;
  declare pendingAttachmentSet: any;
  declare queue: any;
  declare uploadControllers: any;
  declare uploadEndpoint: any;
  declare uploadProgressByAttachment: any;

  constructor({
    chatID,
    uploadEndpoint,
  }: {
    chatID: string;
    uploadEndpoint?: (...args: any[]) => any;
  }) {
    this.queue = new PQueue({
      concurrency: 3,
    });
    this.chatID = chatID;
    this.pendingAttachmentSet = new Set<any>();
    this.uploadProgressByAttachment = new Map<any, any>();
    this.uploadControllers = new Map<any, any>();
    this.onErrorCallback = null;
    this.onAttachmentUploadedCallback = null;
    this.onPendingCallback = null;
    this.onUploadFailedCallback = null;
    this.onProgressCallback = null;
    this.uploadEndpoint = uploadEndpoint;
  }
  addToPending(attachment: Attachment) {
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
  }: {
    attachment: Attachment;
    progress: number;
    total?: number;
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
  removeFromPending(attachment: Attachment, { completed = false }: { completed?: boolean } = {}) {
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
  cancelUpload(attachment: Attachment) {
    const uploadController = this.uploadControllers.get(attachment.id);
    if (uploadController) {
      uploadController.abort();
      this.uploadControllers.delete(attachment.id);
      this.removeFromPending(attachment);
    }
  }
  queueUpload(attachment: Attachment, options: Record<string, any>) {
    if (this.pendingAttachmentSet.has(attachment.id)) return;
    const abortController = new AbortController();
    const { signal } = abortController;
    this.uploadControllers.set(attachment.id, abortController);
    this.addToPending(attachment);
    this.queue.add(async () => {
      if (!signal.aborted) {
        try {
          const { url, errorMessage, error, blobID } = await this.uploadFile(attachment, {
            ...options,
            signal,
          });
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
        } catch (error: any) {
          if (signal.aborted) return;
          this.uploadControllers.delete(attachment.id);
          const errorMessage =
            error instanceof ChatUploadError
              ? `${attachment.metadata?.name} is not available on this device.`
              : "Unexpected upload error: " + error.message;
          this.onUploadFailedCallback?.({
            attachment,
            errorMessage,
          });
          this.onErrorCallback?.(errorMessage);
          this.removeFromPending(attachment);
          throw error;
        }
      }
    });
  }
  async onUploaded(onAttachmentUploadedCallback: (...args: any[]) => any) {
    this.onAttachmentUploadedCallback = onAttachmentUploadedCallback;
  }
  async onUploadFailed(onUploadFailedCallback: (...args: any[]) => any) {
    this.onUploadFailedCallback = onUploadFailedCallback;
  }
  async onError(onErrorCallback: (...args: any[]) => any) {
    this.onErrorCallback = onErrorCallback;
  }
  async onPendingAttachmentsChanged(onPendingCallback: (...args: any[]) => any) {
    this.onPendingCallback = onPendingCallback;
  }
  onProgress(onProgressCallback: (...args: any[]) => any) {
    this.onProgressCallback = onProgressCallback;
  }
  async uploadFile(
    attachment: Attachment,
    { temporary, signal }: { temporary?: any; signal?: AbortSignal } = {},
  ) {
    let blob;
    if (attachment.type === "tm_text_file")
      blob = createTextFile({
        text: attachment.text,
        filename: attachment.metadata!.name + ".txt",
        type: attachment.metadata!.type,
      });
    else if (attachment.metadata!.base64) {
      const base64 = attachment.metadata!.base64;
      blob = dataUrlToFile(base64, attachment.metadata?.name);
    } else if (attachment.metadata!.localBlobID) {
      blob = await getBlobAsFile(attachment.metadata!.localBlobID, attachment.metadata?.name);
      if (!blob) throw new ChatUploadError();
    } else throw Error("Invalid attachment");
    if (signal?.aborted) throw Error("Upload aborted");
    this.updateProgress({
      attachment,
      progress: 0,
      total: blob.size,
    });
    const { blobURL, errorMessage, error, blobID } = await uploadChatFile({
      file: blob,
      chatID: this.chatID,
      uploadEndpoint: this.uploadEndpoint,
      temporary,
      signal,
      onProgress: (fraction: any) => {
        if (!signal?.aborted) {
          this.updateProgress({
            attachment,
            progress: Math.min(0.99, Math.max(0, fraction)),
            total: blob.size,
          });
        }
      },
    });
    if (errorMessage) {
      return {
        errorMessage,
        error,
      };
    }
    if (!signal?.aborted) {
      await cacheUploadedBlob({
        url: blobURL,
        blob,
      });
    }
    return {
      url: blobURL,
      blobID,
    };
  }
  clearCallbacks() {
    this.onAttachmentUploadedCallback = null;
    this.onErrorCallback = null;
    this.onPendingCallback = null;
    this.onUploadFailedCallback = null;
    this.onProgressCallback = null;
  }
}
