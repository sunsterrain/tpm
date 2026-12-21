import { DocumentIcon } from "../icons/DocumentIcon.jsx";
import { ArchiveBoxIcon } from "../icons/ArchiveBoxIcon.jsx";
import { ImageIcon } from "../icons/ImageIcon.jsx";
import { CodeFileIcon } from "../icons/CodeFileIcon.jsx";
import { MicrophoneIcon } from "../icons/MicrophoneIcon.jsx";
import { VideoAndSpreadsheetIcons } from "../icons/VideoAndSpreadsheetIcons.jsx";
import "react/jsx-runtime";
import { VideoAndSpreadsheetIcons_f2 } from "../icons/VideoAndSpreadsheetIcons.jsx";
import { k as FileFormatAndMimeUtilities_k, FileFormatAndMimeUtilities_E, FileFormatAndMimeUtilities_o, FileFormatAndMimeUtilities_F } from "./FileFormatAndMimeUtilities.jsx";
let d = ["ZIP", "GZ", "TAR", "RAR", "7Z"],
  u = {
    [FileFormatAndMimeUtilities_k.VIDEO]: VideoAndSpreadsheetIcons,
    [FileFormatAndMimeUtilities_k.AUDIO]: MicrophoneIcon,
    [FileFormatAndMimeUtilities_k.SPREADSHEET]: VideoAndSpreadsheetIcons_f2,
    [FileFormatAndMimeUtilities_k.CODE]: CodeFileIcon,
    [FileFormatAndMimeUtilities_k.HTML]: CodeFileIcon
  };
function AttachmentTypeIcon_f({
  attachment,
  className
}) {
  let _Viewi = function (e) {
    if (FileFormatAndMimeUtilities_E(e)) return ImageIcon;
    let t = u[FileFormatAndMimeUtilities_o(e)];
    return t || (d.includes(FileFormatAndMimeUtilities_F(e)) ? ArchiveBoxIcon : DocumentIcon);
  }(attachment);
  return <_Viewi className={className} />;
}
export { AttachmentTypeIcon_f };
