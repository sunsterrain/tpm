import "../AttachmentContentBuilders.jsx";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
export const handleNameType2 = ({
  id: t,
  name,
  type,
  size,
  base64,
  localBlobID,
  width,
  height,
  includeFullText,
}) => ({
  id: t || uuidv4(),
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
