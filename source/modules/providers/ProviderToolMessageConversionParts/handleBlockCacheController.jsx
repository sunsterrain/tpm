import { w } from "../ProviderToolMessageConversion.jsx";
import { m as ProviderToolConstants_m, ProviderToolConstants_e, ProviderToolConstants_$ } from "../ProviderToolConstants.jsx";
import { s as AttachmentPromptFormatter_s } from "../../attachments/AttachmentPromptFormatter.jsx";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.jsx";
import { Base64DataUrlParser_f } from "../../attachments/Base64DataUrlParser.jsx";
import { PresignedResourceFetch_D } from "../../attachments/PresignedResourceFetch.jsx";
import { Z as PublicNetworkAddressValidation_Z } from "../../state/PublicNetworkAddressValidation.jsx";
export const handleBlockCacheController = async ({
  block,
  cacheController,
  blobStorageController,
  convertSubContent = true,
  pdfSupported,
  externalImageURLSupported
}) => {
  if ("image_url" === block.type && block.image_url?.url) {
    let s = block.image_url?.url;
    if (!externalImageURLSupported && !s?.startsWith("data:image")) {
      if (!(await PublicNetworkAddressValidation_Z(s))) throw Error(`This image can't be processed. Please re-upload the image and try again. Image URL: ${s}`);
      s = await PresignedResourceFetch_D(s);
    }
    if (s?.startsWith("data:image")) {
      let {
        mimeType,
        data
      } = Base64DataUrlParser_f(s);
      return {
        type: "image",
        source: {
          type: "base64",
          media_type: mimeType,
          data
        }
      };
    }
    return {
      type: "image",
      source: {
        type: "url",
        url: s
      }
    };
  }
  if (["tm_image_file", "tm_text_file", "tm_blob_file"].includes(block.type)) {
    if ("tm_image_file" === block.type && block.sync?.url) {
      if (!externalImageURLSupported) {
        let {
            base64: c
          } = await parseAttachmentWithCache(block, {
            cacheController,
            blobStorageController
          }),
          {
            mimeType: p,
            data: m
          } = Base64DataUrlParser_f(c);
        return {
          type: "image",
          source: {
            type: "base64",
            media_type: p,
            data: m
          }
        };
      }
      return {
        type: "image",
        source: {
          type: "url",
          url: block.sync.url
        }
      };
    }
    let p = pdfSupported && block.metadata?.fileFormat === "pdf" && block.metadata?.numPages <= 100;
    if (p && externalImageURLSupported && block.sync?.url) return {
      type: "document",
      source: {
        type: "url",
        url: block.sync.url
      }
    };
    let {
      text,
      base64
    } = await parseAttachmentWithCache(block, {
      rawPDF: p,
      cacheController,
      blobStorageController
    });
    if (p && base64) return {
      type: "document",
      source: {
        type: "base64",
        media_type: "application/pdf",
        data: base64.replace(/^data:application\/pdf;base64,/, "")
      }
    };
    if (text) return {
      type: "text",
      text
    };
    if ("tm_blob_file" === block.type) return {
      type: "text",
      text: AttachmentPromptFormatter_s(block)
    };
    let {
      mimeType,
      data
    } = Base64DataUrlParser_f(base64);
    return {
      type: "image",
      source: {
        type: "base64",
        media_type: mimeType,
        data
      }
    };
  }
  if ("tool_result" === block.type && Array.isArray(block.content) && convertSubContent) {
    let l = await Promise.all(block.content.map(o => handleBlockCacheController({
      block: o,
      cacheController,
      convertSubContent: false,
      blobStorageController,
      pdfSupported,
      externalImageURLSupported
    })));
    return {
      ...block,
      content: l
    };
  }
  if (block.type === ProviderToolConstants_m || block.type === ProviderToolConstants_e) if (block.name === ProviderToolConstants_$.ANTHROPIC_CODE_EXECUTION) return w({
    block
  });else return null;
  return block;
};
