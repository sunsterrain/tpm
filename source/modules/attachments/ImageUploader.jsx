import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useFileUploader } from "../ModelResponse.jsx";
import { useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { createImageThumbnail } from "../ChatUtilities.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { Button } from "../components/ui/Button.jsx";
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
  const { i18n, _ } = useLingui();
  const { uploadFileToCurrentUserStorage } = useFileUploader();
  const inputRef = useRef(null);
  const [isDisabled, setIsDisabled] = useState(false);
  const handleLoadingStateChanged = (isDisabled) => {
    setIsDisabled(isDisabled);
    onLoadingStateChanged?.(isDisabled);
  };
  const handleChange = async (event) => {
    const array = Array.from(event.target.files);
    if (array.length === 0) return;
    const arrayEntry = array[0];
    if (
      ![
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/gif",
        "image/webp",
      ].includes(arrayEntry.type)
    ) {
      toast.error(
        _({
          id: "n2wQ_P" /* Please select a valid image file (JPEG, PNG, GIF, or WebP) */,
        }),
      );
      return;
    }
    handleLoadingStateChanged(true);
    try {
      let imageThumbnail = arrayEntry;
      if (resizeBeforeUpload) {
        try {
          imageThumbnail = await createImageThumbnail(arrayEntry);
        } catch (error) {
          console.error("Image resizing failed, using original image:", error);
        }
      }
      if (imageThumbnail.size > 5242880) {
        toast.error(
          _({
            id: "Akhk1e" /* Image file size must be less than 5MB */,
          }),
        );
        handleLoadingStateChanged(false);
        return;
      }
      const { blobURL, errorMessage } = await uploadFileToCurrentUserStorage({
        file: imageThumbnail,
        isPublic,
      });
      if (errorMessage) {
        const handleI18nMessageResult = handleI18nMessage({
          i18n,
          message: errorMessage,
        });
        toast.error(
          _({
            id: "6lj3lA" /* Avatar upload failed: {reason} */,
            values: {
              reason: handleI18nMessageResult,
            },
          }),
        );
        handleLoadingStateChanged(false);
        return;
      }
      onUploaded(blobURL);
      handleLoadingStateChanged(false);
    } catch (error) {
      console.error("Error preparing image upload:", error);
      const handleI18nMessageResult = handleI18nMessage({
        i18n,
        message: error.message,
      });
      toast.error(
        _({
          id: "qLf5LN" /* Upload failed: {reason} */,
          values: {
            reason: handleI18nMessageResult,
          },
        }),
      );
      handleLoadingStateChanged(false);
    } finally {
      event.target.value = "";
    }
  };
  return (
    <>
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
          <>
            <LoadingSpinner />
            <span>
              <Trans id="GxkJXS" /* Uploading... */ />
            </span>
          </>
        ) : (
          <>
            <UploadIcon className="w-5 h-5" />
            <span>
              <Trans id="6MxxvO" /* Upload image */ />
            </span>
          </>
        )}
      </Button>
      <HiddenInput
        data-element-id="image-upload-file-input"
        ref={inputRef}
        type="file"
        disabled={isDisabled}
        onChange={handleChange}
        accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
        multiple={false}
      />
    </>
  );
}
export { UploadIcon };
export { ImageUploader };
