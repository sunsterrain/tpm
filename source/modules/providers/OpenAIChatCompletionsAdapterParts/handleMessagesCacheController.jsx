import { g } from "../OpenAIChatCompletionsAdapter.jsx";
import { joinTextParts } from "../../chat/ContextWindowTruncation.jsx";
import { formatAttachmentDescription } from "../../attachments/AttachmentPromptFormatter.jsx";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.jsx";
import { summarizeAttachmentSizes } from "../../ChatUtilities.jsx";
export const handleMessagesCacheController = async ({
  messages,
  cacheController,
  blobStorageController,
  pdfSupported,
  externalPDFURLSupported,
  externalImageURLSupported = true,
}) => {
  let { totalSizeInMB } = summarizeAttachmentSizes(messages),
    _ = pdfSupported && totalSizeInMB <= 50,
    b = async (o) => {
      let u;
      if (o.metadata?.localBlobID) {
        if (!blobStorageController)
          throw Error(
            "Blob file found but blobStorageController is not provided",
          );
        if (
          !(u = await blobStorageController.getBlobBase64(
            o.metadata.localBlobID,
            {
              metadata: o.metadata,
            },
          ))
        )
          throw Error(
            `Unable to access the attachment "${o.metadata.name || ""}". Please try again or check your attachments.`,
          );
      } else if (!externalImageURLSupported && o.sync?.url) {
        let { base64 } = await parseAttachmentWithCache(o, {
          cacheController,
          blobStorageController,
        });
        u = base64;
      } else u = o.sync?.url || o.metadata.base64;
      return {
        type: "image_url",
        image_url: {
          url: u,
          detail: "high",
        },
      };
    };
  return await Promise.all(
    messages.map(async (o) => {
      if (!Array.isArray(o.content)) return o;
      if (["user", "tool"].includes(o.role)) {
        let u = (
          await Promise.all(
            o.content.map(async (u) => {
              let d = g(u);
              if (d) return d;
              if ("tm_image_file" === u.type) return await b(u);
              if (["tm_text_file", "tm_blob_file"].includes(u.type)) {
                if (
                  _ &&
                  "user" === o.role &&
                  u.metadata?.fileFormat === "pdf" &&
                  u.metadata?.size < 0x3200000
                ) {
                  let o;
                  if (externalPDFURLSupported && u.sync?.url) o = u.sync.url;
                  else {
                    let { base64 } = await parseAttachmentWithCache(u, {
                      rawPDF: true,
                      cacheController,
                      blobStorageController,
                    });
                    o = base64;
                  }
                  return {
                    type: "file",
                    file: {
                      filename: u.metadata?.name || "file.pdf",
                      file_data: o,
                    },
                  };
                }
                let { text } = await parseAttachmentWithCache(u, {
                  cacheController,
                  blobStorageController,
                });
                return text
                  ? {
                      type: "text",
                      text,
                    }
                  : {
                      type: "text",
                      text: formatAttachmentDescription(u),
                    };
              }
              return u;
            }),
          )
        ).filter((o) => "string" != typeof o.text || "" !== o.text.trim());
        return {
          ...o,
          content: joinTextParts(u),
        };
      }
      if ("assistant" === o.role) {
        let s = await Promise.all(
          o.content.map(async (o) => {
            let s = g(o);
            return s || ("tm_image_file" === o.type ? await b(o) : o);
          }),
        );
        return {
          ...o,
          content: s,
        };
      }
      return o;
    }),
  );
};
