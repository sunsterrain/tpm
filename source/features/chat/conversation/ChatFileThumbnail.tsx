import { DatabaseIcon } from "../../../shared/icons/DatabaseIcon.tsx";
import { AttachmentTypeIcon } from "../../attachments/AttachmentTypeIcon.tsx";
import { isImageAttachment } from "../../attachments/FileFormatAndMimeUtilities.ts";
import { ImageFileThumbnail } from "./ImageFileThumbnail.tsx";
import type { Attachment } from "../../../shared/types";

interface ChatFileThumbnailProps {
  attachment: Attachment;
  iconClassName: string;
}

/** The picture of an image file, or an icon for any other file. */
export function ChatFileThumbnail({ attachment, iconClassName }: ChatFileThumbnailProps) {
  if (!attachment.internal && isImageAttachment(attachment)) {
    return <ImageFileThumbnail attachment={attachment} iconClassName={iconClassName} />;
  }
  return (
    <div className="flex items-center justify-center w-full h-full">
      {attachment.internal ? (
        <DatabaseIcon className={iconClassName} />
      ) : (
        <AttachmentTypeIcon attachment={attachment} className={iconClassName} />
      )}
    </div>
  );
}
