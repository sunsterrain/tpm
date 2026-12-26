import { UploadIcon } from "../../shared/icons/UploadIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useFileUploader } from "../chat/generation/useFileUploader.js";
import { useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { createImageThumbnail } from "../../shared/utils/files.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { HiddenInput } from "../../shared/ui/common/HiddenInput.jsx";
import { ImageUploadButton } from "./ImageUploadButton.jsx";

export function ImageUploader({
  onUploaded,
  onLoadingStateChanged,
  disabled,
  isPublic = false,
  resizeBeforeUpload = true,
}) {
  const { i18n, _ } = useLingui();
  const { uploadFileToCurrentUserStorage } = useFileUploader();
  const inputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);
  const handleUploadingChange = (isUploading) => {
    setIsUploading(isUploading);
    onLoadingStateChanged?.(isUploading);
  };
  const handleChange = async (event) => {
    const selectedFiles = Array.from(event.target.files);
    if (selectedFiles.length === 0) return;
    const arrayEntry = selectedFiles[0];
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
    handleUploadingChange(true);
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
        handleUploadingChange(false);
        return;
      }
      const { blobURL, errorMessage } = await uploadFileToCurrentUserStorage({
        file: imageThumbnail,
        isPublic,
      });
      if (errorMessage) {
        const reason = handleI18nMessage({
          i18n,
          message: errorMessage,
        });
        toast.error(
          _({
            id: "6lj3lA" /* Avatar upload failed: {reason} */,
            values: {
              reason,
            },
          }),
        );
        handleUploadingChange(false);
        return;
      }
      onUploaded(blobURL);
      handleUploadingChange(false);
    } catch (error) {
      console.error("Error preparing image upload:", error);
      const reason = handleI18nMessage({
        i18n,
        message: error.message,
      });
      toast.error(
        _({
          id: "qLf5LN" /* Upload failed: {reason} */,
          values: {
            reason,
          },
        }),
      );
      handleUploadingChange(false);
    } finally {
      event.target.value = "";
    }
  };
  return (
    <>
      <ImageUploadButton
        data-element-id="image-upload-button"
        type="button"
        onClick={() => {
          inputRef.current?.click();
        }}
        disabled={isUploading || disabled}
      >
        {isUploading ? (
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
      </ImageUploadButton>
      <HiddenInput
        data-element-id="image-upload-file-input"
        ref={inputRef}
        type="file"
        disabled={isUploading}
        onChange={handleChange}
        accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
        multiple={false}
      />
    </>
  );
}
