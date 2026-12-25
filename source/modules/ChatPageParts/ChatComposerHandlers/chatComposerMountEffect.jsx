import { createSyncExecutor, parseChatHash } from "../../ChatUtilities.jsx";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
export function chatComposerMountEffect({
  _ViewlSRef,
  scrollChatInstantly,
  focusTextInput,
  updateCount,
  getResponseGenerator,
  getErrorMessage,
  handleSubscribeToGenerator,
  isChatID,
  cancelWaitingSend,
  chatController,
  content,
  customModels2: customModels,
  defaultModel,
  composerAreaRef,
  composerContainerRef,
  id,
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
  exec(
    () =>
      void (
        defaultModel &&
        orgModelSettings &&
        !orgModelSettings[defaultModel] &&
        !customModels?.find((customModel) => customModel.id === defaultModel) &&
        setDefaultModel(orgDefaultModel)
      ),
  );
  exec(() => {
    let current;
    current = chatUploadsRef.current;
    current.onProgress(setUploadProgressByFile);
    current.onPendingAttachmentsChanged((pendingAttachments) => {
      setPendingUploads(new Set(pendingAttachments));
    });
    current.onUploaded(({ attachment, url, blobID }) => {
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
    current.onError((errorMessage, showToast) => {
      if (showToast) {
        toast.error(errorMessage);
      } else {
        toast.error(
          CoreI18n._({
            id: "xC39vd" /* Attachment upload failed due to unexpected error. {errorMessage} */,
            values: {
              errorMessage,
            },
          }),
        );
      }
    });
    current.onUploadFailed(({ attachment, error }) => {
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
      current.clearCallbacks();
    };
  });
  exec(() => {
    composerInputRef.current = true;
    return () => {
      composerInputRef.current = false;
    };
  });
  exec(() =>
    (function () {
      const items = [];
      const subscribe = (eventName, listener) => {
        chatController.on(eventName, listener);
        items.push(() => chatController.off(eventName, listener));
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
        const { activeResponseGenerators = [] } =
          preloadChatData.savedControllerState;
        activeResponseGenerators.map((activeResponseGenerator) => {
          if (
            chatController
              .getActiveGenerators()
              .find(
                (activeGenerator) =>
                  activeGenerator.getID() === activeResponseGenerator.id,
              )
          )
            return;
          const generator = getResponseGenerator({
            generatorID: activeResponseGenerator.id,
            metadata: activeResponseGenerator.metadata,
          });
          generator.restore(activeResponseGenerator);
          if (activeResponseGenerator.metadata?.type === "GEN_MAIN_CHAT") {
            chatController.setMainChatGenerator(generator);
          } else if (
            activeResponseGenerator.metadata?.type === "GEN_MULTI_RESPONSE"
          ) {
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
          handleSubscribeToGenerator(activeGenerator);
        }
      });
      return () => {
        items.forEach((item) => item());
        if (chatController.getActiveGenerators().length === 0) {
          chatController.destroy();
        }
      };
    })(),
  );
  exec(() => {
    let isFirstResize = true;
    const handleResize = (list) => {
      if (list && list.length) {
        if (isFirstResize) {
          isFirstResize = false;
          return;
        }
        updateCount();
      }
    };
    let resizeObserver = null;
    const debounce = function (delay, task) {
      let setTimeoutResult;
      return function () {
        clearTimeout(setTimeoutResult);
        const items = Array.prototype.slice.call(arguments);
        items.unshift(this);
        setTimeoutResult = setTimeout(task.bind.apply(task, items), delay);
      };
    };
    const setTimeoutResult = setTimeout(() => {
      resizeObserver = new ResizeObserver(debounce(500, handleResize));
      resizeObserver.observe(composerAreaRef.current);
      resizeObserver.observe(composerContainerRef.current);
    }, 1e3);
    return () => {
      resizeObserver?.disconnect();
      clearTimeout(setTimeoutResult);
    };
  });
  exec(
    () =>
      void (
        content?.length &&
        textInputRef.current?.setSelectionRange(
          content.length,
          content.length,
          "forward",
        )
      ),
  );
  exec(
    () =>
      void (
        preloadChatData &&
        !isChatID() &&
        scrollChatInstantly(null, "preload_chat_data")
      ),
  );
  exec(() =>
    (function () {
      const { messageId } = parseChatHash(window.location.href);
      if (messageId) {
        const index = messages.findIndex(
          (message) => message.uuid === messageId,
        );
        const message = messages[index];
        if (message) {
          _ViewlSRef.current?.scrollToMessageUUID(message.uuid);
        }
      }
    })(),
  );
  exec(
    () =>
      void setTimeout(() => {
        focusTextInput();
      }, 300),
  );
  exec(() => () => id.current.forEach((item) => item()));
  return () => {
    returnValues.forEach((returnValue) => returnValue());
  };
}
