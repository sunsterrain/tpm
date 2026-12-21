import "../GeminiRequestAdapter.jsx";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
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
  let replaced =
      endpoint?.replace(/\/responses$/, "") || "https://api.openai.com/v1",
    items = [],
    set = new Set();
  for (let item of content)
    for (let item2 of item?.textAnnotations || [])
      if (item2?.type === "tm_file_attachment" && item2?.originalAnnotation) {
        let { container_id, file_id, filename } = item2.originalAnnotation;
        if (container_id && file_id && !set.has(file_id)) {
          set.add(file_id);
          items.push({
            container_id,
            file_id,
            filename: filename || item2.fileName || "file",
          });
        }
      }
  if (0 === items.length) return [];
  let items2 = [];
  for (let item of items)
    try {
      let text = `${replaced}/containers/${item.container_id}/files/${item.file_id}/content`,
        url = await fetchUrl(text, {
          method: "GET",
          headers,
        });
      if (!url.ok) {
        console.error(
          `Failed to download file ${item.file_id}: ${url.status} ${url.statusText}`,
        );
        continue;
      }
      let text2 =
          url.headers.get("Content-Type") ||
          getMimeTypeFromExtension(item.filename),
        buffer = await url.arrayBuffer(),
        arrayBufferToBase64Result = arrayBufferToBase64(buffer),
        text3 = text2?.startsWith("image/") ? "tm_image_file" : "tm_blob_file",
        options = {
          id: uuidv4(),
          type: text3,
          text: `[File Attachment: ${item.filename} (${text2})]`,
          metadata: {
            name: item.filename,
            size: buffer.byteLength,
            type: text2,
            base64: `data:${text2};base64,${arrayBufferToBase64Result}`,
            source: "openai_code_execution",
            fileID: item.file_id,
            containerID: item.container_id,
          },
        };
      items2.push(options);
    } catch (error) {
      console.error(`Error downloading file ${item.file_id}:`, error);
    }
  return items2;
};
