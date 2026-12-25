import { v4 as uuidv4 } from "uuid";

export const buildImageAttachment = ({
  id,
  name,
  type,
  size,
  base64,
  localBlobID,
  width,
  height,
  includeFullText,
}) => ({
  id: id || uuidv4(),
  type: "tm_image_file",
  includeFullText,
  text: `[Image Attachment: ${name} (${type})]`,
  metadata: {
    name,
    type,
    size,
    localBlobID,
    base64,
    width,
    height,
  },
});
