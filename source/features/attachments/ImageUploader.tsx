import { UploadIcon } from "../../shared/icons/UploadIcon.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useFileUploader } from "../chat/generation/useFileUploader.ts";
import { useRef, useState, type ChangeEvent, type Dispatch, type SetStateAction } from "react";
import { toast } from "react-hot-toast";
import { createImageThumbnail } from "../../shared/utils/files.ts";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { HiddenInput } from "../../shared/ui/common/HiddenInput.tsx";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

function ImageUploadButton(props: ButtonProps) {
  return (
    <Button
      className="dark:disabled:text-neutral-500 disabled:text-neutral-400 rounded-[10px] font-normal flex items-center gap-2 transition-colors text-base px-2 shrink-0 hover:bg-slate-900/10 dark:hover:bg-white/20 data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 w-fit py-2.5 sm:text-sm disabled:hover:bg-transparent active:bg-slate-900/[15%] dark:active:bg-white/25 disabled:events-none"
      {...props}
    />
  );
}

interface ImageUploaderProps {
  onUploaded: (value: string) => void;
  onLoadingStateChanged?: Dispatch<SetStateAction<boolean>>;
  disabled?: boolean;
  isPublic?: boolean;
  resizeBeforeUpload?: boolean;
}

export function ImageUploader({
  onUploaded,
  onLoadingStateChanged,
  disabled,
  isPublic = false,
  resizeBeforeUpload = true,
}: ImageUploaderProps) {
  const { i18n, _: translate } = useLingui();
  const { uploadFileToCurrentUserStorage } = useFileUploader();
  const inputRef = useRef<HTMLElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const handleUploadingChange = (isUploading: boolean) => {
    setIsUploading(isUploading);
    onLoadingStateChanged?.(isUploading);
  };
  const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles: any = Array.from(event.target.files!);
    if (selectedFiles.length === 0) return;
    const arrayEntry = selectedFiles[0];
    if (
      !["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"].includes(arrayEntry.type)
    ) {
      toast.error(translate("Please select a valid image file (JPEG, PNG, GIF, or WebP)"));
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
        toast.error(translate("Image file size must be less than 5MB"));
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
          translate("Avatar upload failed: {reason}", {
            reason,
          }),
        );
        handleUploadingChange(false);
        return;
      }
      onUploaded(blobURL);
      handleUploadingChange(false);
    } catch (error: any) {
      console.error("Error preparing image upload:", error);
      const reason = handleI18nMessage({
        i18n,
        message: error.message,
      });
      toast.error(
        translate("Upload failed: {reason}", {
          reason,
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
              <Trans id="Uploading..." />
            </span>
          </>
        ) : (
          <>
            <UploadIcon className="w-5 h-5" />
            <span>
              <Trans id="Upload image" />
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
