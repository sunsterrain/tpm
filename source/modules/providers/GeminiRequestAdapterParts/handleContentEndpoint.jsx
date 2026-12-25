import "../GeminiRequestAdapter.jsx";
import { v4 as uuidv4 } from "uuid";
import {
  getMimeTypeFromExtension,
  arrayBufferToBase64,
} from "../../attachments/AttachmentContentBuilders.jsx";
import { fetchUrl } from "../../state/PublicNetworkAddressValidation.jsx";
export const handleContentEndpoint = async ({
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
      const url2 = `${replaced}/containers/${item.container_id}/files/${item.file_id}/content`;
      const url = await fetchUrl(url2, {
        method: "GET",
        headers,
      });
      if (!url.ok) {
        console.error(
          `Failed to download file ${item.file_id}: ${url.status} ${url.statusText}`,
        );
        continue;
      }
      const contentType =
        url.headers.get("Content-Type") ||
        getMimeTypeFromExtension(item.filename);
      const buffer = await url.arrayBuffer();
      const arrayBufferToBase64Result = arrayBufferToBase64(buffer);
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
          base64: `data:${contentType};base64,${arrayBufferToBase64Result}`,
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
