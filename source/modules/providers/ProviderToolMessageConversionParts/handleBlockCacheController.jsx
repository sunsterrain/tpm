import { PublicNetworkAddressValidationSection1, PresignedResourceFetchApi, Base64DataUrlParserApi, AttachmentTextExtractionApi, AttachmentPromptFormatterApi, ProviderToolConstantsApi, w } from "../ProviderToolMessageConversion.jsx";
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
      if (!(await (0, PublicNetworkAddressValidationSection1.Z)(s))) throw Error(`This image can't be processed. Please re-upload the image and try again. Image URL: ${s}`);
      s = await (0, PresignedResourceFetchApi.D)(s);
    }
    if (s?.startsWith("data:image")) {
      let {
        mimeType,
        data
      } = (0, Base64DataUrlParserApi.f)(s);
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
          } = await (0, AttachmentTextExtractionApi.parseAttachmentWithCache)(block, {
            cacheController,
            blobStorageController
          }),
          {
            mimeType: p,
            data: m
          } = (0, Base64DataUrlParserApi.f)(c);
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
    } = await (0, AttachmentTextExtractionApi.parseAttachmentWithCache)(block, {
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
      text: (0, AttachmentPromptFormatterApi.s)(block)
    };
    let {
      mimeType,
      data
    } = (0, Base64DataUrlParserApi.f)(base64);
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
  if (block.type === ProviderToolConstantsApi.m || block.type === ProviderToolConstantsApi.e) if (block.name === ProviderToolConstantsApi.$.ANTHROPIC_CODE_EXECUTION) return w({
    block
  });else return null;
  return block;
};
