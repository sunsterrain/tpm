import { DocumentIcon } from "../icons/DocumentIcon.jsx";
import { ArchiveBoxIcon } from "../icons/ArchiveBoxIcon.jsx";
import { ImageIcon } from "../icons/ImageIcon.jsx";
import { CodeFileIcon } from "../icons/CodeFileIcon.jsx";
import { MicrophoneIcon } from "../icons/MicrophoneIcon.jsx";
import { VideoCameraIcon } from "../icons/VideoAndSpreadsheetIcons.jsx";
import "react/jsx-runtime";
import { TableIcon } from "../icons/VideoAndSpreadsheetIcons.jsx";
import {
  FILE_FORMAT,
  isImageAttachment,
  classifyPreviewFormat,
  getFileTypeLabel,
} from "./FileFormatAndMimeUtilities.jsx";
let d = ["ZIP", "GZ", "TAR", "RAR", "7Z"],
  u = {
    [FILE_FORMAT.VIDEO]: VideoCameraIcon,
    [FILE_FORMAT.AUDIO]: MicrophoneIcon,
    [FILE_FORMAT.SPREADSHEET]: TableIcon,
    [FILE_FORMAT.CODE]: CodeFileIcon,
    [FILE_FORMAT.HTML]: CodeFileIcon,
  };
function AttachmentTypeIcon({ attachment, className }) {
  let _Viewi = (function (e) {
    if (isImageAttachment(e)) return ImageIcon;
    let t = u[classifyPreviewFormat(e)];
    return (
      t || (d.includes(getFileTypeLabel(e)) ? ArchiveBoxIcon : DocumentIcon)
    );
  })(attachment);
  return <_Viewi className={className} />;
}
export { AttachmentTypeIcon };
