import { hH } from "../ChatPage.jsx";
import { ChatGenerationEvents_V } from "../chat/ChatGenerationEvents.jsx";
import { I as ChatStorage_I } from "../ChatStorage.jsx";
import { q as ChatStorage_q, O as ChatStorage_O, ChatStorage_U } from "../ChatStorage.jsx";
import { TP as ChatUtilities_TP, jH as ChatUtilities_jH, getMessageText } from "../ChatUtilities.jsx";
import { f as Account_f } from "../Account.jsx";
import { builtInModels, ProviderCatalog_T } from "../ProviderCatalog.jsx";
import { f as EventEmitterAdapter_f } from "../state/EventEmitterAdapter.jsx";
export function createChatController() {
  return class ChatController extends EventEmitterAdapter_f {
    constructor({
      chatID,
      saveChatData,
      getLatestChatWithLock,
      createGenerator,
      getModelInfo,
      updateMemory,
      attachmentRegistry = {}
    }) {
      super(), this._chatID = chatID, this._saveChatData = saveChatData, this._getLatestChatWithLock = getLatestChatWithLock, this._isLoading = false, this._createGenerator = createGenerator, this._getModelInfo = getModelInfo, this._updateMemory = updateMemory, this._attachmentRegistry = attachmentRegistry, this._activeResponseGenerators = [], this._mainChatGenerator = null, this._multiResponseLoadingStates = new Set();
    }
    restore = e => {
      this.setLoading(e?.isLoading || false);
    };
    getActiveGenerators = () => this._activeResponseGenerators;
    addGenerator = e => {
      this._activeResponseGenerators.includes(e) || (e.on("closed", () => {
        this.removeGenerator(e);
      }), e.on("tokenUsed", e => {
        let t;
        (t = (({
          model,
          usage,
          type
        }) => {
          if (!usage) return null;
          let a = hH(usage.prompt_tokens),
            n = hH(usage.completion_tokens) + hH(usage.thinking_tokens) + hH(usage.image_completion_tokens),
            i = hH(usage.cache_read_input_tokens),
            r = hH(usage.cache_creation_input_tokens) + hH(usage.extended_cache_creation_input_tokens),
            l = a + n + i + r;
          if (!l) return null;
          let o = builtInModels[model]?.providerID;
          return {
            type,
            provider: o || ProviderCatalog_T.id,
            ...(o ? {
              model
            } : {}),
            total: l,
            input: a,
            output: n,
            cache_read: i,
            cache_write: r
          };
        })(e)) && Account_f("token-usage", t), this.recordChatTokenUsage(e);
      }), e.on("backgroundModeStateChanged", () => {
        this.saveChat(e => ({
          ...e,
          savedControllerState: this.getSerializedState()
        }));
      }), e.on("memoryUpdated", e => {
        this._updateMemory?.(e);
      }), this._activeResponseGenerators.push(e));
    };
    getMainChatGenerator = () => this._mainChatGenerator;
    getIsLoading = () => this._isLoading;
    setMainChatGenerator = e => {
      if (this._mainChatGenerator) throw Error("Only one main chat generator can be set at a time.");
      this._mainChatGenerator = e, e.on("messagesAdded", e => {
        this.saveMessages(t => [...t, ...e]);
      }), e.on("started", () => {
        this.setLoading(true);
      }), e.on("aborted", () => {
        this.setLoading(false);
      }), e.on("error", () => {
        this.setLoading(false);
      }), e.on("finished", () => {
        this.setLoading(false);
      });
    };
    setMultiResponseGenerator = ({
      generator,
      responseID,
      messageUUID,
      getErrorMessage = e => e.message
    }) => {
      this._multiResponseLoadingStates.add(responseID);
      let n = () => {
          this._multiResponseLoadingStates.delete(responseID), 0 === this._multiResponseLoadingStates.size && this.setLoading(false);
        },
        i = (e, t) => {
          this.saveMessages(a => a.map(a => a.uuid === messageUUID ? {
            ...a,
            responses: a.responses.map(s => s.id === e ? t(s) : s)
          } : a));
        },
        r = e => {
          i(e, e => {
            let t = e.messages.findLastIndex(e => "user" === e.role || "tool" === e.role),
              s = e.messages.slice(0, t + 1);
            return {
              ...e,
              messages: s
            };
          });
        };
      generator.on("messagesAdded", e => {
        i(responseID, t => ({
          ...t,
          messages: [...t.messages, ...e]
        }));
      }), generator.on("started", () => {
        i(responseID, e => ({
          ...e,
          error: void 0
        }));
      }), generator.on("tokenUsed", e => {
        let s = this._getModelInfo(e.model);
        s && !s.system && i(responseID, t => ({
          ...t,
          tokenUsage: ChatUtilities_TP(t.tokenUsage, {
            ...e,
            chatID: this._chatID,
            modelInfo: s
          })
        }));
      }), generator.on("finished", () => {
        n();
      }), generator.on("error", e => {
        n(), i(responseID, t => ({
          ...t,
          error: getErrorMessage(e)
        }));
      }), generator.on("streamError", e => {
        i(responseID, t => ({
          ...t,
          error: e.message
        }));
      }), generator.on("toolAborted", () => {
        r(responseID);
      }), generator.on("aborted", () => {
        n(), r(responseID);
      });
    };
    removeGenerator = e => {
      e && (this._mainChatGenerator?.getID() === e.getID() && (this._mainChatGenerator = null), this._activeResponseGenerators = this._activeResponseGenerators.filter(t => t.getID() !== e.getID()), 0 === this._activeResponseGenerators.length && this._clearSavedControllerState());
    };
    stopAllGenerators = () => {
      this._activeResponseGenerators.forEach(e => {
        e.stop();
      });
    };
    saveChat = async e => await this._saveChatData(this._chatID, e);
    getAttachmentRegistry = async () => this._attachmentRegistry;
    saveAttachments = async e => {
      if (e?.length) return await this.saveChat(t => {
        let s = {
          ...t.attachmentRegistry
        };
        for (let t of e) s[t.id] ||= t;
        return this._attachmentRegistry = s, this._sendEvent("attachmentRegistryUpdated", s), {
          attachmentRegistry: s,
          syncedAt: null
        };
      });
    };
    deleteAttachment = async ({
      attachmentID,
      localBlobID,
      blobID
    }) => await this.saveChat(a => {
      let n = attachmentID ? a.attachmentRegistry?.[attachmentID] : null,
        i = new Set([localBlobID, n?.metadata?.localBlobID].filter(Boolean)),
        r = new Set([blobID, n?.sync?.blobID].filter(Boolean)),
        l = e => e?.metadata?.localBlobID && i.has(e.metadata.localBlobID) || e?.sync?.blobID && r.has(e.sync.blobID),
        o = structuredClone(a.messages || []);
      ChatStorage_q({
        messages: o
      }).forEach(({
        message
      }) => {
        Array.isArray(message.content) && (message.content = message.content.filter(e => !l(e))), Array.isArray(message.pluginResponse?.data?.cards) && (message.pluginResponse.data.cards = message.pluginResponse.data.cards.filter(e => !l(e))), message.threads?.forEach(e => {
          Array.isArray(e.userMessageContent) && (e.userMessageContent = e.userMessageContent.filter(e => !l(e)));
        });
      }), i.forEach(e => ChatStorage_I(e));
      let d = {
        ...(a.attachmentRegistry || {})
      };
      delete d[attachmentID], this._attachmentRegistry = d;
      let c = Array.from(new Set([...(a.syncMetadata?.deletedAttachmentIDs || []), ...(attachmentID ? [attachmentID] : [])])).slice(-100);
      return this._sendEvent("attachmentRegistryUpdated", d), this._sendEvent("messagesUpdated", o), {
        ...a,
        messages: o,
        attachmentRegistry: d,
        syncMetadata: {
          ...a.syncMetadata,
          deletedAttachmentIDs: c,
          deletedSyncedBlobIDs: Array.from(new Set([...(a.syncMetadata?.deletedSyncedBlobIDs || []), ...r])).slice(-100)
        },
        updatedAt: new Date(),
        syncedAt: null
      };
    });
    clearContext = async () => {
      this.saveMessages(e => 0 === e.length ? e : [...e.map(e => "system" === e.role || "training-message" === e.type ? e : {
        ...e,
        contextClearedAt: e.contextClearedAt || new Date()
      })]);
    };
    excludeMessagesFromContext = async ({
      messageUUIDs,
      exclude = true
    }) => {
      if (Array.isArray(messageUUIDs) && 0 !== messageUUIDs.length) return await this.saveMessages(s => {
        let a = structuredClone(s),
          n = ChatStorage_q({
            messages: a
          }),
          i = new Set(messageUUIDs);
        return n.forEach(({
          message
        }) => {
          message.uuid && i.has(message.uuid) && (exclude ? message.contextClearedAt = new Date() : delete message.contextClearedAt);
        }), a;
      });
    };
    saveMessages = async e => {
      this._sendEvent("messagesUpdated", e);
      let t = await this._saveChatData(this._chatID, ({
        messages = []
      }) => ({
        messages: "function" == typeof e ? e(messages) : e,
        updatedAt: new Date(),
        syncedAt: null
      }));
      return t[this._chatID]?.messages;
    };
    deleteMessageByUUID = async e => e ? await this.deleteMessagesByUUIDs([e]) : void console.error("deleteMessageByUUID: messageUUID is required");
    deleteMessagesByUUIDs = async e => e && Array.isArray(e) && 0 !== e.length ? await this._saveChatData(this._chatID, t => {
      let s = structuredClone(t),
        a = ChatStorage_q(s),
        n = new Set(e),
        i = a.filter(e => e.message.uuid && n.has(e.message.uuid));
      if (0 === i.length) return t;
      let r = new Set(),
        l = new Set();
      i.forEach(e => {
        let message = e.message;
        if (r.add(message.uuid), message._markedForDeletion = true, "clear-context" === message.type) {
          let parentArray = e.parentArray,
            a = parentArray.findIndex(e => e === message);
          for (let e = a - 1; e >= 0 && "clear-context" !== parentArray[e].type; e--) parentArray[e] = {
            ...parentArray[e]
          }, delete parentArray[e].contextClearedAt;
        }
        message.tool_calls?.length && message.tool_calls.forEach(e => {
          l.add(e.id);
        });
      }), l.size > 0 && a.forEach(e => {
        let message = e.message;
        "tool" === message.role && message.tool_call_id && l.has(message.tool_call_id) && (message._markedForDeletion = true, r.add(message.uuid));
      });
      let o = [],
        d = new Set();
      a.forEach(e => {
        let parentArray = e.parentArray;
        if (!d.has(parentArray)) {
          d.add(parentArray);
          for (let e = parentArray.length - 1; e >= 0; e--) if (parentArray[e]._markedForDeletion) {
            let [s] = parentArray.splice(e, 1);
            o.push(s);
          }
        }
      });
      let c = [...(t.syncMetadata?.deletedMessageUUIDs || []), ...Array.from(r)].filter((e, t, s) => s.indexOf(e) === t);
      ChatStorage_O({
        messages: o
      }).forEach(e => ChatStorage_I(e.localBlobID));
      let u = ChatStorage_U({
        messages: o
      });
      return this._sendEvent("messagesUpdated", s.messages), {
        ...t,
        messages: s.messages,
        syncMetadata: {
          ...t.syncMetadata,
          deletedMessageUUIDs: c.slice(-100),
          deletedSyncedBlobIDs: Array.from(new Set([...(t.syncMetadata?.deletedSyncedBlobIDs || []), ...u.map(e => e.blobID)].slice(-100)))
        },
        updatedAt: new Date(),
        syncedAt: null
      };
    }) : void console.error("deleteMessagesByUUIDs: messageUUIDs must be a non-empty array");
    deleteResponseItem = async ({
      messageUUID,
      responseID
    }) => messageUUID && responseID ? await this._saveChatData(this._chatID, s => {
      let a = structuredClone(s),
        n = ChatStorage_q(a).find(t => t.message.uuid === messageUUID);
      if (!n) return s;
      let message = n.message;
      if ("tm_multi_responses" !== message.type) return console.error(`deleteResponseItem: message ${messageUUID} is not a multi-response message`), s;
      let r = message.responses.find(e => e.id === responseID);
      if (!r) return console.error(`deleteResponseItem: response ${responseID} not found in message ${messageUUID}`), s;
      message.responses = message.responses.filter(e => e.id !== responseID), message.primaryResponseID = responseID === message.primaryResponseID ? null : message.primaryResponseID;
      let l = 0 === message.responses.length;
      l && n.parentArray.splice(n.parentArray.findIndex(t => t.uuid === messageUUID), 1), ChatStorage_O({
        messages: r.messages
      }).forEach(e => ChatStorage_I(e.localBlobID));
      let o = ChatStorage_U({
        messages: r.messages
      });
      return this._sendEvent("messagesUpdated", a.messages), {
        ...s,
        messages: a.messages,
        syncMetadata: {
          ...s.syncMetadata,
          deletedMessageUUIDs: l ? Array.from(new Set([...(s.syncMetadata?.deletedMessageUUIDs || []), messageUUID])).slice(-100) : s.syncMetadata?.deletedMessageUUIDs,
          deletedSyncedBlobIDs: Array.from(new Set([...(s.syncMetadata?.deletedSyncedBlobIDs || []), ...o.map(e => e.blobID)])).slice(-100),
          deletedResponseIDs: Array.from(new Set([...(s.syncMetadata?.deletedResponseIDs || []), responseID])).slice(-100)
        },
        updatedAt: new Date(),
        syncedAt: null
      };
    }) : void console.error("deleteResponseItem: messageUUID and responseID are required");
    reloadMessages = () => this._getLatestChatWithLock(e => {
      e && (this._sendEvent("messagesUpdated", e.messages || []), this._attachmentRegistry = e.attachmentRegistry || {}, this._sendEvent("attachmentRegistryUpdated", this._attachmentRegistry));
    });
    reloadChatAttachmentRegistry = () => this._getLatestChatWithLock(e => {
      e && (this._attachmentRegistry = e.attachmentRegistry || {}, this._sendEvent("attachmentRegistryUpdated", this._attachmentRegistry));
    });
    setLoading = e => {
      this._isLoading = e, ChatGenerationEvents_V({
        chatID: this._chatID,
        isGenerating: e
      }), this._sendEvent("loadingStateUpdated", e);
    };
    newGenerator = () => {
      let e = this._createGenerator();
      return this.addGenerator(e), e;
    };
    updateCreateGenerator = e => {
      this._createGenerator = e;
    };
    generateChatTitle = async ({
      messages,
      modelID,
      prompt
    }) => {
      try {
        let a = await this.newGenerator().getFirstResponseMessage({
          model: modelID,
          historyMessages: [{
            role: "user",
            content: ["<CHAT_HISTORY>", ChatUtilities_jH(messages).map(e => ["user" === e.role ? "User: " : "Assistant: ", getMessageText(e.content).trim()].join("")).join("\n\n"), "</CHAT_HISTORY>\n", prompt].join("\n")
          }]
        });
        if (!a) return null;
        let n = getMessageText(a.content).trim().replace(/^Title: /, "").replace(/^"(.*)"$/, "$1").replace(/[,.;:!?]$/, "").replace(/<think>[\s\S]*?<\/think>/g, "").split(/\s+/).slice(0, 15).join(" ");
        return n && (await this.updateChatTitle(n)), n;
      } catch (error) {
        return error?.code || console.error("Error generating chat title:", error), null;
      }
    };
    updateChatTitle = async e => {
      await this.saveChat(t => ({
        ...t,
        chatTitle: e,
        syncedAt: null
      })), this._sendEvent("titleUpdated", e);
    };
    recordChatTokenUsage = e => {
      let t = this._getModelInfo(e.model);
      t && !t.system && this.saveChat(s => {
        let a = ChatUtilities_TP(s.tokenUsage, {
          ...e,
          chatID: this._chatID,
          modelInfo: t
        });
        return this._sendEvent("tokenUsageUpdated", a), {
          ...s,
          tokenUsage: a
        };
      });
    };
    _sendEvent = (e, t) => {
      this.emit(e, t);
    };
    _clearSavedControllerState = () => {
      this.saveChat(e => {
        if (!e.savedControllerState) return e;
        let {
          savedControllerState,
          ...s
        } = e;
        return s;
      });
    };
    destroy = () => {
      ChatGenerationEvents_V({
        chatID: this._chatID,
        isGenerating: false
      }), this._sendEvent("destroyed");
    };
    getSerializedState = () => ({
      chatID: this._chatID,
      isLoading: this._isLoading,
      activeResponseGenerators: this._activeResponseGenerators.map(e => e.getSerializedState()).filter(Boolean),
      mainChatGeneratorID: this._mainChatGenerator?.getID() || null
    });
  };
}
