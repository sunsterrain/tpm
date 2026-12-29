import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import type { Attachment, ContentPart } from "../../../../shared/types";
import { collectAttachmentParameterIDs } from "../../../plugins/AttachmentParameterUtilities.ts";
import { estimateBase64Length } from "../../../plugins/ToolboxPayloads.ts";
import { textToBase64 } from "../../../attachments/AttachmentContentBuilders.ts";
import { isPublicUrl } from "../../../../shared/utils/PublicNetworkAddressValidation.ts";
import { fetchResourceBlob } from "../../../attachments/PresignedResourceFetch.ts";
import { createPresignedURLsForAttachments } from "./createPresignedURLsForAttachments.ts";

export async function resolveAttachmentParamsForPlugin(
  generator: ModelResponseGenerator,
  {
    parameters,
    params,
    inlineContent = false,
    validateInlineContentLength,
  }: {
    parameters: Record<string, any> | undefined;
    params: Record<string, any>;
    inlineContent?: boolean;
    validateInlineContentLength?: (...args: any[]) => any;
  },
) {
  const attachmentIDs = [
    ...new Set(
      collectAttachmentParameterIDs({
        parameters,
        params,
      }),
    ),
  ];
  if (!attachmentIDs.length) return [];
  const attachments = (await generator.getAttachmentsByIDs?.(attachmentIDs)) || [];
  const missingAttachmentIDs = attachmentIDs.filter(
    (item) => !attachments.some((attachment: Attachment) => attachment.id === item),
  );
  if (missingAttachmentIDs.length)
    throw Error(
      `Attachment not found: ${missingAttachmentIDs.join(", ")}. Use an attachment id from the <CHAT_ATTACHMENTS> list.`,
    );
  if (inlineContent && validateInlineContentLength) {
    validateInlineContentLength(
      attachments.reduce(
        (accumulator: any, attachment: Attachment) =>
          accumulator + estimateBase64Length(attachment.metadata?.size || 0),
        0,
      ),
    );
  }
  const presignedAttachments = await createPresignedURLsForAttachments(generator, attachments);
  const attachmentParams = await Promise.all(
    presignedAttachments.map(async (presignedAttachment: ContentPart) => {
      const isTextFile =
        presignedAttachment.type === "tm_text_file" && typeof presignedAttachment.text == "string";
      let url = presignedAttachment.sync?.url || presignedAttachment.metadata?.base64;
      if (!url && presignedAttachment.metadata?.localBlobID) {
        if (!generator.blobStorageController)
          throw Error("Blob file found but blobStorageController is not provided.");
        url = await generator.blobStorageController!.getBlobBase64(
          presignedAttachment.metadata.localBlobID,
        );
      }
      if (!url && isTextFile) {
        url =
          presignedAttachment.text === ""
            ? "data:text/plain;base64,"
            : textToBase64(presignedAttachment.text!);
      }
      if (inlineContent) {
        if (!url) throw Error(`Unable to load attachment: ${presignedAttachment.id}`);
        if (!url.startsWith("data:")) {
          if (!(await isPublicUrl(url)))
            throw Error(`Attachment URL is not allowed: ${presignedAttachment.id}`);
          url = await fetchResourceBlob(url, {
            signal: generator.abortController.signal,
            redirect: "error",
          });
        }
      }
      return {
        id: presignedAttachment.id,
        type: presignedAttachment.metadata?.type || (isTextFile ? "text/plain" : ""),
        name: presignedAttachment.metadata?.name || "Unknown",
        size: presignedAttachment.metadata?.size || 0,
        url,
      };
    }),
  );
  if (inlineContent && validateInlineContentLength) {
    validateInlineContentLength(
      attachmentParams.reduce(
        (accumulator, attachmentParam) => accumulator + attachmentParam.url!.length,
        0,
      ),
    );
  }
  return attachmentParams;
}
