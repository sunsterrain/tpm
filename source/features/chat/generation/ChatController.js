import { toPositiveNumber } from "../../../shared/utils/toPositiveNumber.js";
import { setChatGenerating } from "./ChatGenerationEvents.js";
import {
  listMessageEntries,
  collectLocalBlobAttachments,
} from "../../../services/storage/chatStorageHelpers.js";
import { deleteBlob, collectSyncedBlobs } from "../../../services/storage/ChatStorage.js";
import { accumulateTokenUsage } from "./tokenUsage.js";
import { toPlainChatMessages, getMessageText } from "../conversation/messageText.js";
import { trackVercelEvent } from "../../account/accountHelpers.js";
import { builtInModels } from "../../models/builtInModels.js";
import { CUSTOM_PROVIDER } from "../../providers/ProviderCatalog.js";
import EventEmitter from "eventemitter3";

function getCaptureAttributionFromUrl({ model, usage, type }) {
  if (!usage) return null;
  const positiveNumber = toPositiveNumber(usage.prompt_tokens);
  const totalTokens =
    toPositiveNumber(usage.completion_tokens) +
    toPositiveNumber(usage.thinking_tokens) +
    toPositiveNumber(usage.image_completion_tokens);
  const cacheRead = toPositiveNumber(usage.cache_read_input_tokens);
  const cacheWriteTokens =
    toPositiveNumber(usage.cache_creation_input_tokens) +
    toPositiveNumber(usage.extended_cache_creation_input_tokens);
  const total = positiveNumber + totalTokens + cacheRead + cacheWriteTokens;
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
    output: totalTokens,
    cache_read: cacheRead,
    cache_write: cacheWriteTokens,
  };
}

export class ChatController extends EventEmitter {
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
        const captureAttributionFromUrlResult = getCaptureAttributionFromUrl(tokenUsedEvent);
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
    if (this._mainChatGenerator) throw Error("Only one main chat generator can be set at a time.");
    this._mainChatGenerator = mainChatGenerator;
    mainChatGenerator.on("messagesAdded", (items) => {
      this.saveMessages((previousMessages) => [...previousMessages, ...items]);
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
    const updateResponseInChat = (responseID, updateResponse) => {
      this.saveMessages((items) =>
        items.map((item) =>
          item.uuid === messageUUID
            ? {
                ...item,
                responses: item.responses.map((response) =>
                  response.id === responseID ? updateResponse(response) : response,
                ),
              }
            : item,
        ),
      );
    };
    const markResponseCompleted = (responseID) => {
      updateResponseInChat(responseID, (response) => {
        const messageIndex = response.messages.findLastIndex(
          (message) => message.role === "user" || message.role === "tool",
        );
        const keptMessages = response.messages.slice(0, messageIndex + 1);
        return {
          ...response,
          messages: keptMessages,
        };
      });
    };
    generator.on("messagesAdded", (items) => {
      updateResponseInChat(responseID, (response) => ({
        ...response,
        messages: [...response.messages, ...items],
      }));
    });
    generator.on("started", () => {
      updateResponseInChat(responseID, (response) => ({
        ...response,
        error: undefined,
      }));
    });
    generator.on("tokenUsed", (tokenUsedEvent) => {
      const modelInfo = this._getModelInfo(tokenUsedEvent.model);
      if (modelInfo && !modelInfo.system) {
        updateResponseInChat(responseID, (response) => ({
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
      updateResponseInChat(responseID, (response) => ({
        ...response,
        error: getErrorMessage(error),
      }));
    });
    generator.on("streamError", (error) => {
      updateResponseInChat(responseID, (response) => ({
        ...response,
        error: error.message,
      }));
    });
    generator.on("toolAborted", () => {
      markResponseCompleted(responseID);
    });
    generator.on("aborted", () => {
      clearLoadingState();
      markResponseCompleted(responseID);
    });
  };
  removeGenerator = (generator) => {
    if (generator) {
      if (this._mainChatGenerator?.getID() === generator.getID()) {
        this._mainChatGenerator = null;
      }
      this._activeResponseGenerators = this._activeResponseGenerators.filter(
        (_activeResponseGenerator) => _activeResponseGenerator.getID() !== generator.getID(),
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
        const attachmentRegistry = {
          ...chat.attachmentRegistry,
        };
        for (const item of items) attachmentRegistry[item.id] ||= item;
        this._attachmentRegistry = attachmentRegistry;
        this._sendEvent("attachmentRegistryUpdated", attachmentRegistry);
        return {
          attachmentRegistry,
          syncedAt: null,
        };
      });
  };
  deleteAttachment = async ({ attachmentID, localBlobID, blobID }) =>
    await this.saveChat((chat) => {
      const attachment = attachmentID ? chat.attachmentRegistry?.[attachmentID] : null;
      const localBlobIDs = new Set(
        [localBlobID, attachment?.metadata?.localBlobID].filter(Boolean),
      );
      const syncedBlobIDs = new Set([blobID, attachment?.sync?.blobID].filter(Boolean));
      const isRemovedCard = (card) =>
        (card?.metadata?.localBlobID && localBlobIDs.has(card.metadata.localBlobID)) ||
        (card?.sync?.blobID && syncedBlobIDs.has(card.sync.blobID));
      const clonedData = structuredClone(chat.messages || []);
      listMessageEntries({
        messages: clonedData,
      }).forEach(({ message }) => {
        if (Array.isArray(message.content)) {
          message.content = message.content.filter((item) => !isRemovedCard(item));
        }
        if (Array.isArray(message.pluginResponse?.data?.cards)) {
          message.pluginResponse.data.cards = message.pluginResponse.data.cards.filter(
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
      localBlobIDs.forEach((item) => deleteBlob(item));
      const attachmentRegistry = {
        ...(chat.attachmentRegistry || {}),
      };
      delete attachmentRegistry[attachmentID];
      this._attachmentRegistry = attachmentRegistry;
      const deletedAttachmentIDs = Array.from(
        new Set([
          ...(chat.syncMetadata?.deletedAttachmentIDs || []),
          ...(attachmentID ? [attachmentID] : []),
        ]),
      ).slice(-100);
      this._sendEvent("attachmentRegistryUpdated", attachmentRegistry);
      this._sendEvent("messagesUpdated", clonedData);
      return {
        ...chat,
        messages: clonedData,
        attachmentRegistry,
        syncMetadata: {
          ...chat.syncMetadata,
          deletedAttachmentIDs: deletedAttachmentIDs,
          deletedSyncedBlobIDs: Array.from(
            new Set([...(chat.syncMetadata?.deletedSyncedBlobIDs || []), ...syncedBlobIDs]),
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
        const clonedData = structuredClone(messages);
        const messageEntries = listMessageEntries({
          messages: clonedData,
        });
        const messageUUIDsSet = new Set(messageUUIDs);
        messageEntries.forEach(({ message }) => {
          if (message.uuid && messageUUIDsSet.has(message.uuid)) {
            if (exclude) {
              message.contextClearedAt = new Date();
            } else {
              delete message.contextClearedAt;
            }
          }
        });
        return clonedData;
      });
  };
  saveMessages = async (updater) => {
    this._sendEvent("messagesUpdated", updater);
    const savedChats = await this._saveChatData(this._chatID, ({ messages = [] }) => ({
      messages: typeof updater == "function" ? updater(messages) : updater,
      updatedAt: new Date(),
      syncedAt: null,
    }));
    return savedChats[this._chatID]?.messages;
  };
  deleteMessageByUUID = async (messageUUID) => {
    if (messageUUID) {
      return await this.deleteMessagesByUUIDs([messageUUID]);
    }
    console.error("deleteMessageByUUID: messageUUID is required");
  };
  deleteMessagesByUUIDs = async (messageUUIDs) => {
    if (messageUUIDs && Array.isArray(messageUUIDs) && messageUUIDs.length !== 0) {
      return await this._saveChatData(this._chatID, (chat) => {
        const clonedData = structuredClone(chat);
        const messageEntries = listMessageEntries(clonedData);
        const messageUUIDsSet = new Set(messageUUIDs);
        const matchingEntries = messageEntries.filter(
          (item) => item.message.uuid && messageUUIDsSet.has(item.message.uuid),
        );
        if (matchingEntries.length === 0) return chat;
        const deletedMessageUUIDs = new Set();
        const deletedToolCallIDs = new Set();
        matchingEntries.forEach((item) => {
          const message = item.message;
          deletedMessageUUIDs.add(message.uuid);
          message._markedForDeletion = true;
          if (message.type === "clear-context") {
            const parentArray = item.parentArray;
            const index = parentArray.findIndex((parent) => parent === message);
            for (
              let previousIndex = index - 1;
              previousIndex >= 0 && parentArray[previousIndex].type !== "clear-context";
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
          messageEntries.forEach((item) => {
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
        messageEntries.forEach((item) => {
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
        const deletedUUIDs = [
          ...(chat.syncMetadata?.deletedMessageUUIDs || []),
          ...Array.from(deletedMessageUUIDs),
        ].filter((item, index, list) => list.indexOf(item) === index);
        collectLocalBlobAttachments({
          messages,
        }).forEach((localBlobAttachment) => deleteBlob(localBlobAttachment.localBlobID));
        const syncedBlobs = collectSyncedBlobs({
          messages,
        });
        this._sendEvent("messagesUpdated", clonedData.messages);
        return {
          ...chat,
          messages: clonedData.messages,
          syncMetadata: {
            ...chat.syncMetadata,
            deletedMessageUUIDs: deletedUUIDs.slice(-100),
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
      });
    }
    console.error("deleteMessagesByUUIDs: messageUUIDs must be a non-empty array");
  };
  deleteResponseItem = async ({ messageUUID, responseID }) => {
    if (messageUUID && responseID) {
      return await this._saveChatData(this._chatID, (chat) => {
        const clonedData = structuredClone(chat);
        const messageEntry = listMessageEntries(clonedData).find(
          (item) => item.message.uuid === messageUUID,
        );
        if (!messageEntry) return chat;
        const message = messageEntry.message;
        if (message.type !== "tm_multi_responses") {
          console.error(
            `deleteResponseItem: message ${messageUUID} is not a multi-response message`,
          );
          return chat;
        }
        const matchingResponse = message.responses.find((response) => response.id === responseID);
        if (!matchingResponse) {
          console.error(
            `deleteResponseItem: response ${responseID} not found in message ${messageUUID}`,
          );
          return chat;
        }
        message.responses = message.responses.filter((response) => response.id !== responseID);
        message.primaryResponseID =
          responseID === message.primaryResponseID ? null : message.primaryResponseID;
        const hasNoResponses = message.responses.length === 0;
        if (hasNoResponses) {
          messageEntry.parentArray.splice(
            messageEntry.parentArray.findIndex((parent) => parent.uuid === messageUUID),
            1,
          );
        }
        collectLocalBlobAttachments({
          messages: matchingResponse.messages,
        }).forEach((localBlobAttachment) => deleteBlob(localBlobAttachment.localBlobID));
        const syncedBlobs = collectSyncedBlobs({
          messages: matchingResponse.messages,
        });
        this._sendEvent("messagesUpdated", clonedData.messages);
        return {
          ...chat,
          messages: clonedData.messages,
          syncMetadata: {
            ...chat.syncMetadata,
            deletedMessageUUIDs: hasNoResponses
              ? Array.from(
                  new Set([...(chat.syncMetadata?.deletedMessageUUIDs || []), messageUUID]),
                ).slice(-100)
              : chat.syncMetadata?.deletedMessageUUIDs,
            deletedSyncedBlobIDs: Array.from(
              new Set([
                ...(chat.syncMetadata?.deletedSyncedBlobIDs || []),
                ...syncedBlobs.map((syncedBlob) => syncedBlob.blobID),
              ]),
            ).slice(-100),
            deletedResponseIDs: Array.from(
              new Set([...(chat.syncMetadata?.deletedResponseIDs || []), responseID]),
            ).slice(-100),
          },
          updatedAt: new Date(),
          syncedAt: null,
        };
      });
    }
    console.error("deleteResponseItem: messageUUID and responseID are required");
  };
  reloadMessages = () =>
    this._getLatestChatWithLock((chat) => {
      if (chat) {
        this._sendEvent("messagesUpdated", chat.messages || []);
        this._attachmentRegistry = chat.attachmentRegistry || {};
        this._sendEvent("attachmentRegistryUpdated", this._attachmentRegistry);
      }
    });
  reloadChatAttachmentRegistry = () =>
    this._getLatestChatWithLock((chat) => {
      if (chat) {
        this._attachmentRegistry = chat.attachmentRegistry || {};
        this._sendEvent("attachmentRegistryUpdated", this._attachmentRegistry);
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
      const firstResponseMessage = await this.newGenerator().getFirstResponseMessage({
        model: modelID,
        historyMessages: [
          {
            role: "user",
            content: [
              "<CHAT_HISTORY>",
              toPlainChatMessages(messages)
                .map((plainChatMessage) =>
                  [
                    plainChatMessage.role === "user" ? "User: " : "Assistant: ",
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
      const generatedTitle = getMessageText(firstResponseMessage.content)
        .trim()
        .replace(/^Title: /, "")
        .replace(/^"(.*)"$/, "$1")
        .replace(/[,.;:!?]$/, "")
        .replace(/<think>[\s\S]*?<\/think>/g, "")
        .split(/\s+/)
        .slice(0, 15)
        .join(" ");
      if (generatedTitle) {
        await this.updateChatTitle(generatedTitle);
      }
      return generatedTitle;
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
        const totalTokenUsage = accumulateTokenUsage(chat.tokenUsage, {
          ...usage,
          chatID: this._chatID,
          modelInfo,
        });
        this._sendEvent("tokenUsageUpdated", totalTokenUsage);
        return {
          ...chat,
          tokenUsage: totalTokenUsage,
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
      .map((_activeResponseGenerator) => _activeResponseGenerator.getSerializedState())
      .filter(Boolean),
    mainChatGeneratorID: this._mainChatGenerator?.getID() || null,
  });
}
