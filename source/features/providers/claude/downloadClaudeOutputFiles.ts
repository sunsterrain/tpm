import { buildClaudeFileContentUrl } from "./ClaudeMessageConversion.ts";
import { v4 as uuidv4 } from "uuid";
import {
  getMimeTypeFromExtension,
  arrayBufferToBase64,
} from "../../attachments/AttachmentContentBuilders.ts";
import { fetchUrl } from "../../../shared/utils/PublicNetworkAddressValidation.ts";
import { PROVIDER_TOOL_CALL_RESULT_TYPE } from "../ProviderToolConstants.ts";
import type { ContentPart } from "../../../shared/types";

export const downloadClaudeOutputFiles = async ({
  content,
  endpoint,
  headers = {},
}: {
  content: string | ContentPart[] | null | undefined;
  endpoint: string;
  headers?: Record<string, any>;
}) => {
  if (!Array.isArray(content)) return [];
  const outputFiles = [];
  const seenFileIDs = new Set<any>();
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
        !seenFileIDs.has(resultPart.file_id)
      ) {
        seenFileIDs.add(resultPart.file_id);
        outputFiles.push({
          file_id: resultPart.file_id,
        });
      }
    }
  }
  if (outputFiles.length === 0) return [];
  const downloadedFiles = [];
  for (const item of outputFiles) {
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
      } catch (error: any) {
        if (error.name === "TypeError") {
          console.error(`Network error while downloading file ${item.file_id}:`, error);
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
      const contentDisposition = response.headers.get("Content-Disposition");
      let filename = "file";
      if (contentDisposition) {
        const match = contentDisposition.match(/filename="?([^";\n]+)"?/);
        if (match) {
          filename = match[1];
        }
      }
      const contentType =
        response.headers.get("Content-Type") || getMimeTypeFromExtension(filename);
      const fileBuffer = await response.arrayBuffer();
      const base64Data = arrayBufferToBase64(fileBuffer);
      const type = contentType?.startsWith("image/") ? "tm_image_file" : "tm_blob_file";
      const outputFile = {
        id: uuidv4(),
        type,
        text: `[File Attachment: ${filename} (${contentType})]`,
        metadata: {
          name: filename,
          size: fileBuffer.byteLength,
          type: contentType,
          base64: `data:${contentType};base64,${base64Data}`,
          source: "anthropic_code_execution",
          fileID: item.file_id,
        },
      };
      downloadedFiles.push(outputFile);
    } catch (error: any) {
      console.error(`Error downloading file ${item.file_id}:`, error);
    }
  }
  return downloadedFiles;
};
