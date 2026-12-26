import { v4 as uuidv4 } from "uuid";

export const buildFileAttachment = ({
  id,
  name,
  type,
  size,
  base64,
  localBlobID,
  fileFormat,
  includeFullText,
  ...rest
}: {
  id?: string;
  name: any;
  type: any;
  size?: number;
  base64: any;
  localBlobID?: any;
  fileFormat: any;
  includeFullText?: any;
  [name: string]: any;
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
