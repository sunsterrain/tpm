import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { useLingui, Trans } from "@lingui/react";
import { ConversationMessages } from "../MessageContent.jsx";
import { AttachmentViewerProvider } from "./AttachmentAndImageViewer.jsx";
import { useGenerator } from "../ModelResponse.jsx";
import {
  useScreenWakeLock,
  BroomIcon,
} from "../state/ScreenWakeLockAndIcon.jsx";
import { useCallback, useEffect, useRef, useState } from "react";
import { tryParseJson, o_ as ChatUtilities_o_ } from "../ChatUtilities.jsx";
import { v4 as uuidv4 } from "uuid";
import { ModelSelector } from "../providers/ModelSelector.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { DocumentUploadAndTextInput } from "../attachments/DocumentUploadAndTextInput.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
function EmbeddedChat({
  plugins = [],
  pluginsUserSettings = {},
  onToolCallDetailsClick,
  defaultModel = "gpt-4o",
  onModelChange,
  withBorders = true,
  showRegenerate = true,
  showModelPicker = true,
  maxHeight,
  emptyPlaceholder,
  defaultInputText,
  implicitHistoryMessages = [],
  initialAttachmentRegistry = {},
  onEscapeWithoutContent,
}) {
  const { _ } = useLingui();
  const [model, setModel] = useState(defaultModel);
  const [isDisabled, setIsDisabled] = useState(false);
  const [items, setItems] = useState([]);
  const [attachmentRegistry, setAttachmentRegistry] = useState(
    initialAttachmentRegistry,
  );
  const attachmentRegistryRef = useRef(attachmentRegistry);
  const [chatID, setChatID] = useState(uuidv4);
  const [errorMessage, setErrorMessage] = useState(null);
  useScreenWakeLock(isDisabled);
  const divRef = useRef();
  const generatorRef = useRef(null);
  const documentUploadAndTextInputRef = useRef(null);
  const { availableModels, createGenerator } = useGenerator();
  const scrollToBottom = useCallback(() => {
    if (divRef.current) {
      setTimeout(() => {
        divRef.current.scrollTo({
          top: divRef.current.scrollHeight,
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
    function subscribe(eventName, eventHandler) {
      generator.on(eventName, eventHandler);
      cleanUpCallbacks.push(() => generator.off(eventName, eventHandler));
    }
    subscribe("messagesAdded", (addedMessages) => {
      setItems((previousItems) => [...previousItems, ...addedMessages]);
      scrollToBottom();
    });
    subscribe("closed", () => {
      setIsDisabled(false);
      setTimeout(() => {
        documentUploadAndTextInputRef.current?.focus();
      }, 100);
    });
    subscribe("error", (error) => {
      console.error("Error in generator:", error);
      setErrorMessage(
        error?.message ||
          _({
            id: "Vw8l6h" /* An error occurred */,
          }),
      );
    });
    return generator;
  }, [
    chatID,
    plugins,
    pluginsUserSettings,
    scrollToBottom,
    createGenerator,
    _,
  ]);
  useEffect(
    () => () => {
      generatorRef.current?.stop();
    },
    [],
  );
  const getToolResultMessage = useCallback(
    (toolCall) =>
      items.find(
        (item) => item.role === "tool" && item.tool_call_id === toolCall?.id,
      ),
    [items],
  );
  const handleToolCallClick = useCallback(
    ({ toolCall }) => {
      const toolResultMessage = getToolResultMessage(toolCall);
      onToolCallDetailsClick?.({
        functionArguments: tryParseJson(toolCall.function.arguments),
        toolResponse: ChatUtilities_o_(toolResultMessage),
        error:
          toolResultMessage?.format === "error"
            ? toolResultMessage.content ||
              _({
                id: "OvFVjH" /* Tool execution failed */,
              })
            : null,
      });
    },
    [getToolResultMessage, onToolCallDetailsClick, _],
  );
  const lookupPluginByCallParam = useCallback(
    (toolCall) =>
      toolCall.pluginUUID
        ? plugins.find((plugin) => plugin.uuid === toolCall.pluginUUID)
        : toolCall.function
          ? plugins.find((plugin) =>
              Array.isArray(plugin.mcpDetails?.tools)
                ? plugin.mcpDetails.tools.some(
                    (tool) => tool === toolCall.function.name,
                  )
                : plugin.id === toolCall.function.name,
            )
          : undefined,
    [plugins],
  );
  const found = items
    .slice()
    .reverse()
    .find((item) => item.role === "user");
  const columnNode = (
    <Column
      gap="4"
      padding="4"
      fullHeight
      className={joinClassNames(
        "bg-white dark:bg-white/5",
        withBorders
          ? "border border-slate-200 dark:border-white/10 rounded-xl"
          : "",
      )}
      style={{
        maxHeight: maxHeight || "80vh",
      }}
    >
      {plugins.length || showModelPicker ? (
        <SplitRow gap="4" wrapItems>
          {plugins.length ? (
            <Stack space="1">
              <Stack textSize="xs" weight="semibold">
                <Trans id="SQGxEV" /* Enabled plugins */ />
              </Stack>
              <Row justify="start" gap="4" wrapItems>
                {plugins.map((plugin) => (
                  <Stack
                    textSize="sm"
                    className="text-slate-500"
                    layout="inline"
                    align="center"
                    justify="start"
                    gap="2"
                    key={plugin.uuid}
                  >
                    <PluginIcon plugin={plugin} />
                    <span>{plugin.title}</span>
                  </Stack>
                ))}
              </Row>
            </Stack>
          ) : (
            <div />
          )}
          {showModelPicker ? (
            <Row justify="end">
              <Row justify="end" gap="2" className="max-w-sm">
                <ModelSelector
                  model={model}
                  setModel={(model) => {
                    setModel(model);
                    onModelChange?.(model);
                  }}
                  allModels={availableModels}
                  size="small"
                />
                <ThemedButton
                  data-element-id="simple-chat-clear-context-button"
                  onClick={() => {
                    setChatID(uuidv4());
                    setItems([]);
                    setErrorMessage("");
                    setIsDisabled(false);
                    generatorRef.current?.stop();
                    generatorRef.current = null;
                    attachmentRegistryRef.current = initialAttachmentRegistry;
                    setAttachmentRegistry(initialAttachmentRegistry);
                  }}
                  theme="white"
                  className="!w-10 !px-0 !aspect-square"
                  data-tooltip-id="global"
                  data-tooltip-content={_({
                    id: "B3nz9K" /* Clear context */,
                  })}
                >
                  <BroomIcon className="w-5 h-5" />
                </ThemedButton>
              </Row>
            </Row>
          ) : null}
        </SplitRow>
      ) : null}
      <Stack
        ref={divRef}
        className="max-w-2xl"
        mx="auto"
        fullWidth
        extraClassName="flex-grow"
        overflow="yAuto"
        scrollbar
      >
        {items.length === 0 ? (
          <Stack
            textAlign="center"
            className="text-slate-500 dark:text-slate-400"
            px="4"
            pb="4"
            pt="1"
            extraClassName="italic"
            textSize="sm"
          >
            {emptyPlaceholder ||
              _({
                id: "lOG7Xw" /* No messages yet. Start the conversation! */,
              })}
          </Stack>
        ) : null}
        {items.map((item, index) => (
          <Stack px="4" rounded="lg" mb="2" key={index}>
            <ConversationMessages
              fontSize="small"
              message={item}
              showActions={false}
              showAvatar={false}
              showThinkingBlock={true}
              onToolCallClick={handleToolCallClick}
              getToolResultMessage={getToolResultMessage}
              lookupPluginByCallParam={lookupPluginByCallParam}
            />
          </Stack>
        ))}
        {errorMessage ? (
          <Stack
            px="4"
            py="2"
            className="bg-red-100 text-red-800"
            rounded="lg"
            mb="2"
          >
            <Paragraph scale="sm">{errorMessage}</Paragraph>
          </Stack>
        ) : null}
        {isDisabled ? (
          <Stack px="6" my="4">
            <LoadingSpinner />
          </Stack>
        ) : null}
      </Stack>
      <div>
        <DocumentUploadAndTextInput
          ref={documentUploadAndTextInputRef}
          onSend={(event) => {
            ((text) => {
              if (isDisabled || !text) return;
              const options =
                typeof text == "string" || Array.isArray(text)
                  ? {
                      role: "user",
                      content: text,
                    }
                  : null;
              if (options) {
                getGenerator().run({
                  model,
                  pluginUUIDs: plugins.map((plugin) => plugin.uuid),
                  historyMessages: [
                    ...implicitHistoryMessages,
                    ...items,
                    options,
                  ],
                  contextVariables: {
                    chatID,
                  },
                });
                setItems((previousItems) => [...previousItems, options]);
                scrollToBottom();
                setIsDisabled(true);
                setErrorMessage(null);
              } else
                setErrorMessage(
                  _({
                    id: "vxdlS2" /* Invalid message format */,
                  }),
                );
            })(event);
          }}
          showRegenerate={showRegenerate && !!found}
          onRegenerate={() => {
            if (isDisabled) return;
            const found = items
              .slice()
              .reverse()
              .find((item) => item.role === "user");
            if (!found) return;
            const index = items.lastIndexOf(found);
            const sliced = items.slice(0, index + 1);
            getGenerator().run({
              model,
              pluginUUIDs: plugins.map((plugin) => plugin.uuid),
              historyMessages: sliced,
              contextVariables: {
                chatID,
              },
            });
            setItems(sliced);
            setErrorMessage("");
            setIsDisabled(true);
          }}
          disabled={isDisabled}
          defaultInputText={defaultInputText}
          onEscapeWithoutContent={onEscapeWithoutContent}
        />
      </div>
    </Column>
  );
  return (
    <AttachmentViewerProvider attachmentRegistry={attachmentRegistry}>
      {columnNode}
    </AttachmentViewerProvider>
  );
}
export { EmbeddedChat };
