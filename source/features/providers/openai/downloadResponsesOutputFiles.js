import { v4 as uuidv4 } from "uuid";
import {
  getMimeTypeFromExtension,
  arrayBufferToBase64,
} from "../../attachments/AttachmentContentBuilders.js";
import { fetchUrl } from "../../../shared/utils/PublicNetworkAddressValidation.js";

export const downloadResponsesOutputFiles = async ({
  content,
  endpoint,
  headers = {},
}) => {
  if (!Array.isArray(content)) return [];
  const replaced =
    endpoint?.replace(/\/responses$/, "") || "https://api.openai.com/v1";
  const items = [];
  const set = new Set();
  for (const item of content) {
    for (const textAnnotation of item?.textAnnotations || []) {
      if (
        textAnnotation?.type === "tm_file_attachment" &&
        textAnnotation?.originalAnnotation
      ) {
        const { container_id, file_id, filename } =
          textAnnotation.originalAnnotation;
        if (container_id && file_id && !set.has(file_id)) {
          set.add(file_id);
          items.push({
            container_id,
            file_id,
            filename: filename || textAnnotation.fileName || "file",
          });
        }
      }
    }
  }
  if (items.length === 0) return [];
  const downloadedFiles = [];
  for (const item of items) {
    try {
      const fileURL = `${replaced}/containers/${item.container_id}/files/${item.file_id}/content`;
      const fileResponse = await fetchUrl(fileURL, {
        method: "GET",
        headers,
      });
      if (!fileResponse.ok) {
        console.error(
          `Failed to download file ${item.file_id}: ${fileResponse.status} ${fileResponse.statusText}`,
        );
        continue;
      }
      const contentType =
        fileResponse.headers.get("Content-Type") ||
        getMimeTypeFromExtension(item.filename);
      const buffer = await fileResponse.arrayBuffer();
      const base64Data = arrayBufferToBase64(buffer);
      const type = contentType?.startsWith("image/")
        ? "tm_image_file"
        : "tm_blob_file";
      const options = {
        id: uuidv4(),
        type,
        text: `[File Attachment: ${item.filename} (${contentType})]`,
        metadata: {
          name: item.filename,
          size: buffer.byteLength,
          type: contentType,
          base64: `data:${contentType};base64,${base64Data}`,
          source: "openai_code_execution",
          fileID: item.file_id,
          containerID: item.container_id,
        },
      };
      downloadedFiles.push(options);
    } catch (error) {
      console.error(`Error downloading file ${item.file_id}:`, error);
    }
  }
  return downloadedFiles;
};
