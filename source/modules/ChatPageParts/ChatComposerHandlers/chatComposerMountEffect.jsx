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
  divRef5: divRef,
  composerContainerRef: divRef6,
  id,
  isMissing7: isMissing,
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
  setDraftAttachments: setState,
  setPendingUploads: setState4,
  setUploadProgressByFile: setState5,
  setState6,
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
    current.onProgress(setState5);
    current.onPendingAttachmentsChanged((value6) => {
      setState4(new Set(value6));
    });
    current.onUploaded(({ attachment, url, blobID }) => {
      setState((previousState) =>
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
    current.onError((errorMessage, value14) => {
      if (value14) {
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
      if (isMissing) {
        setState6((previousState) => {
          previousState.add(attachment.id);
          return new Set(previousState);
        });
      } else {
        setState((previousState) =>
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
      const callback6 = (value6, value14) => {
        chatController.on(value6, value14);
        items.push(() => chatController.off(value6, value14));
      };
      callback6("messagesUpdated", (messages) => {
        setMessages(messages);
      });
      callback6("attachmentRegistryUpdated", (attachmentRegistry) => {
        setAttachmentRegistry(attachmentRegistry);
      });
      callback6("loadingStateUpdated", (loading) => {
        setLoading(loading);
      });
      callback6("titleUpdated", (chatTitle) => {
        setChatTitle(chatTitle);
      });
      callback6("tokenUsageUpdated", (estimatedCost) => {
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
    let flag13 = true;
    const value6 = (list) => {
      if (list && list.length) {
        if (flag13) {
          flag13 = false;
          return;
        }
        updateCount();
      }
    };
    let resizeObserver = null;
    const callback6 = function (value15, value16) {
      let setTimeoutResult;
      return function () {
        clearTimeout(setTimeoutResult);
        const items = Array.prototype.slice.call(arguments);
        items.unshift(this);
        setTimeoutResult = setTimeout(
          value16.bind.apply(value16, items),
          value15,
        );
      };
    };
    const setTimeoutResult = setTimeout(() => {
      resizeObserver = new ResizeObserver(callback6(500, value6));
      resizeObserver.observe(divRef.current);
      resizeObserver.observe(divRef6.current);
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
