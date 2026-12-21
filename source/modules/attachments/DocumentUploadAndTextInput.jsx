import { ThemedButton } from "../ui/ThemedButton.jsx";
import "react/jsx-runtime";
import { AttachmentAndImageViewer } from "../chat/AttachmentAndImageViewer.jsx";
import ReactTextareaAutosizeReactTextareaAutosize from "react-textarea-autosize";
import { toast } from "react-hot-toast";
import { useLingui, Trans } from "@lingui/react";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "./AttachmentContentBuilders.jsx";
import { fileToAttachment } from "./AttachmentContentBuilders.jsx";
import { estimateTokenCountMemoized } from "./TextRangeExtractor.jsx";
import { ChatStorageSection8 as ChatStorageSection8Import } from "../ChatStorage.jsx";
import { saveBlob as ChatStorage_y } from "../ChatStorage.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import * as React from "react";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
function RepeatIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill="currentColor">
        <polyline
          fill="none"
          points="9.75 11.25 7.258 13.742 9.75 16.235"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="8.25 6.742 10.742 4.25 8.25 1.758"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M13.75,4.25c1.105,0,2,.895,2,2v5.5c0,1.105-.895,2-2,2H7.258"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M4.25,13.75c-1.105,0-2-.895-2-2V6.25c0-1.105,.895-2,2-2h6.492"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
var AttachmentContentBuildersApi = AttachmentContentBuildersApiImport;
var ChatStorageSection8 = ChatStorageSection8Import;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
import { createUploadDocumentButtonView } from "./DocumentUploadAndTextInputParts/UploadDocumentButtonView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
let UploadDocumentButtonView = createUploadDocumentButtonView();
let DocumentUploadAndTextInput = React.forwardRef(function (
  {
    onSend,
    disabled,
    showRegenerate,
    onRegenerate,
    defaultInputText,
    onEscapeWithoutContent,
  },
  value,
) {
  let { i18n, _: _10 } = useLingui(),
    [items, setItems] = React.useState([]),
    [value2, setValue2] = React.useState(defaultInputText || ""),
    ref = React.useRef();
  React.useImperativeHandle(value, () => ({
    focus: () => {
      ref.current?.focus();
    },
  }));
  React.useEffect(() => {
    if (defaultInputText) {
      setValue2(defaultInputText);
      ref.current?.focus();
      let length = defaultInputText.length;
      ref.current?.setSelectionRange(length, length);
    }
  }, [defaultInputText]);
  let callback = () => {
      let list = [
        ...(value2.trim()
          ? [
              {
                type: "text",
                text: value2,
              },
            ]
          : []),
        ...items,
      ];
      if (list.length) {
        setValue2("");
        setItems([]);
        onSend(list);
      }
    },
    handlePaste = async (event) => {
      if (
        Array.from(event.clipboardData.items).find(
          (item) => "text/plain" === item.type,
        )
      ) {
        let list = event.clipboardData.getData("text/plain");
        if (list.length <= 16e3) return;
        event.preventDefault();
        event.stopPropagation();
        setItems([
          ...items,
          {
            type: "tm_text_file",
            includeFullText: true,
            text: list,
            metadata: {
              name: "clipboard.txt",
              source: "clipboard",
              characters: list.length,
              estimatedTokens: estimateTokenCountMemoized(list),
            },
            id: uuidv4(),
          },
        ]);
        return;
      }
      if (event.clipboardData.files.length) {
        event.preventDefault();
        event.stopPropagation();
        try {
          let items2 = await Promise.all(
            Array.from(event.clipboardData.files).map((item) =>
              fileToAttachment(item, {
                saveBlob: ChatStorage_y,
              }),
            ),
          );
          setItems((previousItems) =>
            [...previousItems, ...items2].filter(Boolean),
          );
        } catch (error) {
          console.error("error while parsing files from clipboard:", error);
          let handleI18nMessageResult = handleI18nMessage({
            i18n,
            message: error.message,
          });
          toast.error(
            _10({
              id: "Uhcg5w",
              values: {
                errorMessage: handleI18nMessageResult,
              },
            }),
          );
        }
      }
    };
  return (
    <div>
      {items.length ? (
        <div
          className={joinClassNames(
            "flex items-center justify-start gap-2 flex-wrap mb-2",
          )}
        >
          {items.map((item) => (
            <AttachmentAndImageViewer
              attachmentFile={item}
              onRemove={() =>
                setItems(items.filter((item2) => item2.id !== item.id))
              }
              onPasteAsText={() =>
                ((value3) => {
                  let text = value3.text || "",
                    current = ref.current,
                    selectionStart = current?.selectionStart,
                    selectionEnd = current?.selectionEnd;
                  setItems(items.filter((item2) => item2.id !== value3.id));
                  if (void 0 !== selectionStart && void 0 !== selectionEnd) {
                    setValue2(
                      value2.slice(0, selectionStart) +
                        text +
                        value2.slice(selectionEnd),
                    );
                    setTimeout(() => {
                      ref.current?.focus();
                      ref.current?.setSelectionRange(
                        selectionStart,
                        selectionStart + text.length,
                      );
                    }, 300);
                    return;
                  }
                  setValue2(text);
                  setTimeout(() => {
                    ref.current?.focus();
                    let length = ref.current?.value.length || 0;
                    ref.current?.setSelectionRange(length, length);
                    ref.current?.scrollTo?.(0, ref.current.scrollHeight);
                  }, 300);
                })(item)
              }
              key={item.id}
            />
          ))}
        </div>
      ) : null}
      <Stack layout="row" align="end" justify="center" gap="2">
        <Stack
          layout="row"
          align="center"
          justify="center"
          className="h-[36px]"
        >
          <UploadDocumentButtonView
            onAttachmentsParsed={(event) => {
              setItems((previousItems) => [...previousItems, ...event]);
            }}
          />
        </Stack>
        <ReactTextareaAutosizeReactTextareaAutosize
          data-element-id="simple-chat-message-input"
          className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-base dark:placeholder:text-slate-400 px-4 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl w-full resize-none max-h-[200px] sm:text-sm"
          ref={ref}
          autoFocus={true}
          placeholder={_10({
            id: "Dqo8sL",
          })}
          value={value2}
          onChange={(event) => setValue2(event.target.value)}
          disabled={disabled}
          onPaste={handlePaste}
          onKeyDown={(event) => {
            if (!("Enter" !== event.key || event.shiftKey)) {
              event.preventDefault();
              callback();
            }
            "Escape" === event.key &&
              0 === value2.length &&
              onEscapeWithoutContent?.();
          }}
        />
        <ThemedButton
          data-element-id="simple-chat-send-button"
          className="h-[36px]"
          disabled={disabled}
          type="submit"
          onClick={() => {
            callback();
          }}
        >
          <Trans id="JlFcis" />
        </ThemedButton>
        {showRegenerate ? (
          <ThemedButton
            data-element-id="simple-chat-regenerate-button"
            disabled={disabled}
            type="submit"
            onClick={onRegenerate}
            data-tooltip-id="global"
            data-tooltip-content={_10({
              id: "6exX-8",
            })}
          >
            <RepeatIcon className="w-5 h-5" />
          </ThemedButton>
        ) : null}
      </Stack>
    </div>
  );
});
export {
  AttachmentContentBuildersApi,
  ChatStorageSection8,
  ChatUtilitiesApi,
  LoadingSpinnerApi,
};
export { UploadDocumentButtonView };
export { DocumentUploadAndTextInput };
