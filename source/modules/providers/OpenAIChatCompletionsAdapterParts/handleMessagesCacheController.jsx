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
    callback = async (value) => {
      let url;
      if (value.metadata?.localBlobID) {
        if (!blobStorageController)
          throw Error(
            "Blob file found but blobStorageController is not provided",
          );
        if (
          !(url = await blobStorageController.getBlobBase64(
            value.metadata.localBlobID,
            {
              metadata: value.metadata,
            },
          ))
        )
          throw Error(
            `Unable to access the attachment "${value.metadata.name || ""}". Please try again or check your attachments.`,
          );
      } else if (!externalImageURLSupported && value.sync?.url) {
        let { base64 } = await parseAttachmentWithCache(value, {
          cacheController,
          blobStorageController,
        });
        url = base64;
      } else url = value.sync?.url || value.metadata.base64;
      return {
        type: "image_url",
        image_url: {
          url: url,
          detail: "high",
        },
      };
    };
  return await Promise.all(
    messages.map(async (message) => {
      if (!Array.isArray(message.content)) return message;
      if (["user", "tool"].includes(message.role)) {
        let filtered = (
          await Promise.all(
            message.content.map(async (item) => {
              let value = g(item);
              if (value) return value;
              if ("tm_image_file" === item.type) return await callback(item);
              if (["tm_text_file", "tm_blob_file"].includes(item.type)) {
                if (
                  _ &&
                  "user" === message.role &&
                  item.metadata?.fileFormat === "pdf" &&
                  item.metadata?.size < 0x3200000
                ) {
                  let url;
                  if (externalPDFURLSupported && item.sync?.url)
                    url = item.sync.url;
                  else {
                    let { base64 } = await parseAttachmentWithCache(item, {
                      rawPDF: true,
                      cacheController,
                      blobStorageController,
                    });
                    url = base64;
                  }
                  return {
                    type: "file",
                    file: {
                      filename: item.metadata?.name || "file.pdf",
                      file_data: url,
                    },
                  };
                }
                let { text } = await parseAttachmentWithCache(item, {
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
                      text: formatAttachmentDescription(item),
                    };
              }
              return item;
            }),
          )
        ).filter(
          (item) => "string" != typeof item.text || "" !== item.text.trim(),
        );
        return {
          ...message,
          content: joinTextParts(filtered),
        };
      }
      if ("assistant" === message.role) {
        let value = await Promise.all(
          message.content.map(async (item) => {
            let value2 = g(item);
            return (
              value2 ||
              ("tm_image_file" === item.type ? await callback(item) : item)
            );
          }),
        );
        return {
          ...message,
          content: value,
        };
      }
      return message;
    }),
  );
};
