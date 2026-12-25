import { DocumentIcon } from "../../shared/icons/DocumentIcon.jsx";
import { ArchiveBoxIcon } from "../../shared/icons/ArchiveBoxIcon.jsx";
import { ImageIcon } from "../../shared/icons/ImageIcon.jsx";
import { CodeFileIcon } from "../../shared/icons/CodeFileIcon.jsx";
import { MicrophoneIcon } from "../../shared/icons/MicrophoneIcon.jsx";
import { TableIcon } from "../../shared/icons/TableIcon.jsx";
import { VideoCameraIcon } from "../../shared/icons/VideoCameraIcon.jsx";
import {
  FILE_FORMAT,
  isImageAttachment,
  classifyPreviewFormat,
  getFileTypeLabel,
} from "./FileFormatAndMimeUtilities.js";

const items = ["ZIP", "GZ", "TAR", "RAR", "7Z"];
const options = {
  [FILE_FORMAT.VIDEO]: VideoCameraIcon,
  [FILE_FORMAT.AUDIO]: MicrophoneIcon,
  [FILE_FORMAT.SPREADSHEET]: TableIcon,
  [FILE_FORMAT.CODE]: CodeFileIcon,
  [FILE_FORMAT.HTML]: CodeFileIcon,
};

function getAttachmentTypeIcon(attachment) {
  if (isImageAttachment(attachment)) return ImageIcon;
  const option = options[classifyPreviewFormat(attachment)];
  return option || (items.includes(getFileTypeLabel(attachment)) ? ArchiveBoxIcon : DocumentIcon);
}

export function AttachmentTypeIcon({ attachment, className }) {
  const Icon = getAttachmentTypeIcon(attachment);
  return <Icon className={className} />;
}
