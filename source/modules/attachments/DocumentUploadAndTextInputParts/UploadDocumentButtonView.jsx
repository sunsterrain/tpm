import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { forwardRef, memo, useImperativeHandle, useRef, useState } from "react";
import "../DocumentUploadAndTextInput.jsx";
import { PaperclipIcon } from "../../ChatStorage.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.jsx";
import { saveBlob as ChatStorage_y } from "../../ChatStorage.jsx";
import { filesToAttachments } from "../AttachmentContentBuilders.jsx";
import { useLingui } from "@lingui/react";
import { toast } from "react-hot-toast";
import { HiddenInput } from "../../components/common/HiddenInput.jsx";
export function createUploadDocumentButtonView() {
  return memo(
    forwardRef(function (
      { onAttachmentsParsed, className, onTrack },
      forwardedRef,
    ) {
      const { i18n, _ } = useLingui();
      const [isDisabled, setIsDisabled] = useState(false);
      const inputRef = useRef(null);
      useImperativeHandle(forwardedRef, () => ({
        click: () => {
          inputRef.current?.click();
        },
      }));
      const handleChange = async (event) => {
        setIsDisabled(true);
        try {
          const array = Array.from(event.target.files);
          const items = await filesToAttachments(array, {
            saveBlob: ChatStorage_y,
          });
          const mapped = items
            .filter((item) => item instanceof Error)
            .map((item) => item.message);
          if (mapped.length) {
            const joined = mapped.join(", ");
            toast.error(
              _({
                id: "n8MJ9m" /* Unsupported files: {unsupportedFileNames} */,
                values: {
                  unsupportedFileNames: joined,
                },
              }),
            );
          }
          onAttachmentsParsed(
            items.filter((item) => !!item && !(item instanceof Error)),
          );
        } catch (error) {
          console.error("Error while reading file: ", error);
          const handleI18nMessageResult = handleI18nMessage({
            i18n,
            message: error.message,
          });
          toast.error(
            _({
              id: "Uhcg5w" /* Error: {errorMessage} */,
              values: {
                errorMessage: handleI18nMessageResult,
              },
            }),
          );
        } finally {
          setIsDisabled(false);
          event.target.value = "";
        }
      };
      return (
        <button
          data-element-id="upload-document-button"
          type="button"
          aria-label={_({
            id: "xfXHtn" /* Upload images/documents */,
          })}
          className={joinClassNames(
            className ||
              "rounded-md py-1 px-1 flex items-center justify-center transition-all space-x-2 shrink-0 text-gray-500 hover:text-gray-900 dark:hover:text-white",
            isDisabled ? "cursor-default" : "cursor-pointer",
          )}
          onClick={() => {
            onTrack?.();
            inputRef.current?.click();
          }}
          data-tooltip-content={_({
            id: "xfXHtn" /* Upload images/documents */,
          })}
          data-tooltip-id="global"
        >
          {isDisabled ? (
            <LoadingSpinner />
          ) : (
            <PaperclipIcon className="w-5 h-5" />
          )}
          <HiddenInput
            data-element-id="upload-document-file-input"
            ref={inputRef}
            id="file-upload"
            name="file-upload"
            type="file"
            tabIndex={-1}
            disabled={isDisabled}
            onChange={handleChange}
            multiple={true}
          />
        </button>
      );
    }),
  );
}
