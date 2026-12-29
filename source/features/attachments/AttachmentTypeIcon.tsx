import { DocumentIcon } from "../../shared/icons/DocumentIcon.tsx";
import { ArchiveBoxIcon } from "../../shared/icons/ArchiveBoxIcon.tsx";
import { ImageIcon } from "../../shared/icons/ImageIcon.tsx";
import { CodeFileIcon } from "../../shared/icons/CodeFileIcon.tsx";
import { MicrophoneIcon } from "../../shared/icons/MicrophoneIcon.tsx";
import { TableIcon } from "../../shared/icons/TableIcon.tsx";
import { VideoCameraIcon } from "../../shared/icons/VideoCameraIcon.tsx";
import {
  FILE_FORMAT,
  isImageAttachment,
  classifyPreviewFormat,
  getFileTypeLabel,
} from "./FileFormatAndMimeUtilities.ts";
import type { Attachment } from "../../shared/types";

const ARCHIVE_TYPES = ["ZIP", "GZ", "TAR", "RAR", "7Z"];
const ICON_BY_FORMAT: Record<string, any> = {
  [FILE_FORMAT.VIDEO]: VideoCameraIcon,
  [FILE_FORMAT.AUDIO]: MicrophoneIcon,
  [FILE_FORMAT.SPREADSHEET]: TableIcon,
  [FILE_FORMAT.CODE]: CodeFileIcon,
  [FILE_FORMAT.HTML]: CodeFileIcon,
};

function getAttachmentTypeIcon(attachment: Attachment) {
  if (isImageAttachment(attachment)) return ImageIcon;
  const option = ICON_BY_FORMAT[classifyPreviewFormat(attachment)];
  return (
    option || (ARCHIVE_TYPES.includes(getFileTypeLabel(attachment)) ? ArchiveBoxIcon : DocumentIcon)
  );
}

export function AttachmentTypeIcon({
  attachment,
  className,
}: {
  attachment: Attachment | undefined;
  className: string | undefined;
}) {
  const Icon = getAttachmentTypeIcon(attachment!);
  return <Icon className={className} />;
}
