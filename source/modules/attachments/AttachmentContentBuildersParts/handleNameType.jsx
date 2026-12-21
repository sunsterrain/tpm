import "../AttachmentContentBuilders.jsx";
import { UuidUtilities_f2 } from "../../state/UuidUtilities.jsx";
export const handleNameType = ({
  id: t,
  name,
  type,
  size,
  base64,
  localBlobID,
  fileFormat,
  includeFullText,
  ...l
}) => ({
  id: t || UuidUtilities_f2(),
  type: "tm_blob_file",
  includeFullText,
  text: `[File Attachment: ${name} (${type || "Unknown Type"})]`,
  metadata: {
    name,
    type: type || "Unknown Type",
    size,
    localBlobID,
    base64,
    ...(fileFormat ? {
      fileFormat
    } : {}),
    ...l
  }
});
