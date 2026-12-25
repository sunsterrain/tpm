import { buildClaudeFileContentUrl } from "./ClaudeMessageConversion.js";
import { v4 as uuidv4 } from "uuid";
import {
  getMimeTypeFromExtension,
  arrayBufferToBase64,
} from "../../attachments/AttachmentContentBuilders.js";
import { fetchUrl } from "../../../shared/utils/PublicNetworkAddressValidation.js";
import { PROVIDER_TOOL_CALL_RESULT_TYPE } from "../ProviderToolConstants.js";

export const downloadClaudeOutputFiles = async ({
  content,
  endpoint,
  headers = {},
}) => {
  if (!Array.isArray(content)) return [];
  const items = [];
  const set = new Set();
  for (const item of content.filter(
    (block) =>
      block?.type === "bash_code_execution_tool_result" ||
      (block?.type === PROVIDER_TOOL_CALL_RESULT_TYPE &&
        block?.originalResult?.type === "bash_code_execution_tool_result"),
  )) {
    for (const resultPart of (item?.type === PROVIDER_TOOL_CALL_RESULT_TYPE
      ? item.originalResult?.content?.content
      : item?.content?.content) || []) {
      if (
        resultPart?.type === "bash_code_execution_output" &&
        resultPart?.file_id &&
        !set.has(resultPart.file_id)
      ) {
        set.add(resultPart.file_id);
        items.push({
          file_id: resultPart.file_id,
        });
      }
    }
  }
  if (items.length === 0) return [];
  const downloadedFiles = [];
  for (const item of items) {
    try {
      let response;
      const claudeFileContentUrl = buildClaudeFileContentUrl({
        endpoint,
        fileID: item.file_id,
      });
      try {
        response = await fetchUrl(claudeFileContentUrl, {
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
      if (!response.ok) {
        console.error(
          `Failed to download file ${item.file_id}: ${response.status} ${response.statusText}`,
        );
        continue;
      }
      const text = response.headers.get("Content-Disposition");
      let filename = "file";
      if (text) {
        const match = text.match(/filename="?([^";\n]+)"?/);
        if (match) {
          filename = match[1];
        }
      }
      const contentType =
        response.headers.get("Content-Type") ||
        getMimeTypeFromExtension(filename);
      const _ = await response.arrayBuffer();
      const arrayBufferToBase64Result = arrayBufferToBase64(_);
      const type = contentType?.startsWith("image/")
        ? "tm_image_file"
        : "tm_blob_file";
      const options = {
        id: uuidv4(),
        type,
        text: `[File Attachment: ${filename} (${contentType})]`,
        metadata: {
          name: filename,
          size: _.byteLength,
          type: contentType,
          base64: `data:${contentType};base64,${arrayBufferToBase64Result}`,
          source: "anthropic_code_execution",
          fileID: item.file_id,
        },
      };
      downloadedFiles.push(options);
    } catch (error) {
      console.error(`Error downloading file ${item.file_id}:`, error);
    }
  }
  return downloadedFiles;
};
