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
import EventEmitter from "eventemitter3";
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
    addGenerator = (activeResponseGenerator) => {
      if (!this._activeResponseGenerators.includes(activeResponseGenerator)) {
        activeResponseGenerator.on("closed", () => {
          this.removeGenerator(activeResponseGenerator);
        });
        activeResponseGenerator.on("tokenUsed", (tokenUsedEvent) => {
          const captureAttributionFromUrlResult = (({ model, usage, type }) => {
            if (!usage) return null;
            const positiveNumber = toPositiveNumber(usage.prompt_tokens);
            const amount =
              toPositiveNumber(usage.completion_tokens) +
              toPositiveNumber(usage.thinking_tokens) +
              toPositiveNumber(usage.image_completion_tokens);
            const positiveNumber2 = toPositiveNumber(
              usage.cache_read_input_tokens,
            );
            const amount2 =
              toPositiveNumber(usage.cache_creation_input_tokens) +
              toPositiveNumber(usage.extended_cache_creation_input_tokens);
            const total = positiveNumber + amount + positiveNumber2 + amount2;
            if (!total) return null;
            const providerID = builtInModels[model]?.providerID;
            return {
              type,
              provider: providerID || CUSTOM_PROVIDER.id,
              ...(providerID
                ? {
                    model,
                  }
                : {}),
              total,
              input: positiveNumber,
              output: amount,
              cache_read: positiveNumber2,
              cache_write: amount2,
            };
          })(tokenUsedEvent);
          if (captureAttributionFromUrlResult) {
            trackVercelEvent("token-usage", captureAttributionFromUrlResult);
          }
          this.recordChatTokenUsage(tokenUsedEvent);
        });
        activeResponseGenerator.on("backgroundModeStateChanged", () => {
          this.saveChat((value2) => ({
            ...value2,
            savedControllerState: this.getSerializedState(),
          }));
        });
        activeResponseGenerator.on("memoryUpdated", (memoryUpdatedEvent) => {
          this._updateMemory?.(memoryUpdatedEvent);
        });
        this._activeResponseGenerators.push(activeResponseGenerator);
      }
    };
    getMainChatGenerator = () => this._mainChatGenerator;
    getIsLoading = () => this._isLoading;
    setMainChatGenerator = (mainChatGenerator) => {
      if (this._mainChatGenerator)
        throw Error("Only one main chat generator can be set at a time.");
      this._mainChatGenerator = mainChatGenerator;
      mainChatGenerator.on("messagesAdded", (items) => {
        this.saveMessages((items2) => [...items2, ...items]);
      });
      mainChatGenerator.on("started", () => {
        this.setLoading(true);
      });
      mainChatGenerator.on("aborted", () => {
        this.setLoading(false);
      });
      mainChatGenerator.on("error", () => {
        this.setLoading(false);
      });
      mainChatGenerator.on("finished", () => {
        this.setLoading(false);
      });
    };
    setMultiResponseGenerator = ({
      generator,
      responseID,
      messageUUID,
      getErrorMessage = (error) => error.message,
    }) => {
      this._multiResponseLoadingStates.add(responseID);
      const callback = () => {
        this._multiResponseLoadingStates.delete(responseID);
        if (this._multiResponseLoadingStates.size === 0) {
          this.setLoading(false);
        }
      };
      const handleSaveMessages = (responseID, callback3) => {
        this.saveMessages((items) =>
          items.map((item) =>
            item.uuid === messageUUID
              ? {
                  ...item,
                  responses: item.responses.map((response) =>
                    response.id === responseID ? callback3(response) : response,
                  ),
                }
              : item,
          ),
        );
      };
      const handleSaveMessages2 = (responseID) => {
        handleSaveMessages(responseID, (value2) => {
          const messageIndex = value2.messages.findLastIndex(
            (message) => message.role === "user" || message.role === "tool",
          );
          const sliced = value2.messages.slice(0, messageIndex + 1);
          return {
            ...value2,
            messages: sliced,
          };
        });
      };
      generator.on("messagesAdded", (items) => {
        handleSaveMessages(responseID, (value) => ({
          ...value,
          messages: [...value.messages, ...items],
        }));
      });
      generator.on("started", () => {
        handleSaveMessages(responseID, (value) => ({
          ...value,
          error: undefined,
        }));
      });
      generator.on("tokenUsed", (tokenUsedEvent) => {
        const modelInfo = this._getModelInfo(tokenUsedEvent.model);
        if (modelInfo && !modelInfo.system) {
          handleSaveMessages(responseID, (value3) => ({
            ...value3,
            tokenUsage: accumulateTokenUsage(value3.tokenUsage, {
              ...tokenUsedEvent,
              chatID: this._chatID,
              modelInfo,
            }),
          }));
        }
      });
      generator.on("finished", () => {
        callback();
      });
      generator.on("error", (error) => {
        callback();
        handleSaveMessages(responseID, (value2) => ({
          ...value2,
          error: getErrorMessage(error),
        }));
      });
      generator.on("streamError", (error) => {
        handleSaveMessages(responseID, (value2) => ({
          ...value2,
          error: error.message,
        }));
      });
      generator.on("toolAborted", () => {
        handleSaveMessages2(responseID);
      });
      generator.on("aborted", () => {
        callback();
        handleSaveMessages2(responseID);
      });
    };
    removeGenerator = (value) => {
      if (value) {
        if (this._mainChatGenerator?.getID() === value.getID()) {
          this._mainChatGenerator = null;
        }
        this._activeResponseGenerators = this._activeResponseGenerators.filter(
          (_activeResponseGenerator) =>
            _activeResponseGenerator.getID() !== value.getID(),
        );
        if (this._activeResponseGenerators.length === 0) {
          this._clearSavedControllerState();
        }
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
          const options = {
            ...value.attachmentRegistry,
          };
          for (const item of items) options[item.id] ||= item;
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
        const value2 = attachmentID
          ? value.attachmentRegistry?.[attachmentID]
          : null;
        const set = new Set(
          [localBlobID, value2?.metadata?.localBlobID].filter(Boolean),
        );
        const set2 = new Set([blobID, value2?.sync?.blobID].filter(Boolean));
        const callback = (card) =>
          (card?.metadata?.localBlobID && set.has(card.metadata.localBlobID)) ||
          (card?.sync?.blobID && set2.has(card.sync.blobID));
        const structuredCloneResult = structuredClone(value.messages || []);
        listMessageEntries({
          messages: structuredCloneResult,
        }).forEach(({ message }) => {
          if (Array.isArray(message.content)) {
            message.content = message.content.filter((item) => !callback(item));
          }
          if (Array.isArray(message.pluginResponse?.data?.cards)) {
            message.pluginResponse.data.cards =
              message.pluginResponse.data.cards.filter(
                (card) => !callback(card),
              );
          }
          message.threads?.forEach((thread) => {
            if (Array.isArray(thread.userMessageContent)) {
              thread.userMessageContent = thread.userMessageContent.filter(
                (item) => !callback(item),
              );
            }
          });
        });
        set.forEach((item) => deleteBlob(item));
        const options = {
          ...(value.attachmentRegistry || {}),
        };
        delete options[attachmentID];
        this._attachmentRegistry = options;
        const sliced = Array.from(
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
          const structuredCloneResult = structuredClone(value);
          const items = listMessageEntries({
            messages: structuredCloneResult,
          });
          const set = new Set(messageUUIDs);
          items.forEach(({ message }) => {
            if (message.uuid && set.has(message.uuid)) {
              if (exclude) {
                message.contextClearedAt = new Date();
              } else {
                delete message.contextClearedAt;
              }
            }
          });
          return structuredCloneResult;
        });
    };
    saveMessages = async (callback) => {
      this._sendEvent("messagesUpdated", callback);
      const value = await this._saveChatData(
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
            const structuredCloneResult = structuredClone(value2);
            const items = listMessageEntries(structuredCloneResult);
            const set = new Set(value);
            const filtered = items.filter(
              (item) => item.message.uuid && set.has(item.message.uuid),
            );
            if (filtered.length === 0) return value2;
            const set2 = new Set();
            const set3 = new Set();
            filtered.forEach((item) => {
              const message = item.message;
              set2.add(message.uuid);
              message._markedForDeletion = true;
              if (message.type === "clear-context") {
                const parentArray = item.parentArray;
                const index = parentArray.findIndex(
                  (parent) => parent === message,
                );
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
              if (message.tool_calls?.length) {
                message.tool_calls.forEach((tool_call) => {
                  set3.add(tool_call.id);
                });
              }
            });
            if (set3.size > 0) {
              items.forEach((item) => {
                const message = item.message;
                if (
                  message.role === "tool" &&
                  message.tool_call_id &&
                  set3.has(message.tool_call_id)
                ) {
                  message._markedForDeletion = true;
                  set2.add(message.uuid);
                }
              });
            }
            const messages = [];
            const set4 = new Set();
            items.forEach((item) => {
              const parentArray = item.parentArray;
              if (!set4.has(parentArray)) {
                set4.add(parentArray);
                for (let index = parentArray.length - 1; index >= 0; index--) {
                  if (parentArray[index]._markedForDeletion) {
                    const [message] = parentArray.splice(index, 1);
                    messages.push(message);
                  }
                }
              }
            });
            const filtered2 = [
              ...(value2.syncMetadata?.deletedMessageUUIDs || []),
              ...Array.from(set2),
            ].filter((item, index, list) => list.indexOf(item) === index);
            collectLocalBlobAttachments({
              messages,
            }).forEach((localBlobAttachment) =>
              deleteBlob(localBlobAttachment.localBlobID),
            );
            const syncedBlobs = collectSyncedBlobs({
              messages,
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
            const structuredCloneResult = structuredClone(value);
            const found = listMessageEntries(structuredCloneResult).find(
              (item) => item.message.uuid === messageUUID,
            );
            if (!found) return value;
            const message = found.message;
            if (message.type !== "tm_multi_responses") {
              console.error(
                `deleteResponseItem: message ${messageUUID} is not a multi-response message`,
              );
              return value;
            }
            const found2 = message.responses.find(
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
            const matches = message.responses.length === 0;
            if (matches) {
              found.parentArray.splice(
                found.parentArray.findIndex(
                  (parent) => parent.uuid === messageUUID,
                ),
                1,
              );
            }
            collectLocalBlobAttachments({
              messages: found2.messages,
            }).forEach((localBlobAttachment) =>
              deleteBlob(localBlobAttachment.localBlobID),
            );
            const syncedBlobs = collectSyncedBlobs({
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
    setLoading = (isGenerating) => {
      this._isLoading = isGenerating;
      setChatGenerating({
        chatID: this._chatID,
        isGenerating,
      });
      this._sendEvent("loadingStateUpdated", isGenerating);
    };
    newGenerator = () => {
      const value = this._createGenerator();
      this.addGenerator(value);
      return value;
    };
    updateCreateGenerator = (value) => {
      this._createGenerator = value;
    };
    generateChatTitle = async ({ messages, modelID, prompt }) => {
      try {
        const firstResponseMessage =
          await this.newGenerator().getFirstResponseMessage({
            model: modelID,
            historyMessages: [
              {
                role: "user",
                content: [
                  "<CHAT_HISTORY>",
                  toPlainChatMessages(messages)
                    .map((plainChatMessage) =>
                      [
                        plainChatMessage.role === "user"
                          ? "User: "
                          : "Assistant: ",
                        getMessageText(plainChatMessage.content).trim(),
                      ].join(""),
                    )
                    .join("\n\n"),
                  "</CHAT_HISTORY>\n",
                  prompt,
                ].join("\n"),
              },
            ],
          });
        if (!firstResponseMessage) return null;
        const joined = getMessageText(firstResponseMessage.content)
          .trim()
          .replace(/^Title: /, "")
          .replace(/^"(.*)"$/, "$1")
          .replace(/[,.;:!?]$/, "")
          .replace(/<think>[\s\S]*?<\/think>/g, "")
          .split(/\s+/)
          .slice(0, 15)
          .join(" ");
        if (joined) {
          await this.updateChatTitle(joined);
        }
        return joined;
      } catch (error) {
        if (!error?.code) {
          console.error("Error generating chat title:", error);
        }
        return null;
      }
    };
    updateChatTitle = async (chatTitle) => {
      await this.saveChat((value2) => ({
        ...value2,
        chatTitle,
        syncedAt: null,
      }));
      this._sendEvent("titleUpdated", chatTitle);
    };
    recordChatTokenUsage = (value) => {
      const modelInfo = this._getModelInfo(value.model);
      if (modelInfo && !modelInfo.system) {
        this.saveChat((value3) => {
          const accumulateTokenUsageResult = accumulateTokenUsage(
            value3.tokenUsage,
            {
              ...value,
              chatID: this._chatID,
              modelInfo,
            },
          );
          this._sendEvent("tokenUsageUpdated", accumulateTokenUsageResult);
          return {
            ...value3,
            tokenUsage: accumulateTokenUsageResult,
          };
        });
      }
    };
    _sendEvent = (value, value2) => {
      this.emit(value, value2);
    };
    _clearSavedControllerState = () => {
      this.saveChat((value) => {
        if (!value.savedControllerState) return value;
        const { savedControllerState, ...rest } = value;
        return rest;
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
