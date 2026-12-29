import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { Attachment } from "../../shared/types";
import { useLingui, Trans } from "@lingui/react";
import { v4 as uuidv4 } from "uuid";
import { PaperclipIcon } from "../../shared/icons/PaperclipIcon.tsx";
import { saveBlob } from "../../services/storage/ChatStorage.ts";
import { memo, useRef, useState, type ChangeEvent } from "react";
import { toast } from "react-hot-toast";
import { filesToAttachments } from "./AttachmentContentBuilders.ts";
import { useFileUploader } from "../chat/generation/useFileUploader.ts";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { HiddenInput } from "../../shared/ui/common/HiddenInput.tsx";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

function AdminTrainingDataAddFilesButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "rounded-md font-semibold inline-flex items-center justify-center gap-1 transition-all shrink-0 disabled:cursor-default py-1 text-blue-500 px-1 disabled:text-gray-500 hover:text-blue-600",
        props.className,
      )}
    />
  );
}

interface TrainingDataFileUploaderProps {
  onAttachmentsParsed: (attachments: Attachment[]) => void;
  disabled: boolean;
  forceUploadFile: boolean;
  storeAsMemoryBlob: boolean;
}

export const TrainingDataFileUploader = memo(function ({
  onAttachmentsParsed,
  disabled,
  forceUploadFile,
  storeAsMemoryBlob,
}: TrainingDataFileUploaderProps) {
  const { i18n, _: translate } = useLingui();
  const [isUploading, setIsUploading] = useState(false);
  const { uploadFileToCurrentUserStorage } = useFileUploader();
  const inputRef = useRef<HTMLElement | null>(null);
  const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
    setIsUploading(true);
    try {
      const map = new Map();
      const keepsBlobInMemory = storeAsMemoryBlob && !forceUploadFile;
      const newAttachments = await filesToAttachments(event.target.files, {
        saveBlob: keepsBlobInMemory
          ? async ({ id, blob }) => {
              map.set(id, URL.createObjectURL(blob));
            }
          : saveBlob,
      });
      const errorMessages = newAttachments
        .filter((item) => item instanceof Error)
        .map((item) => item.message);
      if (errorMessages.length) {
        const errorText = errorMessages
          .map((item) =>
            handleI18nMessage({
              i18n,
              message: item,
            }),
          )
          .join(", ");
        toast.error(
          translate("Unsupported files: {unsupportedFileList}", {
            unsupportedFileList: errorText,
          }),
        );
      }
      let filesToUpload = newAttachments;
      if (keepsBlobInMemory) {
        filesToUpload = newAttachments.map((item) => {
          if (item instanceof Error) return item;
          const memoryBlobURL = map.get(item.metadata?.localBlobID);
          return memoryBlobURL
            ? {
                ...item,
                metadata: {
                  ...item.metadata,
                  localBlobID: undefined,
                  memoryBlobURL,
                },
              }
            : item;
        });
      }
      if (forceUploadFile) {
        filesToUpload = await Promise.all(
          newAttachments.map(async (item, index) => {
            if (item instanceof Error) return item;
            const file = event.target.files![index];
            const { blobURL, errorMessage, blobID } = await uploadFileToCurrentUserStorage({
              file,
            });
            if (errorMessage) throw Error(errorMessage);
            return {
              ...item,
              metadata: {
                ...item.metadata,
                localBlobID: undefined,
              },
              blobID,
              sync: {
                blobID,
                at: new Date(),
                url: blobURL,
              },
            };
          }),
        );
      }
      const uploadedFiles = filesToUpload
        .filter((item) => !!item && !(item instanceof Error))
        .map((item) => ({
          ...item,
          id: uuidv4(),
        }));
      onAttachmentsParsed(uploadedFiles);
    } catch (error: any) {
      console.error("Error while reading file: ", error);
      const errorMessage = handleI18nMessage({
        i18n,
        message: error.message,
      });
      toast.error(
        translate("Error: {errorMessage}", {
          errorMessage,
        }),
      );
    }
    setIsUploading(false);
    event.target.value = "";
  };
  return (
    <>
      <AdminTrainingDataAddFilesButton
        loading={isUploading}
        icon={<PaperclipIcon className="w-5 h-5" />}
        data-element-id="admin-training-data-add-files-button"
        disabled={disabled || isUploading}
        className={`${isUploading ? "cursor-default" : "cursor-pointer"}`}
        onClick={() => inputRef.current?.click()}
      >
        <Trans id="Select files" />
      </AdminTrainingDataAddFilesButton>
      <HiddenInput
        data-element-id="admin-training-data-file-input"
        ref={inputRef}
        id="file-upload"
        name="file-upload"
        type="file"
        disabled={isUploading}
        onChange={handleChange}
        multiple={true}
      />
    </>
  );
});
