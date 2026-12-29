import type { BlobStorageController } from "./generatorTypes.ts";
import type { Attachment, Message, ToolCall } from "../../../shared/types";
import { MODEL_RESPONSE_STREAM_DELTA_VERSION, BLOB_CACHE } from "./ModelResponse.ts";
import { collectLocalBlobAttachments } from "../../../services/storage/chatStorageHelpers.ts";
import { EventStreamParser } from "../../../services/api/EventStreamParser.ts";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { createModelResponseStreamDecoder } from "./createModelResponseStreamDecoder.ts";
import EventEmitter from "eventemitter3";
import { v4 as uuidv4 } from "uuid";

export class RemoteModelResponseGenerator extends EventEmitter {
  declare abortController: AbortController;
  declare blobStorageController: BlobStorageController;
  declare blobUploader: any;
  declare canQueueDuringGeneration: boolean;
  declare closed: any;
  declare getChatAttachmentRegistry: (...args: any[]) => any;
  declare getClientPluginCredentials: any;
  declare getClientPluginSettings: (...args: any[]) => any;
  declare getClientPluginsData: (...args: any[]) => any;
  declare id: string;
  declare lastIncompleteMessage: any;
  declare metadata: Record<string, any>;
  declare pendingRestart: any;
  declare saveChatAttachments: (...args: any[]) => any;
  declare stateful: any;

  constructor({
    id,
    metadata = {},
    getClientPluginSettings,
    getClientPluginCredentials,
    getClientPluginsData,
    blobUploader,
    blobStorageController,
    getChatAttachmentRegistry,
    saveChatAttachments,
  }: any) {
    super();
    this.id = id;
    this.metadata = metadata;
    this.stateful = false;
    this.canQueueDuringGeneration = false;
    this.closed = false;
    this.getChatAttachmentRegistry = getChatAttachmentRegistry;
    this.saveChatAttachments = saveChatAttachments;
    this.getClientPluginsData = getClientPluginsData;
    this.getClientPluginSettings = getClientPluginSettings;
    this.getClientPluginCredentials = getClientPluginCredentials;
    this.blobUploader = blobUploader;
    this.blobStorageController = blobStorageController;
    this.abortController = new AbortController();
    this.lastIncompleteMessage = null;
    this.pendingRestart = false;
  }
  getID = () => this.id;
  getMetadata = () => this.metadata;
  isClosed = () => this.closed;
  async run(request: any): Promise<any> {
    let isRestarting = false;
    try {
      let continuationToken: any;
      let error;
      const historyMessages = [...(request.historyMessages || [])];
      let queuedMessages = request.queuedMessages || [];
      let isStreamComplete = false;
      const pendingSaves: any[] = [];
      const clientPluginSettings = await this.getClientPluginSettings?.();
      const clientPluginCredentials = await this.getClientPluginCredentials?.();
      const clientPluginsData = await this.getClientPluginsData?.();
      const clientAttachmentRegistry = (await this.getChatAttachmentRegistry?.()) || {};
      const clientBlobData = await this._prepareBlobData({
        messages: request.historyMessages,
        attachmentRegistry: clientAttachmentRegistry,
      });
      this.emit("started");
      const requestBody = {
        ...request,
        id: this.id,
        metadata: this.metadata,
        clientPluginSettings,
        clientPluginCredentials,
        clientPluginsData,
        clientAttachmentRegistry,
        clientBlobData,
        clientTimezoneOffset: new Date().getTimezoneOffset(),
        streamTextDeltaVersion: MODEL_RESPONSE_STREAM_DELTA_VERSION,
      };
      const response = await fetch("/api/hosted/model_response", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
        signal: this.abortController.signal,
      });
      if (!response.ok) {
        if (response.status === 401) {
          this.emit("error", {
            code: "unauthorized",
            message: "Unauthorized.",
          });
          return;
        }
        try {
          const responseData = await response.clone().json();
          if (responseData?.userMessage) {
            this.emit("error", {
              code: responseData.code || "bad_request",
              message: responseData.userMessage,
            });
          } else {
            this.emit("error", {
              code: "internal",
              message: "Unhandled error: " + JSON.stringify(responseData),
            });
          }
        } catch (error: any) {
          const errorText = await response.clone().text();
          this.emit("error", {
            code: "internal",
            message: "Request error: " + errorText,
          });
        }
        return;
      }
      const eventStreamParser = new EventStreamParser({
        response,
        signal: this.abortController.signal,
      });
      let isConnectionAborted = false;
      const modelResponseStreamDecoder = createModelResponseStreamDecoder();
      eventStreamParser.on("data", (dataEvent) => {
        if (dataEvent.event === "ping") return;
        const decodedEvent = modelResponseStreamDecoder(dataEvent);
        if (decodedEvent.event === "saveChatAttachments") {
          pendingSaves.push(
            Promise.resolve(this.saveChatAttachments?.(decodedEvent.data)).catch((error) => {
              console.error("Failed to save chat attachments", error);
              toast.error(
                i18n._({
                  id: "wHEEup" /* Unable to save the files from this response. */,
                }),
              );
            }),
          );
          return;
        }
        if (decodedEvent.event) {
          if (decodedEvent.event === "messagesAdded") {
            historyMessages.push(...decodedEvent.data);
          }
          if (decodedEvent.event === "queuedMessagesChanged") {
            queuedMessages = decodedEvent.data;
          }
          if (decodedEvent.event === "continuationRequired") {
            if (!decodedEvent.data?.continuationToken)
              throw Error("Missing response continuation token.");
            continuationToken = decodedEvent.data.continuationToken;
            return;
          }
          if (decodedEvent.event === "closed") {
            isStreamComplete = true;
          }
          if (
            (decodedEvent.event === "closed" || decodedEvent.event === "finished") &&
            continuationToken
          )
            return;
          if (decodedEvent.event === "streamTextChunk") {
            if (decodedEvent.data === null && this.lastIncompleteMessage === null) return;
            this.lastIncompleteMessage = decodedEvent.data;
          }
          if (decodedEvent.event === "backgroundModeStateChanged") {
            this.stateful = true;
          }
          if (decodedEvent.event === "background_poll_timeout") {
            this.pendingRestart = true;
            setTimeout(() => {
              this.pendingRestart = false;
              this.run({
                restore: true,
              });
            }, 6000);
          }
          if (decodedEvent.event === "closed" && this.pendingRestart) return;
          const hasReceivedAssistantReply =
            decodedEvent.event === "messagesAdded" &&
            this.lastIncompleteMessage &&
            decodedEvent.data.some((item: any) => item.role === "assistant");
          if (hasReceivedAssistantReply) {
            this.lastIncompleteMessage = null;
          }
          this.emit(decodedEvent.event, decodedEvent.data);
          if (hasReceivedAssistantReply) {
            this.emit("streamTextChunk", null);
          }
        } else
          console.error(
            "Unknown item type",
            decodedEvent && typeof decodedEvent == "object"
              ? Object.keys(decodedEvent)
              : typeof decodedEvent,
          );
      });
      eventStreamParser.on("aborted", () => {
        isConnectionAborted = true;
      });
      eventStreamParser.on("error", (streamError) => {
        error = streamError;
        captureException(error, {
          extra: {
            source: "Parse RemoteModelResponseGenerator stream",
          },
        });
      });
      await eventStreamParser.process();
      if (this.pendingRestart) return;
      if (error) throw error;
      if (continuationToken) {
        await Promise.all(pendingSaves);
        if (this.abortController.signal.aborted || isConnectionAborted) return;
        if (!isStreamComplete)
          throw Error("The response stream ended before plugin execution could resume.");
        isRestarting = true;
        return this.run({
          ...request,
          historyMessages,
          queuedMessages,
          continuationToken,
        });
      }
      if (!this.lastIncompleteMessage) {
        this.emit("finished", {
          reason: "success",
        });
        return;
      }
      const incompleteMessage = {
        ...this.lastIncompleteMessage,
        ...(isConnectionAborted
          ? {
              tmMetadata: {
                incomplete: true,
              },
            }
          : {}),
        createdAt: new Date(),
        uuid: uuidv4(),
      };
      this.emit("streamTextChunk", null);
      if (Array.isArray(incompleteMessage.content)) {
        incompleteMessage.content = incompleteMessage.content.filter(
          (item: any) => item.type !== "tool_use" || typeof item.input_json_string != "string",
        );
      }
      if (incompleteMessage.tool_calls) {
        incompleteMessage.tool_calls = incompleteMessage.tool_calls.filter(
          (tool_call: any) => !tool_call.incomplete,
        );
        if (!incompleteMessage.tool_calls.length) {
          delete incompleteMessage.tool_calls;
        }
      }
      if (incompleteMessage.tmMetadata?.incomplete && incompleteMessage.tool_calls) return;
      this.emit("messagesAdded", [incompleteMessage]);
      this.emit("finished", {
        reason: "success",
      });
    } catch (error: any) {
      if (error.name === "AbortError") return;
      console.error("Error in RemoteModelResponseGenerator", error);
      this.emit("error", {
        code: "internal",
        message: error.message,
      });
    } finally {
      if (!(this.pendingRestart || isRestarting)) {
        this.emit("closed");
        this.closed = true;
      }
    }
  }
  _prepareBlobData = async ({
    messages,
    attachmentRegistry,
  }: {
    messages: Message[];
    attachmentRegistry: Record<string, Attachment>;
  }) => {
    const localBlobAttachments = collectLocalBlobAttachments({
      messages,
      attachmentRegistry,
      chatID: "remote-generator",
    });
    if (!localBlobAttachments.length) return {};
    if (!this.blobUploader) throw Error("Blob found but no blobUploader provided");
    if (!this.blobStorageController?.getBlobAsFile)
      throw Error("Blob found but no blobStorageController provided");
    const result: Record<string, any> = {};
    for (const localBlobAttachment of localBlobAttachments) {
      const { localBlobID, metadata } = localBlobAttachment;
      if (BLOB_CACHE[localBlobID]) {
        result[localBlobID] = BLOB_CACHE[localBlobID];
        continue;
      }
      const blobAsFile = await this.blobStorageController.getBlobAsFile(localBlobID);
      if (!blobAsFile)
        throw Error(
          `Unable to access the attachment "${metadata?.name || localBlobID}". Please try again or check your attachments.`,
        );
      const { blobURL, blobID, errorMessage } =
        await this.blobUploader.uploadFileToCurrentUserStorage({
          file: blobAsFile,
          temporary: true,
        });
      if (errorMessage) throw Error(`Error uploading file: ${errorMessage}`);
      result[localBlobID] = {
        blobURL,
        blobID,
        metadata,
      };
      BLOB_CACHE[localBlobID] = result[localBlobID];
    }
    return result;
  };
  stop = () => {
    this.abortController.abort();
    this.emit("aborted");
  };
  getFirstResponseMessage = async (request: any) =>
    new Promise<any>((resolve, reject) => {
      this.on("messagesAdded", (messagesAddedEvent) => {
        resolve(messagesAddedEvent[0]);
      });
      this.on("error", (error) => {
        reject(error);
      });
      this.run(request);
    });
  getSerializedState = () =>
    this.stateful
      ? {
          id: this.id,
          metadata: this.metadata,
        }
      : null;
  restore = (savedState: any) => {
    this.id = savedState.id;
    this.metadata = savedState.metadata;
    this.stateful = true;
    this.run({
      restore: true,
    });
  };
}
