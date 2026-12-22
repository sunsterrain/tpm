import { toPositiveNumber } from "../ChatPage.jsx";
import { setChatGenerating } from "../chat/ChatGenerationEvents.jsx";
import { deleteBlob } from "../ChatStorage.jsx";
import {
  listMessageEntries,
  collectLocalBlobAttachments,
  collectSyncedBlobs,
} from "../ChatStorage.jsx";
import {
  accumulateTokenUsage,
  toPlainChatMessages,
  getMessageText,
} from "../ChatUtilities.jsx";
import { trackVercelEvent } from "../Account.jsx";
import { builtInModels, CUSTOM_PROVIDER } from "../ProviderCatalog.jsx";
import { EventEmitter } from "../state/EventEmitterAdapter.jsx";
export function createChatController() {
  return class ChatController extends EventEmitter {
    constructor({
      chatID,
      saveChatData,
      getLatestChatWithLock,
      createGenerator,
      getModelInfo,
      updateMemory,
      attachmentRegistry = {},
    }) {
      super();
      this._chatID = chatID;
      this._saveChatData = saveChatData;
      this._getLatestChatWithLock = getLatestChatWithLock;
      this._isLoading = false;
      this._createGenerator = createGenerator;
      this._getModelInfo = getModelInfo;
      this._updateMemory = updateMemory;
      this._attachmentRegistry = attachmentRegistry;
      this._activeResponseGenerators = [];
      this._mainChatGenerator = null;
      this._multiResponseLoadingStates = new Set();
    }
    restore = (value) => {
      this.setLoading(value?.isLoading || false);
    };
    getActiveGenerators = () => this._activeResponseGenerators;
    addGenerator = (value) => {
      if (!this._activeResponseGenerators.includes(value)) {
        value.on("closed", () => {
          this.removeGenerator(value);
        });
        value.on("tokenUsed", (value2) => {
          let value3;
          (value3 = (({ model, usage, type }) => {
            if (!usage) return null;
            let positiveNumber = toPositiveNumber(usage.prompt_tokens),
              amount =
                toPositiveNumber(usage.completion_tokens) +
                toPositiveNumber(usage.thinking_tokens) +
                toPositiveNumber(usage.image_completion_tokens),
              positiveNumber2 = toPositiveNumber(usage.cache_read_input_tokens),
              amount2 =
                toPositiveNumber(usage.cache_creation_input_tokens) +
                toPositiveNumber(usage.extended_cache_creation_input_tokens),
              amount3 = positiveNumber + amount + positiveNumber2 + amount2;
            if (!amount3) return null;
            let providerID = builtInModels[model]?.providerID;
            return {
              type,
              provider: providerID || CUSTOM_PROVIDER.id,
              ...(providerID
                ? {
                    model,
                  }
                : {}),
              total: amount3,
              input: positiveNumber,
              output: amount,
              cache_read: positiveNumber2,
              cache_write: amount2,
            };
          })(value2)) && trackVercelEvent("token-usage", value3);
          this.recordChatTokenUsage(value2);
        });
        value.on("backgroundModeStateChanged", () => {
          this.saveChat((value2) => ({
            ...value2,
            savedControllerState: this.getSerializedState(),
          }));
        });
        value.on("memoryUpdated", (value2) => {
          this._updateMemory?.(value2);
        });
        this._activeResponseGenerators.push(value);
      }
    };
    getMainChatGenerator = () => this._mainChatGenerator;
    getIsLoading = () => this._isLoading;
    setMainChatGenerator = (value) => {
      if (this._mainChatGenerator)
        throw Error("Only one main chat generator can be set at a time.");
      this._mainChatGenerator = value;
      value.on("messagesAdded", (items) => {
        this.saveMessages((items2) => [...items2, ...items]);
      });
      value.on("started", () => {
        this.setLoading(true);
      });
      value.on("aborted", () => {
        this.setLoading(false);
      });
      value.on("error", () => {
        this.setLoading(false);
      });
      value.on("finished", () => {
        this.setLoading(false);
      });
    };
    setMultiResponseGenerator = ({
      generator,
      responseID,
      messageUUID,
      getErrorMessage = (value) => value.message,
    }) => {
      this._multiResponseLoadingStates.add(responseID);
      let callback = () => {
          this._multiResponseLoadingStates.delete(responseID);
          this._multiResponseLoadingStates.size === 0 && this.setLoading(false);
        },
        callback2 = (value, callback3) => {
          this.saveMessages((items) =>
            items.map((item) =>
              item.uuid === messageUUID
                ? {
                    ...item,
                    responses: item.responses.map((response) =>
                      response.id === value ? callback3(response) : response,
                    ),
                  }
                : item,
            ),
          );
        },
        callback4 = (value) => {
          callback2(value, (value2) => {
            let value3 = value2.messages.findLastIndex(
                (message) => message.role === "user" || message.role === "tool",
              ),
              sliced = value2.messages.slice(0, value3 + 1);
            return {
              ...value2,
              messages: sliced,
            };
          });
        };
      generator.on("messagesAdded", (items) => {
        callback2(responseID, (value) => ({
          ...value,
          messages: [...value.messages, ...items],
        }));
      });
      generator.on("started", () => {
        callback2(responseID, (value) => ({
          ...value,
          error: undefined,
        }));
      });
      generator.on("tokenUsed", (value) => {
        let value2 = this._getModelInfo(value.model);
        value2 &&
          !value2.system &&
          callback2(responseID, (value3) => ({
            ...value3,
            tokenUsage: accumulateTokenUsage(value3.tokenUsage, {
              ...value,
              chatID: this._chatID,
              modelInfo: value2,
            }),
          }));
      });
      generator.on("finished", () => {
        callback();
      });
      generator.on("error", (value) => {
        callback();
        callback2(responseID, (value2) => ({
          ...value2,
          error: getErrorMessage(value),
        }));
      });
      generator.on("streamError", (value) => {
        callback2(responseID, (value2) => ({
          ...value2,
          error: value.message,
        }));
      });
      generator.on("toolAborted", () => {
        callback4(responseID);
      });
      generator.on("aborted", () => {
        callback();
        callback4(responseID);
      });
    };
    removeGenerator = (value) => {
      if (value) {
        this._mainChatGenerator?.getID() === value.getID() &&
          (this._mainChatGenerator = null);
        this._activeResponseGenerators = this._activeResponseGenerators.filter(
          (_activeResponseGenerator) =>
            _activeResponseGenerator.getID() !== value.getID(),
        );
        this._activeResponseGenerators.length === 0 &&
          this._clearSavedControllerState();
      }
    };
    stopAllGenerators = () => {
      this._activeResponseGenerators.forEach((_activeResponseGenerator) => {
        _activeResponseGenerator.stop();
      });
    };
    saveChat = async (value) => await this._saveChatData(this._chatID, value);
    getAttachmentRegistry = async () => this._attachmentRegistry;
    saveAttachments = async (items) => {
      if (items?.length)
        return await this.saveChat((value) => {
          let options = {
            ...value.attachmentRegistry,
          };
          for (let item of items) options[item.id] ||= item;
          this._attachmentRegistry = options;
          this._sendEvent("attachmentRegistryUpdated", options);
          return {
            attachmentRegistry: options,
            syncedAt: null,
          };
        });
    };
    deleteAttachment = async ({ attachmentID, localBlobID, blobID }) =>
      await this.saveChat((value) => {
        let value2 = attachmentID
            ? value.attachmentRegistry?.[attachmentID]
            : null,
          set = new Set(
            [localBlobID, value2?.metadata?.localBlobID].filter(Boolean),
          ),
          set2 = new Set([blobID, value2?.sync?.blobID].filter(Boolean)),
          callback = (value3) =>
            (value3?.metadata?.localBlobID &&
              set.has(value3.metadata.localBlobID)) ||
            (value3?.sync?.blobID && set2.has(value3.sync.blobID)),
          structuredCloneResult = structuredClone(value.messages || []);
        listMessageEntries({
          messages: structuredCloneResult,
        }).forEach(({ message }) => {
          Array.isArray(message.content) &&
            (message.content = message.content.filter(
              (item) => !callback(item),
            ));
          Array.isArray(message.pluginResponse?.data?.cards) &&
            (message.pluginResponse.data.cards =
              message.pluginResponse.data.cards.filter(
                (card) => !callback(card),
              ));
          message.threads?.forEach((thread) => {
            Array.isArray(thread.userMessageContent) &&
              (thread.userMessageContent = thread.userMessageContent.filter(
                (item) => !callback(item),
              ));
          });
        });
        set.forEach((item) => deleteBlob(item));
        let options = {
          ...(value.attachmentRegistry || {}),
        };
        delete options[attachmentID];
        this._attachmentRegistry = options;
        let sliced = Array.from(
          new Set([
            ...(value.syncMetadata?.deletedAttachmentIDs || []),
            ...(attachmentID ? [attachmentID] : []),
          ]),
        ).slice(-100);
        this._sendEvent("attachmentRegistryUpdated", options);
        this._sendEvent("messagesUpdated", structuredCloneResult);
        return {
          ...value,
          messages: structuredCloneResult,
          attachmentRegistry: options,
          syncMetadata: {
            ...value.syncMetadata,
            deletedAttachmentIDs: sliced,
            deletedSyncedBlobIDs: Array.from(
              new Set([
                ...(value.syncMetadata?.deletedSyncedBlobIDs || []),
                ...set2,
              ]),
            ).slice(-100),
          },
          updatedAt: new Date(),
          syncedAt: null,
        };
      });
    clearContext = async () => {
      this.saveMessages((items) =>
        items.length === 0
          ? items
          : [
              ...items.map((item) =>
                item.role === "system" || item.type === "training-message"
                  ? item
                  : {
                      ...item,
                      contextClearedAt: item.contextClearedAt || new Date(),
                    },
              ),
            ],
      );
    };
    excludeMessagesFromContext = async ({ messageUUIDs, exclude = true }) => {
      if (Array.isArray(messageUUIDs) && messageUUIDs.length !== 0)
        return await this.saveMessages((value) => {
          let structuredCloneResult = structuredClone(value),
            items = listMessageEntries({
              messages: structuredCloneResult,
            }),
            set = new Set(messageUUIDs);
          items.forEach(({ message }) => {
            message.uuid &&
              set.has(message.uuid) &&
              (exclude
                ? (message.contextClearedAt = new Date())
                : delete message.contextClearedAt);
          });
          return structuredCloneResult;
        });
    };
    saveMessages = async (callback) => {
      this._sendEvent("messagesUpdated", callback);
      let value = await this._saveChatData(
        this._chatID,
        ({ messages = [] }) => ({
          messages:
            typeof callback == "function" ? callback(messages) : callback,
          updatedAt: new Date(),
          syncedAt: null,
        }),
      );
      return value[this._chatID]?.messages;
    };
    deleteMessageByUUID = async (value) =>
      value
        ? await this.deleteMessagesByUUIDs([value])
        : void console.error("deleteMessageByUUID: messageUUID is required");
    deleteMessagesByUUIDs = async (value) =>
      value && Array.isArray(value) && value.length !== 0
        ? await this._saveChatData(this._chatID, (value2) => {
            let structuredCloneResult = structuredClone(value2),
              items = listMessageEntries(structuredCloneResult),
              set = new Set(value),
              filtered = items.filter(
                (item) => item.message.uuid && set.has(item.message.uuid),
              );
            if (filtered.length === 0) return value2;
            let set2 = new Set(),
              set3 = new Set();
            filtered.forEach((item) => {
              let message = item.message;
              set2.add(message.uuid);
              message._markedForDeletion = true;
              if (message.type === "clear-context") {
                let parentArray = item.parentArray,
                  index = parentArray.findIndex((item2) => item2 === message);
                for (
                  let index2 = index - 1;
                  index2 >= 0 && parentArray[index2].type !== "clear-context";
                  index2--
                ) {
                  parentArray[index2] = {
                    ...parentArray[index2],
                  };
                  delete parentArray[index2].contextClearedAt;
                }
              }
              message.tool_calls?.length &&
                message.tool_calls.forEach((tool_call) => {
                  set3.add(tool_call.id);
                });
            });
            set3.size > 0 &&
              items.forEach((item) => {
                let message = item.message;
                if (
                  message.role === "tool" &&
                  message.tool_call_id &&
                  set3.has(message.tool_call_id)
                ) {
                  message._markedForDeletion = true;
                  set2.add(message.uuid);
                }
              });
            let items2 = [],
              set4 = new Set();
            items.forEach((item) => {
              let parentArray = item.parentArray;
              if (!set4.has(parentArray)) {
                set4.add(parentArray);
                for (let index = parentArray.length - 1; index >= 0; index--)
                  if (parentArray[index]._markedForDeletion) {
                    let [value3] = parentArray.splice(index, 1);
                    items2.push(value3);
                  }
              }
            });
            let filtered2 = [
              ...(value2.syncMetadata?.deletedMessageUUIDs || []),
              ...Array.from(set2),
            ].filter((item, index, list) => list.indexOf(item) === index);
            collectLocalBlobAttachments({
              messages: items2,
            }).forEach((item) => deleteBlob(item.localBlobID));
            let syncedBlobs = collectSyncedBlobs({
              messages: items2,
            });
            this._sendEvent("messagesUpdated", structuredCloneResult.messages);
            return {
              ...value2,
              messages: structuredCloneResult.messages,
              syncMetadata: {
                ...value2.syncMetadata,
                deletedMessageUUIDs: filtered2.slice(-100),
                deletedSyncedBlobIDs: Array.from(
                  new Set(
                    [
                      ...(value2.syncMetadata?.deletedSyncedBlobIDs || []),
                      ...syncedBlobs.map((syncedBlob) => syncedBlob.blobID),
                    ].slice(-100),
                  ),
                ),
              },
              updatedAt: new Date(),
              syncedAt: null,
            };
          })
        : void console.error(
            "deleteMessagesByUUIDs: messageUUIDs must be a non-empty array",
          );
    deleteResponseItem = async ({ messageUUID, responseID }) =>
      messageUUID && responseID
        ? await this._saveChatData(this._chatID, (value) => {
            let structuredCloneResult = structuredClone(value),
              found = listMessageEntries(structuredCloneResult).find(
                (item) => item.message.uuid === messageUUID,
              );
            if (!found) return value;
            let message = found.message;
            if (message.type !== "tm_multi_responses") {
              console.error(
                `deleteResponseItem: message ${messageUUID} is not a multi-response message`,
              );
              return value;
            }
            let found2 = message.responses.find(
              (response) => response.id === responseID,
            );
            if (!found2) {
              console.error(
                `deleteResponseItem: response ${responseID} not found in message ${messageUUID}`,
              );
              return value;
            }
            message.responses = message.responses.filter(
              (response) => response.id !== responseID,
            );
            message.primaryResponseID =
              responseID === message.primaryResponseID
                ? null
                : message.primaryResponseID;
            let matches = message.responses.length === 0;
            matches &&
              found.parentArray.splice(
                found.parentArray.findIndex(
                  (item) => item.uuid === messageUUID,
                ),
                1,
              );
            collectLocalBlobAttachments({
              messages: found2.messages,
            }).forEach((item) => deleteBlob(item.localBlobID));
            let syncedBlobs = collectSyncedBlobs({
              messages: found2.messages,
            });
            this._sendEvent("messagesUpdated", structuredCloneResult.messages);
            return {
              ...value,
              messages: structuredCloneResult.messages,
              syncMetadata: {
                ...value.syncMetadata,
                deletedMessageUUIDs: matches
                  ? Array.from(
                      new Set([
                        ...(value.syncMetadata?.deletedMessageUUIDs || []),
                        messageUUID,
                      ]),
                    ).slice(-100)
                  : value.syncMetadata?.deletedMessageUUIDs,
                deletedSyncedBlobIDs: Array.from(
                  new Set([
                    ...(value.syncMetadata?.deletedSyncedBlobIDs || []),
                    ...syncedBlobs.map((syncedBlob) => syncedBlob.blobID),
                  ]),
                ).slice(-100),
                deletedResponseIDs: Array.from(
                  new Set([
                    ...(value.syncMetadata?.deletedResponseIDs || []),
                    responseID,
                  ]),
                ).slice(-100),
              },
              updatedAt: new Date(),
              syncedAt: null,
            };
          })
        : void console.error(
            "deleteResponseItem: messageUUID and responseID are required",
          );
    reloadMessages = () =>
      this._getLatestChatWithLock((value) => {
        if (value) {
          this._sendEvent("messagesUpdated", value.messages || []);
          this._attachmentRegistry = value.attachmentRegistry || {};
          this._sendEvent(
            "attachmentRegistryUpdated",
            this._attachmentRegistry,
          );
        }
      });
    reloadChatAttachmentRegistry = () =>
      this._getLatestChatWithLock((value) => {
        if (value) {
          this._attachmentRegistry = value.attachmentRegistry || {};
          this._sendEvent(
            "attachmentRegistryUpdated",
            this._attachmentRegistry,
          );
        }
      });
    setLoading = (value) => {
      this._isLoading = value;
      setChatGenerating({
        chatID: this._chatID,
        isGenerating: value,
      });
      this._sendEvent("loadingStateUpdated", value);
    };
    newGenerator = () => {
      let value = this._createGenerator();
      this.addGenerator(value);
      return value;
    };
    updateCreateGenerator = (value) => {
      this._createGenerator = value;
    };
    generateChatTitle = async ({ messages, modelID, prompt }) => {
      try {
        let value = await this.newGenerator().getFirstResponseMessage({
          model: modelID,
          historyMessages: [
            {
              role: "user",
              content: [
                "<CHAT_HISTORY>",
                toPlainChatMessages(messages)
                  .map((item) =>
                    [
                      item.role === "user" ? "User: " : "Assistant: ",
                      getMessageText(item.content).trim(),
                    ].join(""),
                  )
                  .join("\n\n"),
                "</CHAT_HISTORY>\n",
                prompt,
              ].join("\n"),
            },
          ],
        });
        if (!value) return null;
        let joined = getMessageText(value.content)
          .trim()
          .replace(/^Title: /, "")
          .replace(/^"(.*)"$/, "$1")
          .replace(/[,.;:!?]$/, "")
          .replace(/<think>[\s\S]*?<\/think>/g, "")
          .split(/\s+/)
          .slice(0, 15)
          .join(" ");
        joined && (await this.updateChatTitle(joined));
        return joined;
      } catch (error) {
        error?.code || console.error("Error generating chat title:", error);
        return null;
      }
    };
    updateChatTitle = async (value) => {
      await this.saveChat((value2) => ({
        ...value2,
        chatTitle: value,
        syncedAt: null,
      }));
      this._sendEvent("titleUpdated", value);
    };
    recordChatTokenUsage = (value) => {
      let value2 = this._getModelInfo(value.model);
      value2 &&
        !value2.system &&
        this.saveChat((value3) => {
          let accumulateTokenUsageResult = accumulateTokenUsage(
            value3.tokenUsage,
            {
              ...value,
              chatID: this._chatID,
              modelInfo: value2,
            },
          );
          this._sendEvent("tokenUsageUpdated", accumulateTokenUsageResult);
          return {
            ...value3,
            tokenUsage: accumulateTokenUsageResult,
          };
        });
    };
    _sendEvent = (value, value2) => {
      this.emit(value, value2);
    };
    _clearSavedControllerState = () => {
      this.saveChat((value) => {
        if (!value.savedControllerState) return value;
        let { savedControllerState, ...value2 } = value;
        return value2;
      });
    };
    destroy = () => {
      setChatGenerating({
        chatID: this._chatID,
        isGenerating: false,
      });
      this._sendEvent("destroyed");
    };
    getSerializedState = () => ({
      chatID: this._chatID,
      isLoading: this._isLoading,
      activeResponseGenerators: this._activeResponseGenerators
        .map((_activeResponseGenerator) =>
          _activeResponseGenerator.getSerializedState(),
        )
        .filter(Boolean),
      mainChatGeneratorID: this._mainChatGenerator?.getID() || null,
    });
  };
}
