import { v4 as uuidv4 } from "uuid";
import { dataUrlToFile } from "../../attachments/AttachmentContentBuilders.jsx";
import { saveBlob, getBlob } from "../../ChatStorage.jsx";
import { fetchPresignedBlob } from "../../attachments/PresignedResourceFetch.jsx";
import { uploadChatFile } from "../uploadChatFile.jsx";
export function cloneValue(original) {
  return typeof structuredClone !== "undefined"
    ? structuredClone(original)
    : JSON.parse(JSON.stringify(original));
}
export const uploadAttachment = async (
  trainingFile,
  { shouldUpload, uploadEndpoint } = {},
) => {
  if (!trainingFile) return null;
  const cloneValueResult = cloneValue(trainingFile);
  cloneValueResult.id = uuidv4();
  try {
    if (trainingFile?.metadata?.base64) {
      const dataUrlToFileResult = dataUrlToFile(
        trainingFile.metadata.base64,
        trainingFile.metadata.name,
      );
      const blob = new Blob([dataUrlToFileResult], {
        type: trainingFile.metadata.type,
      });
      await saveBlob({
        id: cloneValueResult.id,
        blob,
      });
      cloneValueResult.metadata.localBlobID = cloneValueResult.id;
      cloneValueResult.metadata.base64 = undefined;
    }
    if (trainingFile?.metadata?.localBlobID) {
      const blob = await getBlob(trainingFile.metadata.localBlobID);
      if (!blob) return null;
      await saveBlob({
        id: cloneValueResult.id,
        blob,
      });
      cloneValueResult.metadata = {
        ...(cloneValueResult.metadata || {}),
        localBlobID: cloneValueResult.id,
      };
      cloneValueResult.sync = null;
    }
    if (trainingFile?.sync?.url) {
      const presignedBlob = await fetchPresignedBlob(trainingFile.sync.url);
      if (!presignedBlob) return null;
      const uuidv4Result = uuidv4();
      await saveBlob({
        id: uuidv4Result,
        blob: presignedBlob,
      });
      cloneValueResult.metadata = {
        ...(cloneValueResult.metadata || {}),
        localBlobID: uuidv4Result,
      };
      cloneValueResult.sync = null;
    }
    if (shouldUpload) {
      const blob = await getBlob(cloneValueResult.metadata.localBlobID);
      const file = new File(
        [blob],
        cloneValueResult.metadata?.name ||
          `file_${cloneValueResult.metadata.localBlobID}`,
        {
          type: blob.type,
        },
      );
      const { blobURL, errorMessage, error, blobID } = await uploadChatFile({
        file,
        uploadEndpoint,
      });
      if (error) {
        console.error(
          "Failed to upload cloned attachment",
          errorMessage,
          error,
        );
        throw Error("Failed to upload cloned attachment: " + errorMessage);
      }
      cloneValueResult.metadata.localBlobID = undefined;
      cloneValueResult.sync = {
        blobID,
        at: new Date(),
        url: blobURL,
      };
    }
    return cloneValueResult;
  } catch (error) {
    console.error(
      "Failed to clone training file attachment",
      error,
      trainingFile,
    );
    throw error;
  }
};
