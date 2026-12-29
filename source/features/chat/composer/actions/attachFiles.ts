import { filesToAttachments } from "../../../attachments/AttachmentContentBuilders.ts";
import { saveBlob } from "../../../../services/storage/ChatStorage.ts";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";

export async function attachFiles(
  {
    fileUploadMaxTokens,
    setDraftAttachments,
    draftAttachments,
  }: { fileUploadMaxTokens: any; setDraftAttachments: (value: any[]) => void; draftAttachments: any },
  source: unknown[],
) {
  try {
    const newAttachments = await filesToAttachments(source, {
      saveBlob,
    });
    const errorMessages = newAttachments
      .filter((item) => item instanceof Error)
      .map((item) => item.message);
    if (errorMessages.length) {
      const errorText = errorMessages.join(", ");
      toast.error(
        i18n._({
          id: "n8MJ9m" /* Unsupported files: {unsupportedFileNames} */,
          values: {
            unsupportedFileNames: errorText,
          },
        }),
      );
    }
    const allAttachments = [...draftAttachments, ...newAttachments].filter(Boolean);
    if (fileUploadMaxTokens) {
      const totalTokenCount = allAttachments.reduce(
        (accumulator, item) => accumulator + item.metadata?.estimatedTokens || 0,
        0,
      );
      if (allAttachments.length > 100)
        throw Error(
          i18n._({
            id: "5u-jhV" /* The number of files exceed the limit ({fileUploadMaxTokens}). */,
            values: {
              fileUploadMaxTokens,
            },
          }),
        );
      if (totalTokenCount > fileUploadMaxTokens)
        throw Error(
          i18n._({
            id: "-mOvod" /* Total tokens of the files exceed the limit ({fileUploadMaxTokens}). */,
            values: {
              fileUploadMaxTokens,
            },
          }),
        );
    }
    setDraftAttachments(allAttachments);
  } catch (error: any) {
    console.error("error while parsing dropped files:", error);
    const message = error.message;
    toast.error(
      i18n._({
        id: "Uhcg5w" /* Error: {errorMessage} */,
        values: {
          errorMessage: message,
        },
      }),
    );
  }
}
