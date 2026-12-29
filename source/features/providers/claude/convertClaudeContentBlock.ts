import type { CacheController } from "../../chat/generation/generatorTypes.ts";
import type { BlobStorageController } from "../../chat/generation/generatorTypes.ts";
import type { Attachment, ContentPart } from "../../../shared/types";
import { getAnthropicCodeExecutionOriginalCall } from "./ClaudeMessageConversion.ts";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
  PROVIDER_TOOL_IDS,
} from "../ProviderToolConstants.ts";
import { formatAttachmentDescription } from "../../attachments/AttachmentPromptFormatter.ts";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.ts";
import { Base64DataUrlParser } from "../../attachments/Base64DataUrlParser.ts";
import { fetchResourceBlob } from "../../attachments/PresignedResourceFetch.ts";
import { isPublicUrl } from "../../../shared/utils/PublicNetworkAddressValidation.ts";

export const convertClaudeContentBlock = async ({
  block,
  cacheController,
  blobStorageController,
  convertSubContent = true,
  pdfSupported,
  externalImageURLSupported,
}: {
  block: ContentPart;
  cacheController?: CacheController;
  blobStorageController?: BlobStorageController;
  convertSubContent?: boolean;
  pdfSupported: boolean;
  externalImageURLSupported: boolean;
}): Promise<any> => {
  if (block.type === "image_url" && block.image_url?.url) {
    let url = block.image_url?.url;
    if (!externalImageURLSupported && !url?.startsWith("data:image")) {
      if (!(await isPublicUrl(url)))
        throw Error(
          `This image can't be processed. Please re-upload the image and try again. Image URL: ${url}`,
        );
      url = await fetchResourceBlob(url);
    }
    if (url?.startsWith("data:image")) {
      const { mimeType, data } = Base64DataUrlParser(url);
      return {
        type: "image",
        source: {
          type: "base64",
          media_type: mimeType,
          data,
        },
      };
    }
    return {
      type: "image",
      source: {
        type: "url",
        url,
      },
    };
  }
  if (["tm_image_file", "tm_text_file", "tm_blob_file"].includes(block.type)) {
    if (block.type === "tm_image_file" && block.sync?.url) {
      if (!externalImageURLSupported) {
        const { base64: base } = await parseAttachmentWithCache(block, {
          cacheController,
          blobStorageController,
        });
        const { mimeType, data: base64Data } = Base64DataUrlParser(base);
        return {
          type: "image",
          source: {
            type: "base64",
            media_type: mimeType,
            data: base64Data,
          },
        };
      }
      return {
        type: "image",
        source: {
          type: "url",
          url: block.sync.url,
        },
      };
    }
    const isSupportedPDF =
      pdfSupported && block.metadata?.fileFormat === "pdf" && block.metadata?.numPages <= 100;
    if (isSupportedPDF && externalImageURLSupported && block.sync?.url)
      return {
        type: "document",
        source: {
          type: "url",
          url: block.sync.url,
        },
      };
    const { text, base64 } = await parseAttachmentWithCache(block, {
      rawPDF: isSupportedPDF,
      cacheController,
      blobStorageController,
    });
    if (isSupportedPDF && base64)
      return {
        type: "document",
        source: {
          type: "base64",
          media_type: "application/pdf",
          data: base64.replace(/^data:application\/pdf;base64,/, ""),
        },
      };
    if (text)
      return {
        type: "text",
        text,
      };
    if (block.type === "tm_blob_file")
      return {
        type: "text",
        text: formatAttachmentDescription(block as Attachment),
      };
    const { mimeType, data } = Base64DataUrlParser(base64);
    return {
      type: "image",
      source: {
        type: "base64",
        media_type: mimeType,
        data,
      },
    };
  }
  if (block.type === "tool_result" && Array.isArray(block.content) && convertSubContent) {
    const content = await Promise.all(
      block.content.map((block: ContentPart) =>
        convertClaudeContentBlock({
          block,
          cacheController,
          convertSubContent: false,
          blobStorageController,
          pdfSupported,
          externalImageURLSupported,
        }),
      ),
    );
    return {
      ...block,
      content,
    };
  }
  if (block.type === PROVIDER_TOOL_CALL_TYPE || block.type === PROVIDER_TOOL_CALL_RESULT_TYPE) {
    if (block.name === PROVIDER_TOOL_IDS.ANTHROPIC_CODE_EXECUTION)
      return getAnthropicCodeExecutionOriginalCall({
        block: block as Attachment,
      });
    else return null;
  }
  return block;
};
