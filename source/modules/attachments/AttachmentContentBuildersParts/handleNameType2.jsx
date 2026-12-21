import "../AttachmentContentBuilders.jsx";
import { UuidUtilities_f2 } from "../../state/UuidUtilities.jsx";
export const handleNameType2 = ({
  id: t,
  name,
  type,
  size,
  base64,
  localBlobID,
  width,
  height,
  includeFullText
}) => ({
  id: t || UuidUtilities_f2(),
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
    height
  }
});
