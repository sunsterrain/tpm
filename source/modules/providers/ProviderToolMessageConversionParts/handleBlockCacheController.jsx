import { getAnthropicCodeExecutionOriginalCall } from "../ProviderToolMessageConversion.jsx";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
  PROVIDER_TOOL_IDS,
} from "../ProviderToolConstants.jsx";
import { formatAttachmentDescription } from "../../attachments/AttachmentPromptFormatter.jsx";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.jsx";
import { Base64DataUrlParser } from "../../attachments/Base64DataUrlParser.jsx";
import { fetchResourceBlob } from "../../attachments/PresignedResourceFetch.jsx";
import { isPublicUrl } from "../../state/PublicNetworkAddressValidation.jsx";
export const handleBlockCacheController = async ({
  block,
  cacheController,
  blobStorageController,
  convertSubContent = true,
  pdfSupported,
  externalImageURLSupported,
}) => {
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
      let { mimeType, data } = Base64DataUrlParser(url);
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
        url: url,
      },
    };
  }
  if (["tm_image_file", "tm_text_file", "tm_blob_file"].includes(block.type)) {
    if (block.type === "tm_image_file" && block.sync?.url) {
      if (!externalImageURLSupported) {
        let { base64: base642 } = await parseAttachmentWithCache(block, {
            cacheController,
            blobStorageController,
          }),
          { mimeType: mimeType2, data: data2 } = Base64DataUrlParser(base642);
        return {
          type: "image",
          source: {
            type: "base64",
            media_type: mimeType2,
            data: data2,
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
    let matches =
      pdfSupported &&
      block.metadata?.fileFormat === "pdf" &&
      block.metadata?.numPages <= 100;
    if (matches && externalImageURLSupported && block.sync?.url)
      return {
        type: "document",
        source: {
          type: "url",
          url: block.sync.url,
        },
      };
    let { text, base64 } = await parseAttachmentWithCache(block, {
      rawPDF: matches,
      cacheController,
      blobStorageController,
    });
    if (matches && base64)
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
        text: formatAttachmentDescription(block),
      };
    let { mimeType, data } = Base64DataUrlParser(base64);
    return {
      type: "image",
      source: {
        type: "base64",
        media_type: mimeType,
        data,
      },
    };
  }
  if (
    block.type === "tool_result" &&
    Array.isArray(block.content) &&
    convertSubContent
  ) {
    let value = await Promise.all(
      block.content.map((item) =>
        handleBlockCacheController({
          block: item,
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
      content: value,
    };
  }
  if (
    block.type === PROVIDER_TOOL_CALL_TYPE ||
    block.type === PROVIDER_TOOL_CALL_RESULT_TYPE
  )
    if (block.name === PROVIDER_TOOL_IDS.ANTHROPIC_CODE_EXECUTION)
      return getAnthropicCodeExecutionOriginalCall({
        block,
      });
    else return null;
  return block;
};
