import { AttachmentBlobUrlHook } from "../../attachments/AttachmentBlobUrlHook.tsx";
import { isImageAttachment } from "../../attachments/FileFormatAndMimeUtilities.ts";
import { CoverImage } from "../../../shared/ui/common/CoverImage.tsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { AttachmentTypeIcon } from "../../attachments/AttachmentTypeIcon.tsx";
import type { Attachment } from "../../../shared/types";

/** The picture itself, or a file icon when it cannot be loaded. */
export function ImageFileThumbnail({
  attachment,
  iconClassName,
}: {
  attachment: Attachment;
  iconClassName: string | undefined;
}) {
  return (
    <AttachmentBlobUrlHook
      attachment={{
        type: isImageAttachment(attachment) ? "tm_image_file" : "tm_blob_file",
        metadata: {
          ...attachment.metadata,
          ...(attachment.localBlobID
            ? {
                localBlobID: attachment.localBlobID,
              }
            : {}),
        },
        ...(attachment.syncURL
          ? {
              sync: {
                url: attachment.syncURL,
                blobID: attachment.blobID,
              },
            }
          : {}),
      }}
      passErrorToChildren={true}
    >
      {({ blobURL, error }: { blobURL: string; error: boolean }) =>
        blobURL && !error ? (
          <CoverImage src={blobURL} alt={attachment.metadata?.name || ""} />
        ) : (
          <CenteredRow fullWidth fullHeight>
            <AttachmentTypeIcon attachment={attachment} className={iconClassName} />
          </CenteredRow>
        )
      }
    </AttachmentBlobUrlHook>
  );
}
