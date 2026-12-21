import { cloneValue, extractPluginInput } from "../../ChatUtilities.jsx";
import { ATTACHMENT_REF_TYPE } from "../../chat/AttachmentReferenceResolver.jsx";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.jsx";
export async function processAuthorizedResourcesBeforeExposing(value) {
  if (!value) return value;
  let cloneValueResult = cloneValue(value),
    { userMessage, previousRunOutput } = cloneValueResult;
  if (userMessage) {
    let [value2] = await this._createPresignedURLsForMessageAttachments(
        await this._resolveAttachmentRefs([userMessage]),
      ),
      pluginInput = extractPluginInput(value2);
    pluginInput.attachments = await Promise.all(
      pluginInput.attachments.map(async (attachment) => {
        if (!attachment.localBlobID) return attachment;
        if (!this.blobStorageController)
          throw Error(
            "Blob file found but blobStorageController is not provided.",
          );
        let value3 = await this.blobStorageController.getBlobBase64(
          attachment.localBlobID,
        );
        attachment.url = value3;
        delete attachment.localBlobID;
        return attachment;
      }),
    );
    cloneValueResult.userMessage = pluginInput;
  }
  if (Array.isArray(previousRunOutput?.cards)) {
    let mapped = previousRunOutput.cards
        .filter((card) => card?.type === ATTACHMENT_REF_TYPE)
        .map((item) => item.id),
      items =
        (mapped.length && (await this.getAttachmentsByIDs?.(mapped))) || [],
      mapped2 = previousRunOutput.cards.map((card) => {
        if (card?.type === ATTACHMENT_REF_TYPE) {
          let found = items.find((item) => item.id === card.id);
          return found
            ? {
                ...found,
                image: card.image,
              }
            : card;
        }
        return "image" === card.type && card.image?.blobID
          ? {
              ...card,
              type: "tm_image_file",
              sync: {
                url: card.image.url,
                blobID: card.image.blobID,
                at: card.image.syncedAt,
              },
            }
          : card;
      });
    if (mapped2.some((item) => "tm_image_file" === item.type)) {
      let items2 = await this._createPresignedURLsForAttachments(mapped2);
      previousRunOutput.cards = await Promise.all(
        items2.map(async (item) => {
          if ("tm_image_file" !== item.type) return item;
          let { base64 } = await parseAttachmentWithCache(item, {
            cacheController: this.cacheController,
            blobStorageController: this.blobStorageController,
          });
          return {
            ...item,
            type: "image",
            image: {
              ...item.image,
              url: base64,
            },
          };
        }),
      );
    }
  }
  return cloneValueResult;
}
