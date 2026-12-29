import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import { extractPluginInput } from "../../../plugins/pluginExecution.ts";
import { ATTACHMENT_REF_TYPE } from "../../../attachments/AttachmentReferenceResolver.ts";
import { parseAttachmentWithCache } from "../../../attachments/AttachmentTextExtraction.ts";
import type { Attachment, ContentPart } from "../../../../shared/types";
import { createPresignedURLsForAttachments } from "./createPresignedURLsForAttachments.ts";
import { createPresignedURLsForMessageAttachments } from "./createPresignedURLsForMessageAttachments.ts";

export async function processAuthorizedResourcesBeforeExposing(
  generator: ModelResponseGenerator,
  resources: any,
) {
  if (!resources) return resources;
  const clonedValue = structuredClone(resources);
  const { userMessage, previousRunOutput } = clonedValue;
  if (userMessage) {
    const [message] = await createPresignedURLsForMessageAttachments(
      generator,
      await generator._resolveAttachmentRefs([userMessage]),
    );
    const pluginInput = extractPluginInput(message);
    pluginInput.attachments = await Promise.all(
      pluginInput.attachments.map(async (attachment) => {
        if (!attachment.localBlobID) return attachment;
        if (!generator.blobStorageController)
          throw Error("Blob file found but blobStorageController is not provided.");
        const blobBase64 = await generator.blobStorageController!.getBlobBase64(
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
      .filter((card: any) => card?.type === ATTACHMENT_REF_TYPE)
      .map((card: any) => card.id);
    const items =
      (attachmentIDs.length && (await generator.getAttachmentsByIDs?.(attachmentIDs))) || [];
    const authorizedCards = previousRunOutput.cards.map((card: any) => {
      if (card?.type === ATTACHMENT_REF_TYPE) {
        const matchingItem = items.find((item: any) => item.id === card.id);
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
    if (authorizedCards.some((item: any) => item.type === "tm_image_file")) {
      const presignedCards = await createPresignedURLsForAttachments(generator, authorizedCards);
      previousRunOutput.cards = await Promise.all(
        presignedCards.map(async (presignedCard: ContentPart | Attachment) => {
          if (presignedCard.type !== "tm_image_file") return presignedCard;
          const { base64 } = await parseAttachmentWithCache(presignedCard, {
            cacheController: generator.cacheController,
            blobStorageController: generator.blobStorageController,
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
