import type { Attachment } from "../../../shared/types";
import { readFileAsDataURL } from "../../attachments/AttachmentContentBuilders.ts";
import { getBlobAsDataURL } from "../../../services/storage/ChatStorage.ts";
import { extractAttachmentRefIds } from "../../attachments/AttachmentReferenceResolver.ts";

/** Gathers the files an artifact uses, so the shared copy can show them. */
export async function collectArtifactAttachments({
  source,
  attachmentRegistry,
}: {
  source: string;
  attachmentRegistry: Record<string, Attachment>;
}) {
  let hasMissingAttachments = false;
  const sharedAttachments: Record<string, any> = {};
  for (const attachmentRefId of extractAttachmentRefIds(source)) {
    let sync;
    const attachmentRegistryEntry = attachmentRegistry[attachmentRefId];
    const metadata: any = {
      name: attachmentRegistryEntry?.metadata?.name,
      type: attachmentRegistryEntry?.metadata?.type,
      size: attachmentRegistryEntry?.metadata?.size,
    };
    if (attachmentRegistryEntry?.sync?.url) {
      const attachmentURL = new URL(attachmentRegistryEntry.sync.url);
      attachmentURL.searchParams.delete("presign_token");
      sync = {
        blobID: attachmentRegistryEntry.sync.blobID,
        url: attachmentURL.toString(),
      };
    } else {
      metadata.base64 = attachmentRegistryEntry?.metadata?.base64;
      if (!metadata.base64 && attachmentRegistryEntry?.metadata?.localBlobID) {
        metadata.base64 = await getBlobAsDataURL(
          attachmentRegistryEntry.metadata.localBlobID,
        ).catch((error) => {
          console.error("Failed to read artifact attachment", error);
          return null;
        });
      }
      if (!(metadata.base64 || typeof attachmentRegistryEntry?.text != "string")) {
        metadata.base64 = await readFileAsDataURL(
          new Blob([attachmentRegistryEntry.text], {
            type: metadata.type || "text/plain",
          }),
        );
      }
      if (!metadata.base64) {
        hasMissingAttachments = true;
        continue;
      }
    }
    sharedAttachments[attachmentRefId] = {
      id: attachmentRefId,
      type: attachmentRegistryEntry.type,
      metadata,
      sync,
    };
  }
  return { sharedAttachments, hasMissingAttachments };
}
