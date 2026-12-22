import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { ConversationMessages } from "../MessageContent.jsx";
import { AttachmentViewerProvider } from "./AttachmentAndImageViewer.jsx";
import { useGenerator } from "../ModelResponse.jsx";
import { ScreenWakeLockAndIcon } from "../state/ScreenWakeLockAndIcon.jsx";
import * as React from "react";
import { BroomIcon } from "../state/ScreenWakeLockAndIcon.jsx";
import {
  tryParseJson,
  o_ as ChatUtilities_o_,
  joinClassNames,
} from "../ChatUtilities.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { ModelSelector } from "../providers/ModelSelector.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { DocumentUploadAndTextInput } from "../attachments/DocumentUploadAndTextInput.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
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
  let { _: _ } = useLingui(),
    [model, setModel] = React.useState(defaultModel),
    [isDisabled, setIsDisabled] = React.useState(false),
    [items, setItems] = React.useState([]),
    [attachmentRegistry, setAttachmentRegistry] = React.useState(
      initialAttachmentRegistry,
    ),
    ref = React.useRef(attachmentRegistry),
    [state, setState] = React.useState(uuidv4),
    [state2, setState2] = React.useState(null);
  ScreenWakeLockAndIcon(isDisabled);
  let divRef = React.useRef(),
    ref2 = React.useRef(null),
    ref3 = React.useRef(null),
    { availableModels, createGenerator } = useGenerator(),
    callback = React.useCallback(() => {
      divRef.current &&
        setTimeout(() => {
          divRef.current.scrollTo({
            top: divRef.current.scrollHeight,
            behavior: "smooth",
          });
        }, 100);
    }, []),
    callback2 = React.useCallback(() => {
      ref2.current && ref2.current.stop();
      let generator = createGenerator({
        chatID: state,
        pluginsUserSettings,
        plugins,
        getChatAttachmentRegistry: async () => ref.current,
        saveChatAttachments: async (items2) => {
          if (ref2.current !== generator) return items2;
          let attachmentRegistry2 = {
            ...ref.current,
          };
          for (let item of items2) attachmentRegistry2[item.id] ||= item;
          ref.current = attachmentRegistry2;
          setAttachmentRegistry(attachmentRegistry2);
          return items2;
        },
      });
      ref2.current = generator;
      let items3 = [];
      function callback3(value, value2) {
        generator.on(value, value2);
        items3.push(() => generator.off(value, value2));
      }
      callback3("messagesAdded", (items2) => {
        setItems((previousItems) => [...previousItems, ...items2]);
        callback();
      });
      callback3("closed", () => {
        setIsDisabled(false);
        setTimeout(() => {
          ref3.current?.focus();
        }, 100);
      });
      callback3("error", (value) => {
        console.error("Error in generator:", value);
        setState2(
          value?.message ||
            _({
              id: "Vw8l6h",
            }),
        );
      });
      return generator;
    }, [state, plugins, pluginsUserSettings, callback, createGenerator, _]);
  React.useEffect(
    () => () => {
      ref2.current?.stop();
    },
    [],
  );
  let getToolResultMessage = React.useCallback(
      (value) =>
        items.find(
          (item) => item.role === "tool" && item.tool_call_id === value?.id,
        ),
      [items],
    ),
    handleToolCallClick = React.useCallback(
      ({ toolCall }) => {
        let toolResultMessage = getToolResultMessage(toolCall);
        onToolCallDetailsClick?.({
          functionArguments: tryParseJson(toolCall.function.arguments),
          toolResponse: ChatUtilities_o_(toolResultMessage),
          error:
            toolResultMessage?.format === "error"
              ? toolResultMessage.content ||
                _({
                  id: "OvFVjH",
                })
              : null,
        });
      },
      [getToolResultMessage, onToolCallDetailsClick, _],
    ),
    lookupPluginByCallParam = React.useCallback(
      (value) =>
        value.pluginUUID
          ? plugins.find((plugin) => plugin.uuid === value.pluginUUID)
          : value.function
            ? plugins.find((plugin) =>
                Array.isArray(plugin.mcpDetails?.tools)
                  ? plugin.mcpDetails.tools.some(
                      (tool) => tool === value.function.name,
                    )
                  : plugin.id === value.function.name,
              )
            : undefined,
      [plugins],
    ),
    found = items
      .slice()
      .reverse()
      .find((item) => item.role === "user"),
    value3 = (
      <Stack
        layout="column"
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
          <Stack
            layout="row"
            align="center"
            justify="between"
            gap="4"
            wrapItems
          >
            {plugins.length ? (
              <Stack space="1">
                <Stack textSize="xs" weight="semibold">
                  <Trans id="SQGxEV" />
                </Stack>
                <Stack
                  layout="row"
                  align="center"
                  justify="start"
                  gap="4"
                  wrapItems
                >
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
                </Stack>
              </Stack>
            ) : (
              <div />
            )}
            {showModelPicker ? (
              <Stack layout="row" align="center" justify="end">
                <Stack
                  layout="row"
                  align="center"
                  justify="end"
                  gap="2"
                  className="max-w-sm"
                >
                  <ModelSelector
                    model={model}
                    setModel={(model2) => {
                      setModel(model2);
                      onModelChange?.(model2);
                    }}
                    allModels={availableModels}
                    size="small"
                  />
                  <ThemedButton
                    data-element-id="simple-chat-clear-context-button"
                    onClick={() => {
                      setState(uuidv4());
                      setItems([]);
                      setState2("");
                      setIsDisabled(false);
                      ref2.current?.stop();
                      ref2.current = null;
                      ref.current = initialAttachmentRegistry;
                      setAttachmentRegistry(initialAttachmentRegistry);
                    }}
                    theme="white"
                    className="!w-10 !px-0 !aspect-square"
                    data-tooltip-id="global"
                    data-tooltip-content={_({
                      id: "B3nz9K",
                    })}
                  >
                    <BroomIcon className="w-5 h-5" />
                  </ThemedButton>
                </Stack>
              </Stack>
            ) : null}
          </Stack>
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
                  id: "lOG7Xw",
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
          {state2 ? (
            <Stack
              px="4"
              py="2"
              className="bg-red-100 text-red-800"
              rounded="lg"
              mb="2"
            >
              <Text as="p" scale="sm">
                {state2}
              </Text>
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
            ref={ref3}
            onSend={(event) => {
              ((text) => {
                if (isDisabled || !text) return;
                let options =
                  typeof text == "string" || Array.isArray(text)
                    ? {
                        role: "user",
                        content: text,
                      }
                    : null;
                if (options) {
                  callback2().run({
                    model,
                    pluginUUIDs: plugins.map((plugin) => plugin.uuid),
                    historyMessages: [
                      ...implicitHistoryMessages,
                      ...items,
                      options,
                    ],
                    contextVariables: {
                      chatID: state,
                    },
                  });
                  setItems((previousItems) => [...previousItems, options]);
                  callback();
                  setIsDisabled(true);
                  setState2(null);
                } else
                  setState2(
                    _({
                      id: "vxdlS2",
                    }),
                  );
              })(event);
            }}
            showRegenerate={showRegenerate && !!found}
            onRegenerate={() => {
              if (isDisabled) return;
              let found2 = items
                .slice()
                .reverse()
                .find((item) => item.role === "user");
              if (!found2) return;
              let index = items.lastIndexOf(found2),
                sliced = items.slice(0, index + 1);
              callback2().run({
                model,
                pluginUUIDs: plugins.map((plugin) => plugin.uuid),
                historyMessages: sliced,
                contextVariables: {
                  chatID: state,
                },
              });
              setItems(sliced);
              setState2("");
              setIsDisabled(true);
            }}
            disabled={isDisabled}
            defaultInputText={defaultInputText}
            onEscapeWithoutContent={onEscapeWithoutContent}
          />
        </div>
      </Stack>
    );
  return (
    <AttachmentViewerProvider attachmentRegistry={attachmentRegistry}>
      {value3}
    </AttachmentViewerProvider>
  );
}
export { EmbeddedChat };
