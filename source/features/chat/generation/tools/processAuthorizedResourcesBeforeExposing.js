import { cloneValue } from "../../../../shared/utils/data.js";
import { extractPluginInput } from "../../../plugins/pluginExecution.js";
import { ATTACHMENT_REF_TYPE } from "../../../attachments/AttachmentReferenceResolver.js";
import { parseAttachmentWithCache } from "../../../attachments/AttachmentTextExtraction.js";

export async function processAuthorizedResourcesBeforeExposing(resources) {
  if (!resources) return resources;
  const clonedValue = cloneValue(resources);
  const { userMessage, previousRunOutput } = clonedValue;
  if (userMessage) {
    const [message] = await this._createPresignedURLsForMessageAttachments(
      await this._resolveAttachmentRefs([userMessage]),
    );
    const pluginInput = extractPluginInput(message);
    pluginInput.attachments = await Promise.all(
      pluginInput.attachments.map(async (attachment) => {
        if (!attachment.localBlobID) return attachment;
        if (!this.blobStorageController)
          throw Error(
            "Blob file found but blobStorageController is not provided.",
          );
        const blobBase64 = await this.blobStorageController.getBlobBase64(
          attachment.localBlobID,
        );
        attachment.url = blobBase64;
        delete attachment.localBlobID;
        return attachment;
      }),
    );
    clonedValue.userMessage = pluginInput;
  }
  if (Array.isArray(previousRunOutput?.cards)) {
    const attachmentIDs = previousRunOutput.cards
      .filter((card) => card?.type === ATTACHMENT_REF_TYPE)
      .map((card) => card.id);
    const items =
      (attachmentIDs.length &&
        (await this.getAttachmentsByIDs?.(attachmentIDs))) ||
      [];
    const authorizedCards = previousRunOutput.cards.map((card) => {
      if (card?.type === ATTACHMENT_REF_TYPE) {
        const matchingItem = items.find((item) => item.id === card.id);
        return matchingItem
          ? {
              ...matchingItem,
              image: card.image,
            }
          : card;
      }
      return card.type === "image" && card.image?.blobID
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
    if (authorizedCards.some((item) => item.type === "tm_image_file")) {
      const presignedCards =
        await this._createPresignedURLsForAttachments(authorizedCards);
      previousRunOutput.cards = await Promise.all(
        presignedCards.map(async (presignedCard) => {
          if (presignedCard.type !== "tm_image_file") return presignedCard;
          const { base64 } = await parseAttachmentWithCache(presignedCard, {
            cacheController: this.cacheController,
            blobStorageController: this.blobStorageController,
          });
          return {
            ...presignedCard,
            type: "image",
            image: {
              ...presignedCard.image,
              url: base64,
            },
          };
        }),
      );
    }
  }
  return clonedValue;
}
