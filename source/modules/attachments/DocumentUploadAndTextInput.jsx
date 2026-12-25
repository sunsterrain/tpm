import { ThemedButton } from "../ui/ThemedButton.jsx";
import { AttachmentAndImageViewer } from "../chat/AttachmentAndImageViewer.jsx";
import { toast } from "react-hot-toast";
import { useLingui, Trans } from "@lingui/react";
import { fileToAttachment } from "./AttachmentContentBuilders.jsx";
import { estimateTokenCountMemoized } from "./TextRangeExtractor.jsx";
import { saveBlob as ChatStorage_y } from "../ChatStorage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { v4 as uuidv4 } from "uuid";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import "../icons/LoadingSpinner.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
function RepeatIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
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
        <StrokePath d="M13.75,4.25c1.105,0,2,.895,2,2v5.5c0,1.105-.895,2-2,2H7.258" />
        <StrokePath d="M4.25,13.75c-1.105,0-2-.895-2-2V6.25c0-1.105,.895-2,2-2h6.492" />
      </g>
    </SvgIcon>
  );
}
import { UploadDocumentButtonView } from "./DocumentUploadAndTextInputParts/UploadDocumentButtonView.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";

import { StrokePath } from "../components/ui/StrokePath.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";

import { WrappingAttachmentRow } from "../components/layout/WrappingAttachmentRow.jsx";
import { SimpleChatMessage } from "./DocumentUploadAndTextInputElements.jsx";
const DocumentUploadAndTextInput = forwardRef(function (
  {
    onSend,
    disabled,
    showRegenerate,
    onRegenerate,
    defaultInputText,
    onEscapeWithoutContent,
  },
  forwardedRef,
) {
  const { i18n, _: translate } = useLingui();
  const [textFiles, setTextFiles] = useState([]);
  const [inputText, setInputText] = useState(defaultInputText || "");
  const ref = useRef();
  useImperativeHandle(forwardedRef, () => ({
    focus: () => {
      ref.current?.focus();
    },
  }));
  useEffect(() => {
    if (defaultInputText) {
      setInputText(defaultInputText);
      ref.current?.focus();
      const length = defaultInputText.length;
      ref.current?.setSelectionRange(length, length);
    }
  }, [defaultInputText]);
  const submitDocuments = () => {
    const list = [
      ...(inputText.trim()
        ? [
            {
              type: "text",
              text: inputText,
            },
          ]
        : []),
      ...textFiles,
    ];
    if (list.length) {
      setInputText("");
      setTextFiles([]);
      onSend(list);
    }
  };
  const handlePaste = async (event) => {
    if (
      Array.from(event.clipboardData.items).find(
        (clipboardDataItem) => clipboardDataItem.type === "text/plain",
      )
    ) {
      const list = event.clipboardData.getData("text/plain");
      if (list.length <= 16e3) return;
      event.preventDefault();
      event.stopPropagation();
      setTextFiles([
        ...textFiles,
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
        const pastedAttachments = await Promise.all(
          Array.from(event.clipboardData.files).map((file) =>
            fileToAttachment(file, {
              saveBlob: ChatStorage_y,
            }),
          ),
        );
        setTextFiles((previousItems) =>
          [...previousItems, ...pastedAttachments].filter(Boolean),
        );
      } catch (error) {
        console.error("error while parsing files from clipboard:", error);
        const errorMessage = handleI18nMessage({
          i18n,
          message: error.message,
        });
        toast.error(
          translate({
            id: "Uhcg5w" /* Error: {errorMessage} */,
            values: {
              errorMessage,
            },
          }),
        );
      }
    }
  };
  return (
    <div>
      {textFiles.length ? (
        <WrappingAttachmentRow className={joinClassNames()}>
          {textFiles.map((attachmentFile) => (
            <AttachmentAndImageViewer
              attachmentFile={attachmentFile}
              onRemove={() =>
                setTextFiles(
                  textFiles.filter((file) => file.id !== attachmentFile.id),
                )
              }
              onPasteAsText={() => {
                const insertPastedText = (pastedContent) => {
                  const text = pastedContent.text || "";
                  const current = ref.current;
                  const selectionStart = current?.selectionStart;
                  const selectionEnd = current?.selectionEnd;
                  setTextFiles(
                    textFiles.filter((file) => file.id !== pastedContent.id),
                  );
                  if (
                    selectionStart !== undefined &&
                    selectionEnd !== undefined
                  ) {
                    setInputText(
                      inputText.slice(0, selectionStart) +
                        text +
                        inputText.slice(selectionEnd),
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
                  setInputText(text);
                  setTimeout(() => {
                    ref.current?.focus();
                    const length = ref.current?.value.length || 0;
                    ref.current?.setSelectionRange(length, length);
                    ref.current?.scrollTo?.(0, ref.current.scrollHeight);
                  }, 300);
                };
                return insertPastedText(attachmentFile);
              }}
              key={attachmentFile.id}
            />
          ))}
        </WrappingAttachmentRow>
      ) : null}
      <Row align="end" justify="center" gap="2">
        <CenteredRow className="h-[36px]">
          <UploadDocumentButtonView
            onAttachmentsParsed={(event) => {
              setTextFiles((previousItems) => [...previousItems, ...event]);
            }}
          />
        </CenteredRow>
        <SimpleChatMessage
          data-element-id="simple-chat-message-input"
          ref={ref}
          autoFocus={true}
          placeholder={translate({
            id: "Dqo8sL" /* Enter message... */,
          })}
          value={inputText}
          onChange={(event) => setInputText(event.target.value)}
          disabled={disabled}
          onPaste={handlePaste}
          onKeyDown={(event) => {
            if (!(event.key !== "Enter" || event.shiftKey)) {
              event.preventDefault();
              submitDocuments();
            }
            if (event.key === "Escape" && inputText.length === 0) {
              onEscapeWithoutContent?.();
            }
          }}
        />
        <ThemedButton
          data-element-id="simple-chat-send-button"
          className="h-[36px]"
          disabled={disabled}
          type="submit"
          onClick={() => {
            submitDocuments();
          }}
        >
          <Trans id="JlFcis" /* Send */ />
        </ThemedButton>
        {showRegenerate ? (
          <ThemedButton
            data-element-id="simple-chat-regenerate-button"
            disabled={disabled}
            type="submit"
            onClick={onRegenerate}
            data-tooltip-id="global"
            data-tooltip-content={translate({
              id: "6exX-8" /* Regenerate */,
            })}
          >
            <RepeatIcon className="w-5 h-5" />
          </ThemedButton>
        ) : null}
      </Row>
    </div>
  );
});
export { UploadDocumentButtonView };
export { DocumentUploadAndTextInput };
