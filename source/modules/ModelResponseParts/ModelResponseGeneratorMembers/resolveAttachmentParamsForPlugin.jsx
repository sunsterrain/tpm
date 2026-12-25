import { collectAttachmentParameterIDs } from "../../plugins/AttachmentParameterUtilities.jsx";
import { estimateBase64Length } from "../../ToolboxPayloads.jsx";
import { textToBase64 } from "../../attachments/AttachmentContentBuilders.jsx";
import { isPublicUrl } from "../../state/PublicNetworkAddressValidation.jsx";
import { fetchResourceBlob } from "../../attachments/PresignedResourceFetch.jsx";
export async function resolveAttachmentParamsForPlugin({
  parameters,
  params,
  inlineContent = false,
  validateInlineContentLength,
}) {
  const items = [
    ...new Set(
      collectAttachmentParameterIDs({
        parameters,
        params,
      }),
    ),
  ];
  if (!items.length) return [];
  const attachments = (await this.getAttachmentsByIDs?.(items)) || [];
  const filtered = items.filter(
    (item) => !attachments.some((attachment) => attachment.id === item),
  );
  if (filtered.length)
    throw Error(
      `Attachment not found: ${filtered.join(", ")}. Use an attachment id from the <CHAT_ATTACHMENTS> list.`,
    );
  if (inlineContent && validateInlineContentLength) {
    validateInlineContentLength(
      attachments.reduce(
        (accumulator, attachment) =>
          accumulator + estimateBase64Length(attachment.metadata?.size || 0),
        0,
      ),
    );
  }
  const presignedAttachments =
    await this._createPresignedURLsForAttachments(attachments);
  const attachmentParams = await Promise.all(
    presignedAttachments.map(async (item) => {
      const matches =
        item.type === "tm_text_file" && typeof item.text == "string";
      let url = item.sync?.url || item.metadata?.base64;
      if (!url && item.metadata?.localBlobID) {
        if (!this.blobStorageController)
          throw Error(
            "Blob file found but blobStorageController is not provided.",
          );
        url = await this.blobStorageController.getBlobBase64(
          item.metadata.localBlobID,
        );
      }
      if (!url && matches) {
        url =
          item.text === ""
            ? "data:text/plain;base64,"
            : textToBase64(item.text);
      }
      if (inlineContent) {
        if (!url) throw Error(`Unable to load attachment: ${item.id}`);
        if (!url.startsWith("data:")) {
          if (!(await isPublicUrl(url)))
            throw Error(`Attachment URL is not allowed: ${item.id}`);
          url = await fetchResourceBlob(url, {
            signal: this.abortController.signal,
            redirect: "error",
          });
        }
      }
      return {
        id: item.id,
        type: item.metadata?.type || (matches ? "text/plain" : ""),
        name: item.metadata?.name || "Unknown",
        size: item.metadata?.size || 0,
        url,
      };
    }),
  );
  if (inlineContent && validateInlineContentLength) {
    validateInlineContentLength(
      attachmentParams.reduce(
        (accumulator, attachmentParam) =>
          accumulator + attachmentParam.url.length,
        0,
      ),
    );
  }
  return attachmentParams;
}
