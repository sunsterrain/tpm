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
import { createUploadDocumentButtonView } from "./DocumentUploadAndTextInputParts/UploadDocumentButtonView.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { StrokePath } from "../components/ui/StrokePath.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
import { GrowingTextArea } from "../components/ui/GrowingTextArea.jsx";
const UploadDocumentButtonView = createUploadDocumentButtonView();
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
  const [items, setItems] = useState([]);
  const [defaultInputText2, setDefaultInputText2] = useState(
    defaultInputText || "",
  );
  const ref = useRef();
  useImperativeHandle(forwardedRef, () => ({
    focus: () => {
      ref.current?.focus();
    },
  }));
  useEffect(() => {
    if (defaultInputText) {
      setDefaultInputText2(defaultInputText);
      ref.current?.focus();
      const length = defaultInputText.length;
      ref.current?.setSelectionRange(length, length);
    }
  }, [defaultInputText]);
  const submitDocuments = () => {
    const list = [
      ...(defaultInputText2.trim()
        ? [
            {
              type: "text",
              text: defaultInputText2,
            },
          ]
        : []),
      ...items,
    ];
    if (list.length) {
      setDefaultInputText2("");
      setItems([]);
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
        const pastedAttachments = await Promise.all(
          Array.from(event.clipboardData.files).map((file) =>
            fileToAttachment(file, {
              saveBlob: ChatStorage_y,
            }),
          ),
        );
        setItems((previousItems) =>
          [...previousItems, ...pastedAttachments].filter(Boolean),
        );
      } catch (error) {
        console.error("error while parsing files from clipboard:", error);
        const handleI18nMessageResult = handleI18nMessage({
          i18n,
          message: error.message,
        });
        toast.error(
          translate({
            id: "Uhcg5w" /* Error: {errorMessage} */,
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
        <WrappingRow
          align="center"
          justify="start"
          gap="2"
          mb="2"
          className={joinClassNames()}
        >
          {items.map((attachmentFile) => (
            <AttachmentAndImageViewer
              attachmentFile={attachmentFile}
              onRemove={() =>
                setItems(items.filter((file) => file.id !== attachmentFile.id))
              }
              onPasteAsText={() =>
                ((pastedContent) => {
                  const text = pastedContent.text || "";
                  const current = ref.current;
                  const selectionStart = current?.selectionStart;
                  const selectionEnd = current?.selectionEnd;
                  setItems(
                    items.filter((file) => file.id !== pastedContent.id),
                  );
                  if (
                    selectionStart !== undefined &&
                    selectionEnd !== undefined
                  ) {
                    setDefaultInputText2(
                      defaultInputText2.slice(0, selectionStart) +
                        text +
                        defaultInputText2.slice(selectionEnd),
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
                  setDefaultInputText2(text);
                  setTimeout(() => {
                    ref.current?.focus();
                    const length = ref.current?.value.length || 0;
                    ref.current?.setSelectionRange(length, length);
                    ref.current?.scrollTo?.(0, ref.current.scrollHeight);
                  }, 300);
                })(attachmentFile)
              }
              key={attachmentFile.id}
            />
          ))}
        </WrappingRow>
      ) : null}
      <Row align="end" justify="center" gap="2">
        <CenteredRow className="h-[36px]">
          <UploadDocumentButtonView
            onAttachmentsParsed={(event) => {
              setItems((previousItems) => [...previousItems, ...event]);
            }}
          />
        </CenteredRow>
        <GrowingTextArea
          data-element-id="simple-chat-message-input"
          layout="filled"
          text="fine"
          fill="slate"
          tone="strong"
          rounded="xl"
          padding="x4"
          fullWidth
          fixedSize
          hint="slateLight"
          className="dark:placeholder:text-slate-400 grow max-h-[200px]"
          ref={ref}
          autoFocus={true}
          placeholder={translate({
            id: "Dqo8sL" /* Enter message... */,
          })}
          value={defaultInputText2}
          onChange={(event) => setDefaultInputText2(event.target.value)}
          disabled={disabled}
          onPaste={handlePaste}
          onKeyDown={(event) => {
            if (!(event.key !== "Enter" || event.shiftKey)) {
              event.preventDefault();
              submitDocuments();
            }
            if (event.key === "Escape" && defaultInputText2.length === 0) {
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
