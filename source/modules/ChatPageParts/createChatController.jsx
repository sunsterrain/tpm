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
    restore = (savedState) => {
      this.setLoading(savedState?.isLoading || false);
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
            const cacheWriteTokens =
              toPositiveNumber(usage.cache_creation_input_tokens) +
              toPositiveNumber(usage.extended_cache_creation_input_tokens);
            const total =
              positiveNumber + amount + positiveNumber2 + cacheWriteTokens;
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
              cache_write: cacheWriteTokens,
            };
          })(tokenUsedEvent);
          if (captureAttributionFromUrlResult) {
            trackVercelEvent("token-usage", captureAttributionFromUrlResult);
          }
          this.recordChatTokenUsage(tokenUsedEvent);
        });
        activeResponseGenerator.on("backgroundModeStateChanged", () => {
          this.saveChat((chat) => ({
            ...chat,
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
        this.saveMessages((previousMessages) => [
          ...previousMessages,
          ...items,
        ]);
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
      const clearLoadingState = () => {
        this._multiResponseLoadingStates.delete(responseID);
        if (this._multiResponseLoadingStates.size === 0) {
          this.setLoading(false);
        }
      };
      const handleSaveMessages = (responseID, updateResponse) => {
        this.saveMessages((items) =>
          items.map((item) =>
            item.uuid === messageUUID
              ? {
                  ...item,
                  responses: item.responses.map((response) =>
                    response.id === responseID
                      ? updateResponse(response)
                      : response,
                  ),
                }
              : item,
          ),
        );
      };
      const handleSaveMessages2 = (responseID) => {
        handleSaveMessages(responseID, (response) => {
          const messageIndex = response.messages.findLastIndex(
            (message) => message.role === "user" || message.role === "tool",
          );
          const sliced = response.messages.slice(0, messageIndex + 1);
          return {
            ...response,
            messages: sliced,
          };
        });
      };
      generator.on("messagesAdded", (items) => {
        handleSaveMessages(responseID, (response) => ({
          ...response,
          messages: [...response.messages, ...items],
        }));
      });
      generator.on("started", () => {
        handleSaveMessages(responseID, (response) => ({
          ...response,
          error: undefined,
        }));
      });
      generator.on("tokenUsed", (tokenUsedEvent) => {
        const modelInfo = this._getModelInfo(tokenUsedEvent.model);
        if (modelInfo && !modelInfo.system) {
          handleSaveMessages(responseID, (response) => ({
            ...response,
            tokenUsage: accumulateTokenUsage(response.tokenUsage, {
              ...tokenUsedEvent,
              chatID: this._chatID,
              modelInfo,
            }),
          }));
        }
      });
      generator.on("finished", () => {
        clearLoadingState();
      });
      generator.on("error", (error) => {
        clearLoadingState();
        handleSaveMessages(responseID, (response) => ({
          ...response,
          error: getErrorMessage(error),
        }));
      });
      generator.on("streamError", (error) => {
        handleSaveMessages(responseID, (response) => ({
          ...response,
          error: error.message,
        }));
      });
      generator.on("toolAborted", () => {
        handleSaveMessages2(responseID);
      });
      generator.on("aborted", () => {
        clearLoadingState();
        handleSaveMessages2(responseID);
      });
    };
    removeGenerator = (generator) => {
      if (generator) {
        if (this._mainChatGenerator?.getID() === generator.getID()) {
          this._mainChatGenerator = null;
        }
        this._activeResponseGenerators = this._activeResponseGenerators.filter(
          (_activeResponseGenerator) =>
            _activeResponseGenerator.getID() !== generator.getID(),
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
    saveChat = async (chat) => await this._saveChatData(this._chatID, chat);
    getAttachmentRegistry = async () => this._attachmentRegistry;
    saveAttachments = async (items) => {
      if (items?.length)
        return await this.saveChat((chat) => {
          const options = {
            ...chat.attachmentRegistry,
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
      await this.saveChat((chat) => {
        const attachment = attachmentID
          ? chat.attachmentRegistry?.[attachmentID]
          : null;
        const set = new Set(
          [localBlobID, attachment?.metadata?.localBlobID].filter(Boolean),
        );
        const syncedBlobIDs = new Set(
          [blobID, attachment?.sync?.blobID].filter(Boolean),
        );
        const isRemovedCard = (card) =>
          (card?.metadata?.localBlobID && set.has(card.metadata.localBlobID)) ||
          (card?.sync?.blobID && syncedBlobIDs.has(card.sync.blobID));
        const structuredCloneResult = structuredClone(chat.messages || []);
        listMessageEntries({
          messages: structuredCloneResult,
        }).forEach(({ message }) => {
          if (Array.isArray(message.content)) {
            message.content = message.content.filter(
              (item) => !isRemovedCard(item),
            );
          }
          if (Array.isArray(message.pluginResponse?.data?.cards)) {
            message.pluginResponse.data.cards =
              message.pluginResponse.data.cards.filter(
                (card) => !isRemovedCard(card),
              );
          }
          message.threads?.forEach((thread) => {
            if (Array.isArray(thread.userMessageContent)) {
              thread.userMessageContent = thread.userMessageContent.filter(
                (item) => !isRemovedCard(item),
              );
            }
          });
        });
        set.forEach((item) => deleteBlob(item));
        const options = {
          ...(chat.attachmentRegistry || {}),
        };
        delete options[attachmentID];
        this._attachmentRegistry = options;
        const sliced = Array.from(
          new Set([
            ...(chat.syncMetadata?.deletedAttachmentIDs || []),
            ...(attachmentID ? [attachmentID] : []),
          ]),
        ).slice(-100);
        this._sendEvent("attachmentRegistryUpdated", options);
        this._sendEvent("messagesUpdated", structuredCloneResult);
        return {
          ...chat,
          messages: structuredCloneResult,
          attachmentRegistry: options,
          syncMetadata: {
            ...chat.syncMetadata,
            deletedAttachmentIDs: sliced,
            deletedSyncedBlobIDs: Array.from(
              new Set([
                ...(chat.syncMetadata?.deletedSyncedBlobIDs || []),
                ...syncedBlobIDs,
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
        return await this.saveMessages((messages) => {
          const structuredCloneResult = structuredClone(messages);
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
    saveMessages = async (updater) => {
      this._sendEvent("messagesUpdated", updater);
      const savedChats = await this._saveChatData(
        this._chatID,
        ({ messages = [] }) => ({
          messages: typeof updater == "function" ? updater(messages) : updater,
          updatedAt: new Date(),
          syncedAt: null,
        }),
      );
      return savedChats[this._chatID]?.messages;
    };
    deleteMessageByUUID = async (messageUUID) =>
      messageUUID
        ? await this.deleteMessagesByUUIDs([messageUUID])
        : void console.error("deleteMessageByUUID: messageUUID is required");
    deleteMessagesByUUIDs = async (messageUUIDs) =>
      messageUUIDs && Array.isArray(messageUUIDs) && messageUUIDs.length !== 0
        ? await this._saveChatData(this._chatID, (chat) => {
            const structuredCloneResult = structuredClone(chat);
            const items = listMessageEntries(structuredCloneResult);
            const set = new Set(messageUUIDs);
            const filtered = items.filter(
              (item) => item.message.uuid && set.has(item.message.uuid),
            );
            if (filtered.length === 0) return chat;
            const deletedMessageUUIDs = new Set();
            const deletedToolCallIDs = new Set();
            filtered.forEach((item) => {
              const message = item.message;
              deletedMessageUUIDs.add(message.uuid);
              message._markedForDeletion = true;
              if (message.type === "clear-context") {
                const parentArray = item.parentArray;
                const index = parentArray.findIndex(
                  (parent) => parent === message,
                );
                for (
                  let previousIndex = index - 1;
                  previousIndex >= 0 &&
                  parentArray[previousIndex].type !== "clear-context";
                  previousIndex--
                ) {
                  parentArray[previousIndex] = {
                    ...parentArray[previousIndex],
                  };
                  delete parentArray[previousIndex].contextClearedAt;
                }
              }
              if (message.tool_calls?.length) {
                message.tool_calls.forEach((tool_call) => {
                  deletedToolCallIDs.add(tool_call.id);
                });
              }
            });
            if (deletedToolCallIDs.size > 0) {
              items.forEach((item) => {
                const message = item.message;
                if (
                  message.role === "tool" &&
                  message.tool_call_id &&
                  deletedToolCallIDs.has(message.tool_call_id)
                ) {
                  message._markedForDeletion = true;
                  deletedMessageUUIDs.add(message.uuid);
                }
              });
            }
            const messages = [];
            const visitedArrays = new Set();
            items.forEach((item) => {
              const parentArray = item.parentArray;
              if (!visitedArrays.has(parentArray)) {
                visitedArrays.add(parentArray);
                for (let index = parentArray.length - 1; index >= 0; index--) {
                  if (parentArray[index]._markedForDeletion) {
                    const [message] = parentArray.splice(index, 1);
                    messages.push(message);
                  }
                }
              }
            });
            const filtered2 = [
              ...(chat.syncMetadata?.deletedMessageUUIDs || []),
              ...Array.from(deletedMessageUUIDs),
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
              ...chat,
              messages: structuredCloneResult.messages,
              syncMetadata: {
                ...chat.syncMetadata,
                deletedMessageUUIDs: filtered2.slice(-100),
                deletedSyncedBlobIDs: Array.from(
                  new Set(
                    [
                      ...(chat.syncMetadata?.deletedSyncedBlobIDs || []),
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
        ? await this._saveChatData(this._chatID, (chat) => {
            const structuredCloneResult = structuredClone(chat);
            const found = listMessageEntries(structuredCloneResult).find(
              (item) => item.message.uuid === messageUUID,
            );
            if (!found) return chat;
            const message = found.message;
            if (message.type !== "tm_multi_responses") {
              console.error(
                `deleteResponseItem: message ${messageUUID} is not a multi-response message`,
              );
              return chat;
            }
            const found2 = message.responses.find(
              (response) => response.id === responseID,
            );
            if (!found2) {
              console.error(
                `deleteResponseItem: response ${responseID} not found in message ${messageUUID}`,
              );
              return chat;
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
              ...chat,
              messages: structuredCloneResult.messages,
              syncMetadata: {
                ...chat.syncMetadata,
                deletedMessageUUIDs: matches
                  ? Array.from(
                      new Set([
                        ...(chat.syncMetadata?.deletedMessageUUIDs || []),
                        messageUUID,
                      ]),
                    ).slice(-100)
                  : chat.syncMetadata?.deletedMessageUUIDs,
                deletedSyncedBlobIDs: Array.from(
                  new Set([
                    ...(chat.syncMetadata?.deletedSyncedBlobIDs || []),
                    ...syncedBlobs.map((syncedBlob) => syncedBlob.blobID),
                  ]),
                ).slice(-100),
                deletedResponseIDs: Array.from(
                  new Set([
                    ...(chat.syncMetadata?.deletedResponseIDs || []),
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
      this._getLatestChatWithLock((chat) => {
        if (chat) {
          this._sendEvent("messagesUpdated", chat.messages || []);
          this._attachmentRegistry = chat.attachmentRegistry || {};
          this._sendEvent(
            "attachmentRegistryUpdated",
            this._attachmentRegistry,
          );
        }
      });
    reloadChatAttachmentRegistry = () =>
      this._getLatestChatWithLock((chat) => {
        if (chat) {
          this._attachmentRegistry = chat.attachmentRegistry || {};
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
      const generator = this._createGenerator();
      this.addGenerator(generator);
      return generator;
    };
    updateCreateGenerator = (createGenerator) => {
      this._createGenerator = createGenerator;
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
      await this.saveChat((chat) => ({
        ...chat,
        chatTitle,
        syncedAt: null,
      }));
      this._sendEvent("titleUpdated", chatTitle);
    };
    recordChatTokenUsage = (usage) => {
      const modelInfo = this._getModelInfo(usage.model);
      if (modelInfo && !modelInfo.system) {
        this.saveChat((chat) => {
          const accumulateTokenUsageResult = accumulateTokenUsage(
            chat.tokenUsage,
            {
              ...usage,
              chatID: this._chatID,
              modelInfo,
            },
          );
          this._sendEvent("tokenUsageUpdated", accumulateTokenUsageResult);
          return {
            ...chat,
            tokenUsage: accumulateTokenUsageResult,
          };
        });
      }
    };
    _sendEvent = (eventName, payload) => {
      this.emit(eventName, payload);
    };
    _clearSavedControllerState = () => {
      this.saveChat((chat) => {
        if (!chat.savedControllerState) return chat;
        const { savedControllerState, ...rest } = chat;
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
