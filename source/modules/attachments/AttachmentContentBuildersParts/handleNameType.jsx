import "../AttachmentContentBuilders.jsx";
import { v4 as uuidv4 } from "uuid";
const buildFileAttachment = ({
  id: id,
  name,
  type,
  size,
  base64,
  localBlobID,
  fileFormat,
  includeFullText,
  ...rest
}) => ({
  id: id || uuidv4(),
  type: "tm_blob_file",
  includeFullText,
  text: `[File Attachment: ${name} (${type || "Unknown Type"})]`,
  metadata: {
    name,
    type: type || "Unknown Type",
    size,
    localBlobID,
    base64,
    ...(fileFormat
      ? {
          fileFormat,
        }
      : {}),
    ...rest,
  },
});
export { buildFileAttachment };
