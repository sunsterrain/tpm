import type { Message, Plugin } from "../../../shared/types";
import { useLingui } from "@lingui/react";
import { useGenerator } from "../generation/useGenerator.ts";
import { useScreenWakeLock } from "../../../services/browser/useScreenWakeLock.ts";
import { useCallback, useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";

/** A small chat that is not saved: its messages, attachments and the answer being written. */
export function useEmbeddedChatSession({
  plugins,
  pluginsUserSettings,
  defaultModel,
  implicitHistoryMessages,
  initialAttachmentRegistry,
}: {
  plugins: Plugin[];
  pluginsUserSettings: Record<string, Record<string, any>>;
  defaultModel: string;
  implicitHistoryMessages: Message[];
  initialAttachmentRegistry: Record<string, any> | (() => Record<string, any>);
}) {
  const { _ } = useLingui();
  const [model, setModel] = useState(defaultModel);
  const [isResponding, setIsResponding] = useState(false);
  const [addedMessages, setAddedMessages] = useState<any[]>([]);
  const [attachmentRegistry, setAttachmentRegistry] = useState(initialAttachmentRegistry);
  const attachmentRegistryRef = useRef(attachmentRegistry);
  const [chatID, setChatID] = useState<string>(uuidv4 as () => string);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  useScreenWakeLock(isResponding);
  const messageListRef = useRef<any>(undefined);
  const generatorRef = useRef<any>(null);
  const chatInputRef = useRef<HTMLTextAreaElement | null>(null);
  const { availableModels, createGenerator } = useGenerator();
  const scrollToBottom = useCallback(() => {
    if (messageListRef.current) {
      setTimeout(() => {
        messageListRef.current.scrollTo({
          top: messageListRef.current.scrollHeight,
          behavior: "smooth",
        });
      }, 100);
    }
  }, []);
  const getGenerator = useCallback(() => {
    if (generatorRef.current) {
      generatorRef.current.stop();
    }
    const generator = createGenerator({
      chatID,
      pluginsUserSettings,
      plugins,
      getChatAttachmentRegistry: async () => attachmentRegistryRef.current,
      saveChatAttachments: async (newAttachments) => {
        if (generatorRef.current !== generator) return newAttachments;
        const attachmentRegistry = {
          ...attachmentRegistryRef.current,
        };
        for (const item of newAttachments) attachmentRegistry[item.id] ||= item;
        attachmentRegistryRef.current = attachmentRegistry;
        setAttachmentRegistry(attachmentRegistry);
        return newAttachments;
      },
    });
    generatorRef.current = generator;
    const cleanUpCallbacks = [];
    function subscribe(eventName: string, eventHandler: (addedMessages: Message[]) => void) {
      generator.on(eventName, eventHandler);
      cleanUpCallbacks.push(() => generator.off(eventName, eventHandler));
    }
    subscribe("messagesAdded", (addedMessages) => {
      setAddedMessages((previousItems) => [...previousItems, ...addedMessages]);
      scrollToBottom();
    });
    subscribe("closed", () => {
      setIsResponding(false);
      setTimeout(() => {
        chatInputRef.current?.focus();
      }, 100);
    });
    subscribe("error", (error: any) => {
      console.error("Error in generator:", error);
      setErrorMessage(
        error?.message ||
          _({
            id: "Vw8l6h" /* An error occurred */,
          }),
      );
    });
    return generator;
  }, [chatID, plugins, pluginsUserSettings, scrollToBottom, createGenerator, _]);
  useEffect(
    () => () => {
      generatorRef.current?.stop();
    },
    [],
  );
  const lastUserMessage = addedMessages.findLast((addedMessage) => addedMessage.role === "user");
  const runGenerator = (historyMessages: Message[]) =>
    getGenerator().run({
      model,
      pluginUUIDs: plugins.map((plugin: Plugin) => plugin.uuid),
      historyMessages,
      contextVariables: { chatID },
    });

  const sendMessage = (content: any) => {
    if (isResponding || !content) return;
    if (typeof content != "string" && !Array.isArray(content)) {
      setErrorMessage(
        _({
          id: "vxdlS2" /* Invalid message format */,
        }),
      );
      return;
    }
    const userMessage = { role: "user", content };
    runGenerator([...implicitHistoryMessages, ...addedMessages, userMessage]);
    setAddedMessages((previousItems) => [...previousItems, userMessage]);
    scrollToBottom();
    setIsResponding(true);
    setErrorMessage(null);
  };
  const regenerate = () => {
    if (isResponding || !lastUserMessage) return;
    const messagesToAnswer = addedMessages.slice(0, addedMessages.lastIndexOf(lastUserMessage) + 1);
    runGenerator(messagesToAnswer);
    setAddedMessages(messagesToAnswer);
    setErrorMessage("");
    setIsResponding(true);
  };
  const startOver = () => {
    setChatID(uuidv4());
    setAddedMessages([]);
    setErrorMessage("");
    setIsResponding(false);
    generatorRef.current?.stop();
    generatorRef.current = null;
    attachmentRegistryRef.current = initialAttachmentRegistry;
    setAttachmentRegistry(initialAttachmentRegistry);
  };
  return {
    model,
    setModel,
    availableModels,
    isResponding,
    addedMessages,
    attachmentRegistry,
    errorMessage,
    messageListRef,
    chatInputRef,
    canRegenerate: !!lastUserMessage,
    sendMessage,
    regenerate,
    startOver,
  };
}
