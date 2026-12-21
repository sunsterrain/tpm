import { DocumentIcon } from "../icons/DocumentIcon.jsx";
import { ArchiveBoxIcon } from "../icons/ArchiveBoxIcon.jsx";
import { ImageIcon } from "../icons/ImageIcon.jsx";
import { CodeFileIcon } from "../icons/CodeFileIcon.jsx";
import { MicrophoneIcon } from "../icons/MicrophoneIcon.jsx";
import { VideoAndSpreadsheetIcons } from "../icons/VideoAndSpreadsheetIcons.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { DocumentIconApi as DocumentIconApiImport } from "../icons/DocumentIcon.jsx";
import { ImageIconApi as ImageIconApiImport } from "../icons/ImageIcon.jsx";
import { VideoAndSpreadsheetIconsApi as VideoAndSpreadsheetIconsApiImport } from "../icons/VideoAndSpreadsheetIcons.jsx";
import { MicrophoneIconApi as MicrophoneIconApiImport } from "../icons/MicrophoneIcon.jsx";
import { CodeFileIconApi as CodeFileIconApiImport } from "../icons/CodeFileIcon.jsx";
import { VideoAndSpreadsheetIconsSection1 as VideoAndSpreadsheetIconsSection1Import } from "../icons/VideoAndSpreadsheetIcons.jsx";
import { ArchiveBoxIconApi as ArchiveBoxIconApiImport } from "../icons/ArchiveBoxIcon.jsx";
import { FileFormatAndMimeUtilitiesApi as FileFormatAndMimeUtilitiesApiImport } from "./FileFormatAndMimeUtilities.jsx";
let AttachmentTypeIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  DocumentIconApi = DocumentIconApiImport,
  ImageIconApi = ImageIconApiImport,
  VideoAndSpreadsheetIconsApi = VideoAndSpreadsheetIconsApiImport,
  MicrophoneIconApi = MicrophoneIconApiImport,
  CodeFileIconApi = CodeFileIconApiImport,
  VideoAndSpreadsheetIconsSection1 = VideoAndSpreadsheetIconsSection1Import,
  ArchiveBoxIconApi = ArchiveBoxIconApiImport,
  FileFormatAndMimeUtilitiesApi = FileFormatAndMimeUtilitiesApiImport;
let d = ["ZIP", "GZ", "TAR", "RAR", "7Z"],
  u = {
    [FileFormatAndMimeUtilitiesApi.k.VIDEO]: VideoAndSpreadsheetIcons,
    [FileFormatAndMimeUtilitiesApi.k.AUDIO]: MicrophoneIcon,
    [FileFormatAndMimeUtilitiesApi.k.SPREADSHEET]: VideoAndSpreadsheetIconsSection1.f,
    [FileFormatAndMimeUtilitiesApi.k.CODE]: CodeFileIcon,
    [FileFormatAndMimeUtilitiesApi.k.HTML]: CodeFileIcon
  };
AttachmentTypeIconApi = {
  f: function ({
    attachment,
    className
  }) {
    let _Viewi = function (e) {
      if ((0, FileFormatAndMimeUtilitiesApi.E)(e)) return ImageIcon;
      let t = u[(0, FileFormatAndMimeUtilitiesApi.o)(e)];
      return t || (d.includes((0, FileFormatAndMimeUtilitiesApi.F)(e)) ? ArchiveBoxIcon : DocumentIcon);
    }(attachment);
    return <_Viewi className={className} />;
  }
};
export { AttachmentTypeIconApi };
