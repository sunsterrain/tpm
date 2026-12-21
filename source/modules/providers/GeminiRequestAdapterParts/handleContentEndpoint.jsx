import "../GeminiRequestAdapter.jsx";
import { UuidUtilities_f2 } from "../../state/UuidUtilities.jsx";
import { AttachmentContentBuilders_C, AttachmentContentBuilders_l } from "../../attachments/AttachmentContentBuilders.jsx";
import { PublicNetworkAddressValidation_C } from "../../state/PublicNetworkAddressValidation.jsx";
export const handleContentEndpoint = async ({
  content,
  endpoint,
  headers = {}
}) => {
  if (!Array.isArray(content)) return [];
  let u = endpoint?.replace(/\/responses$/, "") || "https://api.openai.com/v1",
    c = [],
    d = new Set();
  for (let s of content) for (let o of s?.textAnnotations || []) if (o?.type === "tm_file_attachment" && o?.originalAnnotation) {
    let {
      container_id,
      file_id,
      filename
    } = o.originalAnnotation;
    container_id && file_id && !d.has(file_id) && (d.add(file_id), c.push({
      container_id,
      file_id,
      filename: filename || o.fileName || "file"
    }));
  }
  if (0 === c.length) return [];
  let p = [];
  for (let o of c) try {
    let s = `${u}/containers/${o.container_id}/files/${o.file_id}/content`,
      c = await PublicNetworkAddressValidation_C(s, {
        method: "GET",
        headers
      });
    if (!c.ok) {
      console.error(`Failed to download file ${o.file_id}: ${c.status} ${c.statusText}`);
      continue;
    }
    let d = c.headers.get("Content-Type") || AttachmentContentBuilders_C(o.filename),
      m = await c.arrayBuffer(),
      g = AttachmentContentBuilders_l(m),
      f = d?.startsWith("image/") ? "tm_image_file" : "tm_blob_file",
      y = {
        id: UuidUtilities_f2(),
        type: f,
        text: `[File Attachment: ${o.filename} (${d})]`,
        metadata: {
          name: o.filename,
          size: m.byteLength,
          type: d,
          base64: `data:${d};base64,${g}`,
          source: "openai_code_execution",
          fileID: o.file_id,
          containerID: o.container_id
        }
      };
    p.push(y);
  } catch (error) {
    console.error(`Error downloading file ${o.file_id}:`, error);
  }
  return p;
};
