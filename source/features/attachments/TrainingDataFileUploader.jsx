import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { useLingui, Trans } from "@lingui/react";
import { v4 as uuidv4 } from "uuid";
import { PaperclipIcon } from "../../shared/icons/PaperclipIcon.jsx";
import { saveBlob } from "../../services/storage/ChatStorage.js";
import { memo, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { filesToAttachments } from "./AttachmentContentBuilders.js";
import { useFileUploader } from "../chat/generation/useFileUploader.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { HiddenInput } from "../../shared/ui/common/HiddenInput.jsx";
import { AdminTrainingDataAddFilesButton } from "./AdminTrainingDataAddFilesButton.jsx";

export const TrainingDataFileUploader = memo(function ({
  onAttachmentsParsed,
  disabled,
  forceUploadFile,
  storeAsMemoryBlob,
}) {
  const { i18n, _ } = useLingui();
  const [isUploading, setIsUploading] = useState(false);
  const { uploadFileToCurrentUserStorage } = useFileUploader();
  const inputRef = useRef(null);
  const handleChange = async (event) => {
    setIsUploading(true);
    try {
      const map = new Map();
      const isMissing = storeAsMemoryBlob && !forceUploadFile;
      const items = await filesToAttachments(event.target.files, {
        saveBlob: isMissing
          ? async ({ id, blob }) => {
              map.set(id, URL.createObjectURL(blob));
            }
          : saveBlob,
      });
      const errorMessages = items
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
          _({
            id: "XqGZLt" /* Unsupported files: {unsupportedFileList} */,
            values: {
              unsupportedFileList: errorText,
            },
          }),
        );
      }
      let filesToUpload = items;
      if (isMissing) {
        filesToUpload = items.map((item) => {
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
          items.map(async (item, index) => {
            if (item instanceof Error) return item;
            const file = event.target.files[index];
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
    } catch (error) {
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
    }
    setIsUploading(false);
    event.target.value = "";
  };
  return (
    <>
      <AdminTrainingDataAddFilesButton
        data-element-id="admin-training-data-add-files-button"
        disabled={disabled || isUploading}
        cursor={isUploading ? "default" : "pointer"}
        onClick={() => inputRef.current?.click()}
      >
        {isUploading ? <LoadingSpinner /> : <PaperclipIcon className="w-5 h-5" />}
        <span>
          <Trans id="Vhdpu5" /* Select files */ />
        </span>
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
