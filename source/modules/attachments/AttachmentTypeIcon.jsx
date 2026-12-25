import { DocumentIcon } from "../icons/DocumentIcon.jsx";
import { ArchiveBoxIcon } from "../icons/ArchiveBoxIcon.jsx";
import { ImageIcon } from "../icons/ImageIcon.jsx";
import { CodeFileIcon } from "../icons/CodeFileIcon.jsx";
import { MicrophoneIcon } from "../icons/MicrophoneIcon.jsx";
import { VideoCameraIcon } from "../icons/VideoAndSpreadsheetIcons.jsx";
import { TableIcon } from "../icons/VideoAndSpreadsheetIcons.jsx";
import {
  FILE_FORMAT,
  isImageAttachment,
  classifyPreviewFormat,
  getFileTypeLabel,
} from "./FileFormatAndMimeUtilities.jsx";
const items = ["ZIP", "GZ", "TAR", "RAR", "7Z"];
const options = {
  [FILE_FORMAT.VIDEO]: VideoCameraIcon,
  [FILE_FORMAT.AUDIO]: MicrophoneIcon,
  [FILE_FORMAT.SPREADSHEET]: TableIcon,
  [FILE_FORMAT.CODE]: CodeFileIcon,
  [FILE_FORMAT.HTML]: CodeFileIcon,
};
function get_Viewi(attachment) {
  if (isImageAttachment(attachment)) return ImageIcon;
  const option = options[classifyPreviewFormat(attachment)];
  return (
    option ||
    (items.includes(getFileTypeLabel(attachment))
      ? ArchiveBoxIcon
      : DocumentIcon)
  );
}

function AttachmentTypeIcon({ attachment, className }) {
  const _Viewi = get_Viewi(attachment);
  return <_Viewi className={className} />;
}
export { AttachmentTypeIcon };
