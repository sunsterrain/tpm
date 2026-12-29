import { tooltip } from "../../shared/ui/tooltip.ts";
import { RepeatIcon } from "../../shared/icons/RepeatIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { AttachmentAndImageViewer } from "./AttachmentAndImageViewer.tsx";
import { toast } from "react-hot-toast";
import { useLingui, Trans } from "@lingui/react";
import { fileToAttachment } from "./AttachmentContentBuilders.ts";
import { estimateTokenCountMemoized } from "./TextRangeExtractor.ts";
import { saveBlob } from "../../services/storage/ChatStorage.ts";
import { v4 as uuidv4 } from "uuid";
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { UploadDocumentButtonView } from "./UploadDocumentButtonView.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { WrappingAttachmentRow } from "../../shared/ui/layout/WrappingAttachmentRow.tsx";
import { SimpleChatMessage } from "./SimpleChatMessage.tsx";
import type { ClipboardEvent, MouseEvent, RefObject, Ref } from "react";

interface EmbeddedChatInputProps {
  onSend: (content: any) => void;
  disabled?: boolean;
  showRegenerate?: boolean;
  onRegenerate?: (event: MouseEvent<any>) => void;
  defaultInputText?: string;
  onEscapeWithoutContent?: () => void;
}

export const EmbeddedChatInput = forwardRef(function (
  {
    onSend,
    disabled,
    showRegenerate,
    onRegenerate,
    defaultInputText,
    onEscapeWithoutContent,
  }: EmbeddedChatInputProps,
  forwardedRef: Ref<any>,
) {
  const { i18n, _: translate } = useLingui();
  const [textFiles, setTextFiles] = useState<any[]>([]);
  const [inputText, setInputText] = useState(defaultInputText || "");
  const editorRef = useRef<any>();
  useImperativeHandle(forwardedRef, () => ({
    focus: () => {
      editorRef.current?.focus();
    },
  }));
  useEffect(() => {
    if (defaultInputText) {
      setInputText(defaultInputText);
      editorRef.current?.focus();
      const length = defaultInputText.length;
      editorRef.current?.setSelectionRange(length, length);
    }
  }, [defaultInputText]);
  const submitDocuments = () => {
    const contentParts = [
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
    if (contentParts.length) {
      setInputText("");
      setTextFiles([]);
      onSend(contentParts);
    }
  };
  const handlePaste = async (event: ClipboardEvent<HTMLTextAreaElement>) => {
    if (
      Array.from(event.clipboardData.items).find(
        (clipboardDataItem) => clipboardDataItem.type === "text/plain",
      )
    ) {
      const pastedText = event.clipboardData.getData("text/plain");
      if (pastedText.length <= 16_000) return;
      event.preventDefault();
      event.stopPropagation();
      setTextFiles([
        ...textFiles,
        {
          type: "tm_text_file",
          includeFullText: true,
          text: pastedText,
          metadata: {
            name: "clipboard.txt",
            source: "clipboard",
            characters: pastedText.length,
            estimatedTokens: estimateTokenCountMemoized(pastedText),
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
              saveBlob,
            }),
          ),
        );
        setTextFiles((previousItems) => [...previousItems, ...pastedAttachments].filter(Boolean));
      } catch (error: any) {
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
        <WrappingAttachmentRow>
          {textFiles.map((attachmentFile) => (
            <AttachmentAndImageViewer
              attachmentFile={attachmentFile}
              onRemove={() =>
                setTextFiles(textFiles.filter((file) => file.id !== attachmentFile.id))
              }
              onPasteAsText={() => {
                const insertPastedText = (pastedContent: any) => {
                  const insertedText = pastedContent.text || "";
                  const editor = editorRef.current;
                  const selectionStart = editor?.selectionStart;
                  const selectionEnd = editor?.selectionEnd;
                  setTextFiles(textFiles.filter((file) => file.id !== pastedContent.id));
                  if (selectionStart !== undefined && selectionEnd !== undefined) {
                    setInputText(
                      inputText.slice(0, selectionStart) +
                        insertedText +
                        inputText.slice(selectionEnd),
                    );
                    setTimeout(() => {
                      editorRef.current?.focus();
                      editorRef.current?.setSelectionRange(
                        selectionStart,
                        selectionStart + insertedText.length,
                      );
                    }, 300);
                    return;
                  }
                  setInputText(insertedText);
                  setTimeout(() => {
                    editorRef.current?.focus();
                    const length = editorRef.current?.value.length || 0;
                    editorRef.current?.setSelectionRange(length, length);
                    editorRef.current?.scrollTo?.(0, editorRef.current.scrollHeight);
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
        <CenteredRow h="36px">
          <UploadDocumentButtonView
            onAttachmentsParsed={(event) => {
              setTextFiles((previousItems) => [...previousItems, ...event]);
            }}
          />
        </CenteredRow>
        <SimpleChatMessage
          data-element-id="simple-chat-message-input"
          ref={editorRef}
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
            {...tooltip(
              translate({
                id: "6exX-8" /* Regenerate */,
              }),
            )}
          >
            <RepeatIcon size="5" />
          </ThemedButton>
        ) : null}
      </Row>
    </div>
  );
});
