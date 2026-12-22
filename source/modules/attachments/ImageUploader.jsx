import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { useFileUploader } from "../ModelResponse.jsx";
import * as React from "react";
import { toast } from "react-hot-toast";
import { createImageThumbnail } from "../ChatUtilities.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { HiddenInput } from "../components/common/HiddenInput.jsx";
import { StrokePath } from "../components/ui/StrokePath.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
function UploadIcon({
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
        <StrokePath d="M15.25,11.75v1.5c0,1.105-.895,2-2,2H4.75c-1.105,0-2-.895-2-2v-1.5" />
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
    </SvgIcon>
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
      <button
        data-element-id="image-upload-button"
        type="button"
        className="disabled:text-neutral-400 disabled:hover:bg-transparent dark:disabled:text-neutral-500 data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 w-fit rounded-[10px] flex items-center gap-2 px-2 py-2.5 sm:text-sm font-normal text-base active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors shrink-0 disabled:events-none"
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
      </button>
      <HiddenInput
        data-element-id="image-upload-file-input"
        ref={inputRef}
        type="file"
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
