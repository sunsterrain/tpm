import { filesToAttachments } from "../../attachments/AttachmentContentBuilders.jsx";
import { saveBlob as ChatStorage_y } from "../../ChatStorage.jsx";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
export async function attachFiles(
  { fileUploadMaxTokens, setDraftAttachments, draftAttachments },
  source,
) {
  try {
    const items = await filesToAttachments(source, {
      saveBlob: ChatStorage_y,
    });
    const mapped = items
      .filter((item) => item instanceof Error)
      .map((item) => item.message);
    if (mapped.length) {
      const joined = mapped.join(", ");
      toast.error(
        CoreI18n._({
          id: "n8MJ9m" /* Unsupported files: {unsupportedFileNames} */,
          values: {
            unsupportedFileNames: joined,
          },
        }),
      );
    }
    const filtered = [...draftAttachments, ...items].filter(Boolean);
    if (fileUploadMaxTokens) {
      const total = filtered.reduce(
        (accumulator, item) =>
          accumulator + item.metadata?.estimatedTokens || 0,
        0,
      );
      if (filtered.length > 100)
        throw Error(
          CoreI18n._({
            id: "5u-jhV" /* The number of files exceed the limit ({fileUploadMaxTokens}). */,
            values: {
              fileUploadMaxTokens,
            },
          }),
        );
      if (total > fileUploadMaxTokens)
        throw Error(
          CoreI18n._({
            id: "-mOvod" /* Total tokens of the files exceed the limit ({fileUploadMaxTokens}). */,
            values: {
              fileUploadMaxTokens,
            },
          }),
        );
    }
    setDraftAttachments(filtered);
  } catch (error) {
    console.error("error while parsing dropped files:", error);
    const message = error.message;
    toast.error(
      CoreI18n._({
        id: "Uhcg5w" /* Error: {errorMessage} */,
        values: {
          errorMessage: message,
        },
      }),
    );
  }
}
