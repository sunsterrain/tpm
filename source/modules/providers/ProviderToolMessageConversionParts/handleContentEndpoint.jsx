import { ProviderToolConstantsApi, S, PublicNetworkAddressValidationApi, AttachmentContentBuildersApi, UuidUtilitiesApi } from "../ProviderToolMessageConversion.jsx";
export const handleContentEndpoint = async ({
  content,
  endpoint,
  headers = {}
}) => {
  if (!Array.isArray(content)) return [];
  let u = [],
    c = new Set();
  for (let s of content.filter(o => o?.type === "bash_code_execution_tool_result" || o?.type === ProviderToolConstantsApi.e && o?.originalResult?.type === "bash_code_execution_tool_result")) for (let o of (s?.type === ProviderToolConstantsApi.e ? s.originalResult?.content?.content : s?.content?.content) || []) o?.type === "bash_code_execution_output" && o?.file_id && !c.has(o.file_id) && (c.add(o.file_id), u.push({
    file_id: o.file_id
  }));
  if (0 === u.length) return [];
  let d = [];
  for (let o of u) try {
    let u,
      c = S({
        endpoint,
        fileID: o.file_id
      });
    try {
      u = await (0, PublicNetworkAddressValidationApi.C)(c, {
        method: "GET",
        headers: {
          ...headers,
          "anthropic-beta": "files-api-2025-04-14"
        }
      });
    } catch (error) {
      if ("TypeError" === error.name) {
        console.error(`Network error while downloading file ${o.file_id}:`, error);
        continue;
      }
      throw error;
    }
    if (!u.ok) {
      console.error(`Failed to download file ${o.file_id}: ${u.status} ${u.statusText}`);
      continue;
    }
    let p = u.headers.get("Content-Disposition"),
      m = "file";
    if (p) {
      let o = p.match(/filename="?([^";\n]+)"?/);
      o && (m = o[1]);
    }
    let y = u.headers.get("Content-Type") || (0, AttachmentContentBuildersApi.C)(m),
      _ = await u.arrayBuffer(),
      b = (0, AttachmentContentBuildersApi.l)(_),
      w = y?.startsWith("image/") ? "tm_image_file" : "tm_blob_file",
      x = {
        id: (0, UuidUtilitiesApi.f)(),
        type: w,
        text: `[File Attachment: ${m} (${y})]`,
        metadata: {
          name: m,
          size: _.byteLength,
          type: y,
          base64: `data:${y};base64,${b}`,
          source: "anthropic_code_execution",
          fileID: o.file_id
        }
      };
    d.push(x);
  } catch (error) {
    console.error(`Error downloading file ${o.file_id}:`, error);
  }
  return d;
};
