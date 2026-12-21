import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { useFileUploader } from "../ModelResponse.jsx";
import * as React from "react";
import { toast } from "react-hot-toast";
import { createImageThumbnail } from "../ChatUtilities.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { Button } from "../components/ui/Button.jsx";
function UploadIcon({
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
        <path
          d="M15.25,11.75v1.5c0,1.105-.895,2-2,2H4.75c-1.105,0-2-.895-2-2v-1.5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="12.5 6.25 9 2.75 5.5 6.25"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9"
          x2="9"
          y1="2.75"
          y2="10.25"
        />
      </g>
    </svg>
  );
}
function ImageUploader({
  onUploaded,
  onLoadingStateChanged,
  disabled,
  isPublic = false,
  resizeBeforeUpload = true,
}) {
  let { i18n, _: _ } = useLingui(),
    { uploadFileToCurrentUserStorage } = useFileUploader(),
    inputRef = React.useRef(null),
    [isDisabled, setIsDisabled] = React.useState(false),
    callback = (isDisabled2) => {
      setIsDisabled(isDisabled2);
      onLoadingStateChanged?.(isDisabled2);
    },
    handleChange = async (event) => {
      let array = Array.from(event.target.files);
      if (0 === array.length) return;
      let arrayEntry = array[0];
      if (
        ![
          "image/jpeg",
          "image/jpg",
          "image/png",
          "image/gif",
          "image/webp",
        ].includes(arrayEntry.type)
      )
        return void toast.error(
          _({
            id: "n2wQ_P",
          }),
        );
      callback(true);
      try {
        let value = arrayEntry;
        if (resizeBeforeUpload)
          try {
            value = await createImageThumbnail(arrayEntry);
          } catch (error) {
            console.error(
              "Image resizing failed, using original image:",
              error,
            );
          }
        if (value.size > 5242880) {
          toast.error(
            _({
              id: "Akhk1e",
            }),
          );
          callback(false);
          return;
        }
        let { blobURL, errorMessage } = await uploadFileToCurrentUserStorage({
          file: value,
          isPublic,
        });
        if (errorMessage) {
          let handleI18nMessageResult = handleI18nMessage({
            i18n,
            message: errorMessage,
          });
          toast.error(
            _({
              id: "6lj3lA",
              values: {
                reason: handleI18nMessageResult,
              },
            }),
          );
          callback(false);
          return;
        }
        onUploaded(blobURL);
        callback(false);
      } catch (error) {
        console.error("Error preparing image upload:", error);
        let handleI18nMessageResult = handleI18nMessage({
          i18n,
          message: error.message,
        });
        toast.error(
          _({
            id: "qLf5LN",
            values: {
              reason: handleI18nMessageResult,
            },
          }),
        );
        callback(false);
      } finally {
        event.target.value = "";
      }
    };
  return (
    <ReactJsxRuntime.Fragment>
      <Button
        data-element-id="image-upload-button"
        type="button"
        mutedWhenDisabled
        rounded="tenPx"
        weight="normal"
        layout="row"
        gap="2"
        transition="colors"
        scale="base"
        padding="chip"
        noShrink
        className="disabled:hover:bg-transparent data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 w-fit py-2.5 sm:text-sm active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 disabled:events-none"
        onClick={() => {
          inputRef.current?.click();
        }}
        disabled={isDisabled || disabled}
      >
        {isDisabled ? (
          <ReactJsxRuntime.Fragment>
            <LoadingSpinner />
            <span>
              <Trans id="GxkJXS" />
            </span>
          </ReactJsxRuntime.Fragment>
        ) : (
          <ReactJsxRuntime.Fragment>
            <UploadIcon className="w-5 h-5" />
            <span>
              <Trans id="6MxxvO" />
            </span>
          </ReactJsxRuntime.Fragment>
        )}
      </Button>
      <input
        data-element-id="image-upload-file-input"
        ref={inputRef}
        type="file"
        className="hidden"
        disabled={isDisabled}
        onChange={handleChange}
        accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
        multiple={false}
      />
    </ReactJsxRuntime.Fragment>
  );
}
export { UploadIcon };
export { ImageUploader };
