import { filesToAttachments } from "../../attachments/AttachmentContentBuilders.jsx";
import { saveBlob as ChatStorage_y } from "../../ChatStorage.jsx";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
export async function chatComposerCallback(
  { fileUploadMaxTokens, setState3, state3 },
  value6,
) {
  try {
    let items = await filesToAttachments(value6, {
        saveBlob: ChatStorage_y,
      }),
      mapped = items
        .filter((item) => item instanceof Error)
        .map((item) => item.message);
    if (mapped.length) {
      let joined = mapped.join(", ");
      toast.error(
        CoreI18n._({
          id: "n8MJ9m",
          values: {
            unsupportedFileNames: joined,
          },
        }),
      );
    }
    let filtered = [...state3, ...items].filter(Boolean);
    if (fileUploadMaxTokens) {
      let total = filtered.reduce(
        (accumulator, item) =>
          accumulator + item.metadata?.estimatedTokens || 0,
        0,
      );
      if (filtered.length > 100)
        throw Error(
          CoreI18n._({
            id: "5u-jhV",
            values: {
              fileUploadMaxTokens: fileUploadMaxTokens,
            },
          }),
        );
      if (total > fileUploadMaxTokens)
        throw Error(
          CoreI18n._({
            id: "-mOvod",
            values: {
              fileUploadMaxTokens: fileUploadMaxTokens,
            },
          }),
        );
    }
    setState3(filtered);
  } catch (error) {
    console.error("error while parsing dropped files:", error);
    let message = error.message;
    toast.error(
      CoreI18n._({
        id: "Uhcg5w",
        values: {
          errorMessage: message,
        },
      }),
    );
  }
}
