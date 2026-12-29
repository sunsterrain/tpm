import type { ChatController } from "../../generation/ChatController.ts";
import type { Chat } from "../../../../shared/types";
import type { Attachment, CustomModel, Message } from "../../../../shared/types";
import { createSyncExecutor } from "../../../../shared/utils/asyncTasks.ts";
import { parseChatHash } from "../../history/chatList.ts";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import type { ReactElement, Dispatch, SetStateAction } from "react";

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
}: {
  messageHistoryRef: { current: any };
  scrollChatInstantly: (...args: any[]) => any;
  focusTextInput: (forceFocus?: boolean | undefined) => void;
  updateLastMessageMinHeight: () => void;
  createResponseGenerator: (...args: any[]) => any;
  getErrorMessage: (error: any) => string;
  subscribeToGenerator: (...args: any[]) => void;
  checkIsExampleChat: () => any;
  cancelWaitingSend: () => void;
  chatController: ChatController;
  content: any[];
  customModels: CustomModel[];
  defaultModel: string;
  composerAreaRef: { current: any };
  composerContainerRef: { current: any };
  generatorCleanupsRef: { current: any };
  canUseOwnKeysInChat: boolean;
  messages: Message[];
  orgDefaultModel: string;
  orgModelSettings: any;
  preloadChatData: Chat;
  isSendWaitingRef: { current: any };
  chatUploadsRef: { current: any };
  textInputRef: { current: any };
  composerInputRef: { current: any };
  setAttachmentRegistry: (value: string | boolean | Message[] | Record<string, Attachment>) => void;
  setChatTitle: (value: string | boolean | Message[] | Record<string, Attachment>) => void;
  setCloudStorageExceedPopupData: (value: { exceededAttachment: Attachment }) => void;
  setDefaultModel: (value: string) => void;
  setEstimatedCost: (value: string | boolean | Message[] | Record<string, Attachment>) => void;
  setLoading: (value: any) => void;
  setMessages: (value: string | boolean | Message[] | Record<string, Attachment>) => void;
  setDraftAttachments: Dispatch<any>;
  setPendingUploads: (value: Set<string>) => void;
  setUploadProgressByFile: Dispatch<SetStateAction<Map<any, any>>>;
  setFailedUploads: Dispatch<SetStateAction<Set<any>>>;
}) {
  const { exec, returnValues } = createSyncExecutor();
  exec(() => {
    if (
      defaultModel &&
      orgModelSettings &&
      !orgModelSettings[defaultModel] &&
      !customModels?.find((customModel: CustomModel) => customModel.id === defaultModel)
    ) {
      setDefaultModel(orgDefaultModel);
    }
  });
  exec(() => {
    const chatUploads = chatUploadsRef.current;
    chatUploads.onProgress(setUploadProgressByFile);
    chatUploads.onPendingAttachmentsChanged((pendingAttachments: Iterable<string>) => {
      setPendingUploads(new Set(pendingAttachments));
    });
    chatUploads.onUploaded(
      ({ attachment, url, blobID }: { attachment: Attachment; url: string; blobID: string }) => {
        setDraftAttachments((previousState: any[]) =>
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
      },
    );
    chatUploads.onError(
      (
        errorMessage: string | ReactElement | ((arg: any) => string | ReactElement | null),
        showToast: boolean,
      ) => {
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
      },
    );
    chatUploads.onUploadFailed(({ attachment, error }: { attachment: Attachment; error: any }) => {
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
        setDraftAttachments((previousState: any[]) =>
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
    const unsubscribers: any[] = [];
    const subscribe = (
      eventName: string,
      listener: (messages: Message[] | Record<string, Attachment> | boolean | string) => void,
    ) => {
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
            .find((activeGenerator: any) => activeGenerator.getID() === activeResponseGenerator.id)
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
            responseID: activeResponseGenerator.metadata?.responseID!,
            messageUUID: activeResponseGenerator.metadata?.messageUUID!,
            getErrorMessage,
          });
        }
      });
    }
    chatController.getActiveGenerators().forEach((activeGenerator: any) => {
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
    const handleResize = (list: any[]) => {
      if (list && list.length) {
        if (isFirstResize) {
          isFirstResize = false;
          return;
        }
        updateLastMessageMinHeight();
      }
    };
    let resizeObserver: any = null;
    const debounce = function (delay: number, task: any) {
      let timeoutID: any;
      return function (this: any) {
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
      const messageIndex = messages.findIndex((message: Message) => message.uuid === messageId);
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
  exec(() => () => generatorCleanupsRef.current.forEach((item: () => void) => item()));
  return () => {
    returnValues.forEach((returnValue) => returnValue());
  };
}
