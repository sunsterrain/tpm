import type { Attachment } from "../../shared/types";
import { ComposerIconButton } from "../../shared/ui/buttons/ComposerIconButton.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { forwardRef, memo, useImperativeHandle, useRef, useState } from "react";
import { PaperclipIcon } from "../../shared/icons/PaperclipIcon.tsx";
import { saveBlob } from "../../services/storage/ChatStorage.ts";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { filesToAttachments } from "./AttachmentContentBuilders.ts";
import { useLingui } from "@lingui/react";
import { toast } from "react-hot-toast";
import { HiddenInput } from "../../shared/ui/common/HiddenInput.tsx";
import type { ChangeEvent, ComponentProps, RefObject, Ref } from "react";

/** Small gray paperclip button, used outside the main message box. */
function PlainUploadButton({
  isBusy,
  ...props
}: Omit<ComponentProps<"button">, "isBusy"> & { isBusy?: boolean }) {
  return (
    <button
      {...props}
      className={joinClassNames(
        "rounded-md py-1 px-1 flex items-center justify-center transition-all space-x-2 shrink-0 text-gray-500 hover:text-gray-900 dark:hover:text-white",
        isBusy ? "cursor-default" : "cursor-pointer",
      )}
    />
  );
}

interface UploadDocumentButtonViewProps {
  onAttachmentsParsed: (attachments: Attachment[]) => void;
  look?: "composer" | "plain";
  isHidden?: boolean;
  onTrack?: () => void;
}

export const UploadDocumentButtonView = memo(
  forwardRef(function UploadDocumentButtonView(
    {
      onAttachmentsParsed,
      look = "plain",
      isHidden = false,
      onTrack,
    }: UploadDocumentButtonViewProps,
    forwardedRef: Ref<any>,
  ) {
    const UploadButton = look === "composer" ? ComposerIconButton : PlainUploadButton;
    const { i18n, _ } = useLingui();
    const [isUploading, setIsUploading] = useState(false);
    const inputRef = useRef<HTMLElement | null>(null);
    useImperativeHandle(forwardedRef, () => ({
      click: () => {
        inputRef.current?.click();
      },
    }));
    const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
      setIsUploading(true);
      try {
        const selectedFiles = Array.from(event.target.files!);
        const newAttachments = await filesToAttachments(selectedFiles, {
          saveBlob,
        });
        const errorMessages = newAttachments
          .filter((item) => item instanceof Error)
          .map((item) => item.message);
        if (errorMessages.length) {
          const errorText = errorMessages.join(", ");
          toast.error(
            _({
              id: "n8MJ9m" /* Unsupported files: {unsupportedFileNames} */,
              values: {
                unsupportedFileNames: errorText,
              },
            }),
          );
        }
        onAttachmentsParsed(newAttachments.filter((item) => !!item && !(item instanceof Error)));
      } catch (error: any) {
        console.error("Error while reading file: ", error);
        const errorMessage = handleI18nMessage({
          i18n,
          message: error.message,
        });
        toast.error(
          _({
            id: "Uhcg5w" /* Error: {errorMessage} */,
            values: {
              errorMessage,
            },
          }),
        );
      } finally {
        setIsUploading(false);
        event.target.value = "";
      }
    };
    return (
      <UploadButton
        data-element-id="upload-document-button"
        type="button"
        aria-label={_({
          id: "xfXHtn" /* Upload images/documents */,
        })}
        hidden={isHidden ? "always" : (undefined as any)}
        isBusy={isUploading}
        onClick={() => {
          onTrack?.();
          inputRef.current?.click();
        }}
        {...tooltip(
          _({
            id: "xfXHtn" /* Upload images/documents */,
          }),
        )}
      >
        {isUploading ? <LoadingSpinner /> : <PaperclipIcon size="5" />}
        <HiddenInput
          data-element-id="upload-document-file-input"
          ref={inputRef}
          id="file-upload"
          name="file-upload"
          type="file"
          tabIndex={-1}
          disabled={isUploading}
          onChange={handleChange}
          multiple={true}
        />
      </UploadButton>
    );
  }),
);
