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
  let items = [
    ...new Set(
      collectAttachmentParameterIDs({
        parameters,
        params,
      }),
    ),
  ];
  if (!items.length) return [];
  let items2 = (await this.getAttachmentsByIDs?.(items)) || [],
    filtered = items.filter(
      (item) => !items2.some((item2) => item2.id === item),
    );
  if (filtered.length)
    throw Error(
      `Attachment not found: ${filtered.join(", ")}. Use an attachment id from the <CHAT_ATTACHMENTS> list.`,
    );
  inlineContent &&
    validateInlineContentLength &&
    validateInlineContentLength(
      items2.reduce(
        (accumulator, item) =>
          accumulator + estimateBase64Length(item.metadata?.size || 0),
        0,
      ),
    );
  let items3 = await this._createPresignedURLsForAttachments(items2),
    items4 = await Promise.all(
      items3.map(async (item) => {
        let matches =
            item.type === "tm_text_file" && typeof item.text == "string",
          url = item.sync?.url || item.metadata?.base64;
        if (!url && item.metadata?.localBlobID) {
          if (!this.blobStorageController)
            throw Error(
              "Blob file found but blobStorageController is not provided.",
            );
          url = await this.blobStorageController.getBlobBase64(
            item.metadata.localBlobID,
          );
        }
        !url &&
          matches &&
          (url =
            item.text === ""
              ? "data:text/plain;base64,"
              : textToBase64(item.text));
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
          url: url,
        };
      }),
    );
  inlineContent &&
    validateInlineContentLength &&
    validateInlineContentLength(
      items4.reduce((accumulator, item) => accumulator + item.url.length, 0),
    );
  return items4;
}
