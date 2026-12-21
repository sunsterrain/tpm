import {
  undefinedBinding11,
  MODEL_RESPONSE_STREAM_DELTA_VERSION,
  undefinedBinding12,
  BLOB_CACHE,
} from "../ModelResponse.jsx";
import { collectLocalBlobAttachments } from "../ChatStorage.jsx";
import { EventStreamParser } from "../state/EventStreamParser.jsx";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { createModelResponseStreamDecoder } from "./createModelResponseStreamDecoder.jsx";
export function createRemoteModelResponseGenerator() {
  return class RemoteModelResponseGenerator extends undefinedBinding11.f {
    constructor({
      id: o,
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
      this.id = o;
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
    async run(o) {
      let s = false;
      try {
        let l,
          u,
          c = [...(o.historyMessages || [])],
          d = o.queuedMessages || [],
          p = false,
          m = [],
          h = await this.getClientPluginSettings?.(),
          g = await this.getClientPluginCredentials?.(),
          f = await this.getClientPluginsData?.(),
          y = (await this.getChatAttachmentRegistry?.()) || {},
          _ = await this._prepareBlobData({
            messages: o.historyMessages,
            attachmentRegistry: y,
          });
        this.emit("started");
        let b = {
            ...o,
            id: this.id,
            metadata: this.metadata,
            clientPluginSettings: h,
            clientPluginCredentials: g,
            clientPluginsData: f,
            clientAttachmentRegistry: y,
            clientBlobData: _,
            clientTimezoneOffset: new Date().getTimezoneOffset(),
            streamTextDeltaVersion: MODEL_RESPONSE_STREAM_DELTA_VERSION,
          },
          w = await fetch("/api/hosted/model_response", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(b),
            signal: this.abortController.signal,
          });
        if (!w.ok) {
          if (401 === w.status)
            return void this.emit("error", {
              code: "unauthorized",
              message: "Unauthorized.",
            });
          try {
            let o = await w.clone().json();
            o?.userMessage
              ? this.emit("error", {
                  code: o.code || "bad_request",
                  message: o.userMessage,
                })
              : this.emit("error", {
                  code: "internal",
                  message: "Unhandled error: " + JSON.stringify(o),
                });
          } catch (error2) {
            let o = await w.clone().text();
            this.emit("error", {
              code: "internal",
              message: "Request error: " + o,
            });
          }
          return;
        }
        let S = new EventStreamParser({
            response: w,
            signal: this.abortController.signal,
          }),
          x = false,
          v = createModelResponseStreamDecoder();
        S.on("data", (o) => {
          if ("ping" === o.event) return;
          let s = v(o);
          if ("saveChatAttachments" === s.event)
            return void m.push(
              Promise.resolve(this.saveChatAttachments?.(s.data)).catch((o) => {
                console.error("Failed to save chat attachments", o);
                toast.error(
                  i18n._({
                    id: "wHEEup",
                  }),
                );
              }),
            );
          if (s.event) {
            "messagesAdded" === s.event && c.push(...s.data);
            "queuedMessagesChanged" === s.event && (d = s.data);
            if ("continuationRequired" === s.event) {
              if (!s.data?.continuationToken)
                throw Error("Missing response continuation token.");
              l = s.data.continuationToken;
              return;
            }
            if (
              ("closed" === s.event && ((p = true), l)) ||
              ("finished" === s.event && l)
            )
              return;
            if ("streamTextChunk" === s.event) {
              if (null === s.data && null === this.lastIncompleteMessage)
                return;
              this.lastIncompleteMessage = s.data;
            }
            "backgroundModeStateChanged" === s.event && (this.stateful = true);
            if ("background_poll_timeout" === s.event) {
              this.pendingRestart = true;
              setTimeout(() => {
                this.pendingRestart = false;
                this.run({
                  restore: true,
                });
              }, 6e3);
            }
            if ("closed" === s.event && this.pendingRestart) return;
            let o =
              "messagesAdded" === s.event &&
              this.lastIncompleteMessage &&
              s.data.some((o) => "assistant" === o.role);
            o && (this.lastIncompleteMessage = null);
            this.emit(s.event, s.data);
            o && this.emit("streamTextChunk", null);
          } else
            console.error(
              "Unknown item type",
              s && "object" == typeof s ? Object.keys(s) : typeof s,
            );
        });
        S.on("aborted", () => {
          x = true;
        });
        S.on("error", (o) => {
          u = o;
          captureException(u, {
            extra: {
              source: "Parse RemoteModelResponseGenerator stream",
            },
          });
        });
        await S.process();
        if (this.pendingRestart) return;
        if (u) throw u;
        if (l) {
          await Promise.all(m);
          if (this.abortController.signal.aborted || x) return;
          if (!p)
            throw Error(
              "The response stream ended before plugin execution could resume.",
            );
          s = true;
          return this.run({
            ...o,
            historyMessages: c,
            queuedMessages: d,
            continuationToken: l,
          });
        }
        if (!this.lastIncompleteMessage)
          return void this.emit("finished", {
            reason: "success",
          });
        let E = {
          ...this.lastIncompleteMessage,
          ...(x
            ? {
                tmMetadata: {
                  incomplete: true,
                },
              }
            : {}),
          createdAt: new Date(),
          uuid: (0, undefinedBinding12.f)(),
        };
        this.emit("streamTextChunk", null);
        Array.isArray(E.content) &&
          (E.content = E.content.filter(
            (o) =>
              "tool_use" !== o.type || "string" != typeof o.input_json_string,
          ));
        if (E.tool_calls) {
          E.tool_calls = E.tool_calls.filter((o) => !o.incomplete);
          E.tool_calls.length || delete E.tool_calls;
        }
        if (E.tmMetadata?.incomplete && E.tool_calls) return;
        this.emit("messagesAdded", [E]);
        this.emit("finished", {
          reason: "success",
        });
      } catch (error2) {
        if ("AbortError" === error2.name) return;
        console.error("Error in RemoteModelResponseGenerator", error2);
        this.emit("error", {
          code: "internal",
          message: error2.message,
        });
      } finally {
        if (!(this.pendingRestart || s)) {
          this.emit("closed");
          this.closed = true;
        }
      }
    }
    _prepareBlobData = async ({ messages, attachmentRegistry }) => {
      let l = collectLocalBlobAttachments({
        messages,
        attachmentRegistry,
        chatID: "remote-generator",
      });
      if (!l.length) return {};
      if (!this.blobUploader)
        throw Error("Blob found but no blobUploader provided");
      if (!this.blobStorageController?.getBlobAsFile)
        throw Error("Blob found but no blobStorageController provided");
      let u = {};
      for (let o of l) {
        let { localBlobID, metadata } = o;
        if (BLOB_CACHE[localBlobID]) {
          u[localBlobID] = BLOB_CACHE[localBlobID];
          continue;
        }
        let c = await this.blobStorageController.getBlobAsFile(localBlobID);
        if (!c)
          throw Error(
            `Unable to access the attachment "${metadata?.name || localBlobID}". Please try again or check your attachments.`,
          );
        let { blobURL, blobID, errorMessage } =
          await this.blobUploader.uploadFileToCurrentUserStorage({
            file: c,
            temporary: true,
          });
        if (errorMessage) throw Error(`Error uploading file: ${errorMessage}`);
        u[localBlobID] = {
          blobURL,
          blobID,
          metadata,
        };
        BLOB_CACHE[localBlobID] = u[localBlobID];
      }
      return u;
    };
    stop = () => {
      this.abortController.abort();
      this.emit("aborted");
    };
    getFirstResponseMessage = async (o) =>
      new Promise((s, l) => {
        this.on("messagesAdded", (o) => {
          s(o[0]);
        });
        this.on("error", (o) => {
          l(o);
        });
        this.run(o);
      });
    getSerializedState = () =>
      this.stateful
        ? {
            id: this.id,
            metadata: this.metadata,
          }
        : null;
    restore = (o) => {
      this.id = o.id;
      this.metadata = o.metadata;
      this.stateful = true;
      this.run({
        restore: true,
      });
    };
  };
}
