import { createSyncExecutor } from "../../../../shared/utils/asyncTasks.js";
import { parseChatHash } from "../../history/chatList.js";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";

export function connectChatController({
  messageHistoryRef,
  scrollChatInstantly,
  focusTextInput,
  updateLastMessageMinHeight,
  createResponseGenerator,
  getErrorMessage,
  subscribeToGenerator,
  checkIsExampleChat,
  cancelWaitingSend,
  chatController,
  content,
  customModels,
  defaultModel,
  composerAreaRef,
  composerContainerRef,
  generatorCleanupsRef,
  canUseOwnKeysInChat,
  messages,
  orgDefaultModel,
  orgModelSettings,
  preloadChatData,
  isSendWaitingRef,
  chatUploadsRef,
  textInputRef,
  composerInputRef,
  setAttachmentRegistry,
  setChatTitle,
  setCloudStorageExceedPopupData,
  setDefaultModel,
  setEstimatedCost,
  setLoading,
  setMessages,
  setDraftAttachments,
  setPendingUploads,
  setUploadProgressByFile,
  setFailedUploads,
}) {
  const { exec, returnValues } = createSyncExecutor();
  exec(() => {
    if (
      defaultModel &&
      orgModelSettings &&
      !orgModelSettings[defaultModel] &&
      !customModels?.find((customModel) => customModel.id === defaultModel)
    ) {
      setDefaultModel(orgDefaultModel);
    }
  });
  exec(() => {
    const chatUploads = chatUploadsRef.current;
    chatUploads.onProgress(setUploadProgressByFile);
    chatUploads.onPendingAttachmentsChanged((pendingAttachments) => {
      setPendingUploads(new Set(pendingAttachments));
    });
    chatUploads.onUploaded(({ attachment, url, blobID }) => {
      setDraftAttachments((previousState) =>
        previousState.map((item) =>
          item.id === attachment.id
            ? {
                ...item,
                metadata: {
                  ...item.metadata,
                  base64: undefined,
                  localBlobID: undefined,
                },
                text: item.type === "tm_text_file" ? undefined : item.text,
                sync: {
                  at: new Date(),
                  blobID,
                  url,
                },
              }
            : item,
        ),
      );
    });
    chatUploads.onError((errorMessage, showToast) => {
      if (showToast) {
        toast.error(errorMessage);
      } else {
        toast.error(
          i18n._({
            id: "xC39vd" /* Attachment upload failed due to unexpected error. {errorMessage} */,
            values: {
              errorMessage,
            },
          }),
        );
      }
    });
    chatUploads.onUploadFailed(({ attachment, error }) => {
      cancelWaitingSend();
      if (error === "storage_limit_exceeded") {
        setCloudStorageExceedPopupData?.({
          exceededAttachment: attachment,
        });
      }
      if (canUseOwnKeysInChat) {
        setFailedUploads((previousState) => {
          previousState.add(attachment.id);
          return new Set(previousState);
        });
      } else {
        setDraftAttachments((previousState) =>
          previousState.filter((item) => item.id !== attachment.id),
        );
      }
    });
    return () => {
      isSendWaitingRef.current = false;
      chatUploads.clearCallbacks();
    };
  });
  exec(() => {
    composerInputRef.current = true;
    return () => {
      composerInputRef.current = false;
    };
  });
  exec(() => {
    const unsubscribers = [];
    const subscribe = (eventName, listener) => {
      chatController.on(eventName, listener);
      unsubscribers.push(() => chatController.off(eventName, listener));
    };
    subscribe("messagesUpdated", (messages) => {
      setMessages(messages);
    });
    subscribe("attachmentRegistryUpdated", (attachmentRegistry) => {
      setAttachmentRegistry(attachmentRegistry);
    });
    subscribe("loadingStateUpdated", (loading) => {
      setLoading(loading);
    });
    subscribe("titleUpdated", (chatTitle) => {
      setChatTitle(chatTitle);
    });
    subscribe("tokenUsageUpdated", (estimatedCost) => {
      setEstimatedCost(estimatedCost);
    });
    if (preloadChatData?.savedControllerState) {
      const { activeResponseGenerators = [] } = preloadChatData.savedControllerState;
      activeResponseGenerators.map((activeResponseGenerator) => {
        if (
          chatController
            .getActiveGenerators()
            .find((activeGenerator) => activeGenerator.getID() === activeResponseGenerator.id)
        )
          return;
        const generator = createResponseGenerator({
          generatorID: activeResponseGenerator.id,
          metadata: activeResponseGenerator.metadata,
        });
        generator.restore(activeResponseGenerator);
        if (activeResponseGenerator.metadata?.type === "GEN_MAIN_CHAT") {
          chatController.setMainChatGenerator(generator);
        } else if (activeResponseGenerator.metadata?.type === "GEN_MULTI_RESPONSE") {
          chatController.setMultiResponseGenerator({
            generator,
            responseID: activeResponseGenerator.metadata?.responseID,
            messageUUID: activeResponseGenerator.metadata?.messageUUID,
            getErrorMessage,
          });
        }
      });
    }
    chatController.getActiveGenerators().forEach((activeGenerator) => {
      if (activeGenerator.getMetadata()?.type === "GEN_MAIN_CHAT") {
        subscribeToGenerator(activeGenerator);
      }
    });
    return () => {
      unsubscribers.forEach((item) => item());
      if (chatController.getActiveGenerators().length === 0) {
        chatController.destroy();
      }
    };
  });
  exec(() => {
    let isFirstResize = true;
    const handleResize = (list) => {
      if (list && list.length) {
        if (isFirstResize) {
          isFirstResize = false;
          return;
        }
        updateLastMessageMinHeight();
      }
    };
    let resizeObserver = null;
    const debounce = function (delay, task) {
      let timeoutID;
      return function () {
        clearTimeout(timeoutID);
        const boundArguments = Array.prototype.slice.call(arguments);
        boundArguments.unshift(this);
        timeoutID = setTimeout(task.bind.apply(task, boundArguments), delay);
      };
    };
    const timeoutID = setTimeout(() => {
      resizeObserver = new ResizeObserver(debounce(500, handleResize));
      resizeObserver.observe(composerAreaRef.current);
      resizeObserver.observe(composerContainerRef.current);
    }, 1000);
    return () => {
      resizeObserver?.disconnect();
      clearTimeout(timeoutID);
    };
  });
  exec(() => {
    if (content?.length) {
      textInputRef.current?.setSelectionRange(content.length, content.length, "forward");
    }
  });
  exec(() => {
    if (preloadChatData && !checkIsExampleChat()) {
      scrollChatInstantly(null, "preload_chat_data");
    }
  });
  exec(() => {
    const { messageId } = parseChatHash(window.location.href);
    if (messageId) {
      const messageIndex = messages.findIndex((message) => message.uuid === messageId);
      const message = messages[messageIndex];
      if (message) {
        messageHistoryRef.current?.scrollToMessageUUID(message.uuid);
      }
    }
  });
  exec(() => {
    setTimeout(() => {
      focusTextInput();
    }, 300);
  });
  exec(() => () => generatorCleanupsRef.current.forEach((item) => item()));
  return () => {
    returnValues.forEach((returnValue) => returnValue());
  };
}
