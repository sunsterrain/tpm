import { buildClaudeFileContentUrl } from "../ProviderToolMessageConversion.jsx";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
import {
  getMimeTypeFromExtension,
  arrayBufferToBase64,
} from "../../attachments/AttachmentContentBuilders.jsx";
import { fetchUrl } from "../../state/PublicNetworkAddressValidation.jsx";
import { PROVIDER_TOOL_CALL_RESULT_TYPE } from "../ProviderToolConstants.jsx";
export const handleContentEndpoint = async ({
  content,
  endpoint,
  headers = {},
}) => {
  if (!Array.isArray(content)) return [];
  let items = [],
    set = new Set();
  for (let item of content.filter(
    (item2) =>
      item2?.type === "bash_code_execution_tool_result" ||
      (item2?.type === PROVIDER_TOOL_CALL_RESULT_TYPE &&
        item2?.originalResult?.type === "bash_code_execution_tool_result"),
  ))
    for (let item2 of (item?.type === PROVIDER_TOOL_CALL_RESULT_TYPE
      ? item.originalResult?.content?.content
      : item?.content?.content) || [])
      if (
        item2?.type === "bash_code_execution_output" &&
        item2?.file_id &&
        !set.has(item2.file_id)
      ) {
        set.add(item2.file_id);
        items.push({
          file_id: item2.file_id,
        });
      }
  if (items.length === 0) return [];
  let items2 = [];
  for (let item of items)
    try {
      let value,
        claudeFileContentUrl = buildClaudeFileContentUrl({
          endpoint,
          fileID: item.file_id,
        });
      try {
        value = await fetchUrl(claudeFileContentUrl, {
          method: "GET",
          headers: {
            ...headers,
            "anthropic-beta": "files-api-2025-04-14",
          },
        });
      } catch (error) {
        if (error.name === "TypeError") {
          console.error(
            `Network error while downloading file ${item.file_id}:`,
            error,
          );
          continue;
        }
        throw error;
      }
      if (!value.ok) {
        console.error(
          `Failed to download file ${item.file_id}: ${value.status} ${value.statusText}`,
        );
        continue;
      }
      let text = value.headers.get("Content-Disposition"),
        text2 = "file";
      if (text) {
        let match = text.match(/filename="?([^";\n]+)"?/);
        match && (text2 = match[1]);
      }
      let text3 =
          value.headers.get("Content-Type") || getMimeTypeFromExtension(text2),
        _ = await value.arrayBuffer(),
        arrayBufferToBase64Result = arrayBufferToBase64(_),
        text4 = text3?.startsWith("image/") ? "tm_image_file" : "tm_blob_file",
        options = {
          id: uuidv4(),
          type: text4,
          text: `[File Attachment: ${text2} (${text3})]`,
          metadata: {
            name: text2,
            size: _.byteLength,
            type: text3,
            base64: `data:${text3};base64,${arrayBufferToBase64Result}`,
            source: "anthropic_code_execution",
            fileID: item.file_id,
          },
        };
      items2.push(options);
    } catch (error) {
      console.error(`Error downloading file ${item.file_id}:`, error);
    }
  return items2;
};
