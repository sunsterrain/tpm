import {
  EventEmitterAdapterApiBinding2,
  MODEL_RESPONSE_STREAM_DELTA_VERSION,
  UuidUtilitiesApiBinding3,
  BLOB_CACHE,
} from "../ModelResponse.jsx";
import { collectLocalBlobAttachments } from "../ChatStorage.jsx";
import { EventStreamParser } from "../state/EventStreamParser.jsx";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { createModelResponseStreamDecoder } from "./createModelResponseStreamDecoder.jsx";
export function createRemoteModelResponseGenerator() {
  return class RemoteModelResponseGenerator extends EventEmitterAdapterApiBinding2.f {
    constructor({
      id: id,
      metadata = {},
      getClientPluginSettings,
      getClientPluginCredentials,
      getClientPluginsData,
      blobUploader,
      blobStorageController,
      getChatAttachmentRegistry,
      saveChatAttachments,
    }) {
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
    async run(value) {
      let flag = false;
      try {
        let continuationToken,
          value2,
          items = [...(value.historyMessages || [])],
          queuedMessages = value.queuedMessages || [],
          flag2 = false,
          items2 = [],
          value3 = await this.getClientPluginSettings?.(),
          value4 = await this.getClientPluginCredentials?.(),
          value5 = await this.getClientPluginsData?.(),
          value6 = (await this.getChatAttachmentRegistry?.()) || {},
          _ = await this._prepareBlobData({
            messages: value.historyMessages,
            attachmentRegistry: value6,
          });
        this.emit("started");
        let value7 = {
            ...value,
            id: this.id,
            metadata: this.metadata,
            clientPluginSettings: value3,
            clientPluginCredentials: value4,
            clientPluginsData: value5,
            clientAttachmentRegistry: value6,
            clientBlobData: _,
            clientTimezoneOffset: new Date().getTimezoneOffset(),
            streamTextDeltaVersion: MODEL_RESPONSE_STREAM_DELTA_VERSION,
          },
          response = await fetch("/api/hosted/model_response", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(value7),
            signal: this.abortController.signal,
          });
        if (!response.ok) {
          if (response.status === 401)
            return void this.emit("error", {
              code: "unauthorized",
              message: "Unauthorized.",
            });
          try {
            let data = await response.clone().json();
            data?.userMessage
              ? this.emit("error", {
                  code: data.code || "bad_request",
                  message: data.userMessage,
                })
              : this.emit("error", {
                  code: "internal",
                  message: "Unhandled error: " + JSON.stringify(data),
                });
          } catch (error2) {
            let text = await response.clone().text();
            this.emit("error", {
              code: "internal",
              message: "Request error: " + text,
            });
          }
          return;
        }
        let eventStreamParser = new EventStreamParser({
            response: response,
            signal: this.abortController.signal,
          }),
          flag3 = false,
          modelResponseStreamDecoder = createModelResponseStreamDecoder();
        eventStreamParser.on("data", (value8) => {
          if (value8.event === "ping") return;
          let object = modelResponseStreamDecoder(value8);
          if (object.event === "saveChatAttachments")
            return void items2.push(
              Promise.resolve(this.saveChatAttachments?.(object.data)).catch(
                (error) => {
                  console.error("Failed to save chat attachments", error);
                  toast.error(
                    i18n._({
                      id: "wHEEup",
                    }),
                  );
                },
              ),
            );
          if (object.event) {
            object.event === "messagesAdded" && items.push(...object.data);
            object.event === "queuedMessagesChanged" &&
              (queuedMessages = object.data);
            if (object.event === "continuationRequired") {
              if (!object.data?.continuationToken)
                throw Error("Missing response continuation token.");
              continuationToken = object.data.continuationToken;
              return;
            }
            if (
              (object.event === "closed" &&
                ((flag2 = true), continuationToken)) ||
              (object.event === "finished" && continuationToken)
            )
              return;
            if (object.event === "streamTextChunk") {
              if (object.data === null && this.lastIncompleteMessage === null)
                return;
              this.lastIncompleteMessage = object.data;
            }
            object.event === "backgroundModeStateChanged" &&
              (this.stateful = true);
            if (object.event === "background_poll_timeout") {
              this.pendingRestart = true;
              setTimeout(() => {
                this.pendingRestart = false;
                this.run({
                  restore: true,
                });
              }, 6e3);
            }
            if (object.event === "closed" && this.pendingRestart) return;
            let matches =
              object.event === "messagesAdded" &&
              this.lastIncompleteMessage &&
              object.data.some((item) => item.role === "assistant");
            matches && (this.lastIncompleteMessage = null);
            this.emit(object.event, object.data);
            matches && this.emit("streamTextChunk", null);
          } else
            console.error(
              "Unknown item type",
              object && typeof object == "object"
                ? Object.keys(object)
                : typeof object,
            );
        });
        eventStreamParser.on("aborted", () => {
          flag3 = true;
        });
        eventStreamParser.on("error", (value8) => {
          value2 = value8;
          captureException(value2, {
            extra: {
              source: "Parse RemoteModelResponseGenerator stream",
            },
          });
        });
        await eventStreamParser.process();
        if (this.pendingRestart) return;
        if (value2) throw value2;
        if (continuationToken) {
          await Promise.all(items2);
          if (this.abortController.signal.aborted || flag3) return;
          if (!flag2)
            throw Error(
              "The response stream ended before plugin execution could resume.",
            );
          flag = true;
          return this.run({
            ...value,
            historyMessages: items,
            queuedMessages: queuedMessages,
            continuationToken: continuationToken,
          });
        }
        if (!this.lastIncompleteMessage)
          return void this.emit("finished", {
            reason: "success",
          });
        let options = {
          ...this.lastIncompleteMessage,
          ...(flag3
            ? {
                tmMetadata: {
                  incomplete: true,
                },
              }
            : {}),
          createdAt: new Date(),
          uuid: (0, UuidUtilitiesApiBinding3.f)(),
        };
        this.emit("streamTextChunk", null);
        Array.isArray(options.content) &&
          (options.content = options.content.filter(
            (item) =>
              item.type !== "tool_use" ||
              typeof item.input_json_string != "string",
          ));
        if (options.tool_calls) {
          options.tool_calls = options.tool_calls.filter(
            (tool_call) => !tool_call.incomplete,
          );
          options.tool_calls.length || delete options.tool_calls;
        }
        if (options.tmMetadata?.incomplete && options.tool_calls) return;
        this.emit("messagesAdded", [options]);
        this.emit("finished", {
          reason: "success",
        });
      } catch (error2) {
        if (error2.name === "AbortError") return;
        console.error("Error in RemoteModelResponseGenerator", error2);
        this.emit("error", {
          code: "internal",
          message: error2.message,
        });
      } finally {
        if (!(this.pendingRestart || flag)) {
          this.emit("closed");
          this.closed = true;
        }
      }
    }
    _prepareBlobData = async ({ messages, attachmentRegistry }) => {
      let localBlobAttachments = collectLocalBlobAttachments({
        messages,
        attachmentRegistry,
        chatID: "remote-generator",
      });
      if (!localBlobAttachments.length) return {};
      if (!this.blobUploader)
        throw Error("Blob found but no blobUploader provided");
      if (!this.blobStorageController?.getBlobAsFile)
        throw Error("Blob found but no blobStorageController provided");
      let result = {};
      for (let localBlobAttachment of localBlobAttachments) {
        let { localBlobID, metadata } = localBlobAttachment;
        if (BLOB_CACHE[localBlobID]) {
          result[localBlobID] = BLOB_CACHE[localBlobID];
          continue;
        }
        let value = await this.blobStorageController.getBlobAsFile(localBlobID);
        if (!value)
          throw Error(
            `Unable to access the attachment "${metadata?.name || localBlobID}". Please try again or check your attachments.`,
          );
        let { blobURL, blobID, errorMessage } =
          await this.blobUploader.uploadFileToCurrentUserStorage({
            file: value,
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
    getFirstResponseMessage = async (value) =>
      new Promise((resolve, reject) => {
        this.on("messagesAdded", (value2) => {
          resolve(value2[0]);
        });
        this.on("error", (value2) => {
          reject(value2);
        });
        this.run(value);
      });
    getSerializedState = () =>
      this.stateful
        ? {
            id: this.id,
            metadata: this.metadata,
          }
        : null;
    restore = (value) => {
      this.id = value.id;
      this.metadata = value.metadata;
      this.stateful = true;
      this.run({
        restore: true,
      });
    };
  };
}
