import { createSyncExecutor, parseChatHash } from "../../ChatUtilities.jsx";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
export function chatComposerMountEffect({
  _ViewlSRef,
  callback11,
  callback17,
  callback18,
  callback23,
  callback26,
  callback28,
  callback47,
  callback5,
  chatController,
  content,
  customModels2,
  defaultModel,
  divRef5,
  divRef6,
  id,
  isMissing7,
  messages,
  orgDefaultModel,
  orgModelSettings,
  preloadChatData,
  ref2,
  ref4,
  ref6,
  ref7,
  setAttachmentRegistry,
  setChatTitle,
  setCloudStorageExceedPopupData,
  setDefaultModel,
  setEstimatedCost,
  setLoading,
  setMessages,
  setState3,
  setState4,
  setState5,
  setState6,
}) {
  let { exec, returnValues } = createSyncExecutor();
  exec(
    () =>
      void (
        defaultModel &&
        orgModelSettings &&
        !orgModelSettings[defaultModel] &&
        !customModels2?.find((item) => item.id === defaultModel) &&
        setDefaultModel(orgDefaultModel)
      ),
  );
  exec(() => {
    let current;
    (current = ref4.current).onProgress(setState5);
    current.onPendingAttachmentsChanged((value6) => {
      setState4(new Set(value6));
    });
    current.onUploaded(({ attachment, url, blobID }) => {
      setState3((previousState3) =>
        previousState3.map((item) =>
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
    current.onError((value6, value14) => {
      value14
        ? toast.error(value6)
        : toast.error(
            CoreI18n._({
              id: "xC39vd",
              values: {
                errorMessage: value6,
              },
            }),
          );
    });
    current.onUploadFailed(({ attachment, error }) => {
      callback5();
      error === "storage_limit_exceeded" &&
        setCloudStorageExceedPopupData?.({
          exceededAttachment: attachment,
        });
      isMissing7
        ? setState6((previousState6) => {
            previousState6.add(attachment.id);
            return new Set(previousState6);
          })
        : setState3((previousState3) =>
            previousState3.filter((item) => item.id !== attachment.id),
          );
    });
    return () => {
      ref2.current = false;
      current.clearCallbacks();
    };
  });
  exec(() => {
    ref7.current = true;
    return () => {
      ref7.current = false;
    };
  });
  exec(() =>
    (function () {
      let items = [],
        callback6 = (value6, value14) => {
          chatController.on(value6, value14);
          items.push(() => chatController.off(value6, value14));
        };
      callback6("messagesUpdated", (messages2) => {
        setMessages(messages2);
      });
      callback6("attachmentRegistryUpdated", (attachmentRegistry2) => {
        setAttachmentRegistry(attachmentRegistry2);
      });
      callback6("loadingStateUpdated", (loading2) => {
        setLoading(loading2);
      });
      callback6("titleUpdated", (chatTitle2) => {
        setChatTitle(chatTitle2);
      });
      callback6("tokenUsageUpdated", (estimatedCost2) => {
        setEstimatedCost(estimatedCost2);
      });
      if (preloadChatData?.savedControllerState) {
        let { activeResponseGenerators = [] } =
          preloadChatData.savedControllerState;
        activeResponseGenerators.map((activeResponseGenerator) => {
          if (
            chatController
              .getActiveGenerators()
              .find((item) => item.getID() === activeResponseGenerator.id)
          )
            return;
          let value6 = callback23({
            generatorID: activeResponseGenerator.id,
            metadata: activeResponseGenerator.metadata,
          });
          value6.restore(activeResponseGenerator);
          activeResponseGenerator.metadata?.type === "GEN_MAIN_CHAT"
            ? chatController.setMainChatGenerator(value6)
            : activeResponseGenerator.metadata?.type === "GEN_MULTI_RESPONSE" &&
              chatController.setMultiResponseGenerator({
                generator: value6,
                responseID: activeResponseGenerator.metadata?.responseID,
                messageUUID: activeResponseGenerator.metadata?.messageUUID,
                getErrorMessage: callback26,
              });
        });
      }
      chatController.getActiveGenerators().forEach((item) => {
        item.getMetadata()?.type === "GEN_MAIN_CHAT" && callback28(item);
      });
      return () => {
        items.forEach((item) => item());
        chatController.getActiveGenerators().length === 0 &&
          chatController.destroy();
      };
    })(),
  );
  exec(() => {
    var callback6;
    let flag13, value6, value14, setTimeoutResult;
    flag13 = true;
    value6 = (list) => {
      if (list && list.length) {
        if (flag13) {
          flag13 = false;
          return;
        }
        callback18();
      }
    };
    value14 = null;
    callback6 = function (value15, value16) {
      var setTimeoutResult2;
      return function () {
        clearTimeout(setTimeoutResult2);
        var items = Array.prototype.slice.call(arguments);
        items.unshift(this);
        setTimeoutResult2 = setTimeout(
          value16.bind.apply(value16, items),
          value15,
        );
      };
    };
    setTimeoutResult = setTimeout(() => {
      (value14 = new ResizeObserver(callback6(500, value6))).observe(
        divRef5.current,
      );
      value14.observe(divRef6.current);
    }, 1e3);
    return () => {
      value14?.disconnect();
      clearTimeout(setTimeoutResult);
    };
  });
  exec(
    () =>
      void (
        content?.length &&
        ref6.current?.setSelectionRange(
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
        !callback47() &&
        callback11(null, "preload_chat_data")
      ),
  );
  exec(() =>
    (function () {
      let { messageId } = parseChatHash(window.location.href);
      if (messageId) {
        let index = messages.findIndex((message) => message.uuid === messageId),
          message3 = messages[index];
        message3 && _ViewlSRef.current?.scrollToMessageUUID(message3.uuid);
      }
    })(),
  );
  exec(
    () =>
      void setTimeout(() => {
        callback17();
      }, 300),
  );
  exec(() => () => id.current.forEach((item) => item()));
  return () => {
    returnValues.forEach((returnValue) => returnValue());
  };
}
