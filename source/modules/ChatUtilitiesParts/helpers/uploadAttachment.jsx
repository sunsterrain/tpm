import { uuidv4 } from "../../state/UuidUtilities.jsx";
import { dataUrlToFile } from "../../attachments/AttachmentContentBuilders.jsx";
import { saveBlob, getBlob } from "../../ChatStorage.jsx";
import { fetchPresignedBlob } from "../../attachments/PresignedResourceFetch.jsx";
import { uploadChatFile } from "../uploadChatFile.jsx";
export function cloneValue(value2) {
  return "u" > typeof structuredClone
    ? structuredClone(value2)
    : JSON.parse(JSON.stringify(value2));
}
export let uploadAttachment = async (
  value2,
  { shouldUpload, uploadEndpoint } = {},
) => {
  if (!value2) return null;
  let cloneValueResult = cloneValue(value2);
  cloneValueResult.id = uuidv4();
  try {
    if (value2?.metadata?.base64) {
      let dataUrlToFileResult = dataUrlToFile(
          value2.metadata.base64,
          value2.metadata.name,
        ),
        blob = new Blob([dataUrlToFileResult], {
          type: value2.metadata.type,
        });
      await saveBlob({
        id: cloneValueResult.id,
        blob: blob,
      });
      cloneValueResult.metadata.localBlobID = cloneValueResult.id;
      cloneValueResult.metadata.base64 = undefined;
    }
    if (value2?.metadata?.localBlobID) {
      let blob = await getBlob(value2.metadata.localBlobID);
      if (!blob) return null;
      await saveBlob({
        id: cloneValueResult.id,
        blob: blob,
      });
      cloneValueResult.metadata = {
        ...(cloneValueResult.metadata || {}),
        localBlobID: cloneValueResult.id,
      };
      cloneValueResult.sync = null;
    }
    if (value2?.sync?.url) {
      let presignedBlob = await fetchPresignedBlob(value2.sync.url);
      if (!presignedBlob) return null;
      let uuidv4Result = uuidv4();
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
      let blob = await getBlob(cloneValueResult.metadata.localBlobID),
        file = new File(
          [blob],
          cloneValueResult.metadata?.name ||
            `file_${cloneValueResult.metadata.localBlobID}`,
          {
            type: blob.type,
          },
        ),
        { blobURL, errorMessage, error, blobID } = await uploadChatFile({
          file: file,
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
    console.error("Failed to clone training file attachment", error, value2);
    throw error;
  }
};
