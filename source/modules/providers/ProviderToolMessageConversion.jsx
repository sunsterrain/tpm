import * as LodashPackage from "lodash";
const LodashImport = LodashPackage;
import { Base64DataUrlParserApi as Base64DataUrlParserApiImport } from "../attachments/Base64DataUrlParser.jsx";
import { ContextWindowTruncationSection1 as ContextWindowTruncationSection1Import } from "../chat/ContextWindowTruncation.jsx";
import { AttachmentPromptFormatterApi as AttachmentPromptFormatterApiImport } from "../attachments/AttachmentPromptFormatter.jsx";
import { AttachmentTextExtractionApi as AttachmentTextExtractionApiImport } from "../attachments/AttachmentTextExtraction.jsx";
import { PresignedResourceFetchApi as PresignedResourceFetchApiImport } from "../attachments/PresignedResourceFetch.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import { PublicNetworkAddressValidationApi as PublicNetworkAddressValidationApiImport } from "../state/PublicNetworkAddressValidation.jsx";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "../attachments/AttachmentContentBuilders.jsx";
import { ProviderToolConstantsApi as ProviderToolConstantsApiImport } from "./ProviderToolConstants.jsx";
import { PublicNetworkAddressValidationSection1 as PublicNetworkAddressValidationSection1Import } from "../state/PublicNetworkAddressValidation.jsx";
let ProviderToolMessageConversionSection2;
let ProviderToolMessageConversionApi;
let ProviderToolMessageConversionSection1;
var Lodash = LodashImport;
var Base64DataUrlParserApi = Base64DataUrlParserApiImport;
var ContextWindowTruncationSection1 = ContextWindowTruncationSection1Import;
var AttachmentPromptFormatterApi = AttachmentPromptFormatterApiImport;
var AttachmentTextExtractionApi = AttachmentTextExtractionApiImport;
var PresignedResourceFetchApi = PresignedResourceFetchApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
var PublicNetworkAddressValidationApi = PublicNetworkAddressValidationApiImport;
var AttachmentContentBuildersApi = AttachmentContentBuildersApiImport;
var ProviderToolConstantsApi = ProviderToolConstantsApiImport;
let _ = ["bash_code_execution", "text_editor_code_execution"];
let b = ["bash_code_execution_tool_result", "text_editor_code_execution_tool_result"];
let w = ({
  block
}) => block ? block.type === ProviderToolConstantsApi.m && block.name === ProviderToolConstantsApi.$.ANTHROPIC_CODE_EXECUTION ? block.originalCall : block.type === ProviderToolConstantsApi.e && block.name === ProviderToolConstantsApi.$.ANTHROPIC_CODE_EXECUTION ? block.originalResult : block : block;
let S = ({
  endpoint,
  fileID
}) => {
  let l = endpoint?.replace(/\/messages$/, "") || "https://api.anthropic.com/v1",
    u = `${l}/files/${fileID}/content`;
  return u.startsWith("https://api.anthropic.com/") ? (0, ChatUtilitiesApi.resolveApiOrigin)() + `/api/claude/v1/files/${fileID}/content` : u;
};
import { handleContentEndpoint } from "./ProviderToolMessageConversionParts/handleContentEndpoint.jsx";
ProviderToolMessageConversionSection2 = {
  I: handleContentEndpoint,
  Y: ({
    content
  }) => Array.isArray(content) ? content.map(o => {
    if (o?.type === "server_tool_use" && _.includes(o?.name)) return {
      type: ProviderToolConstantsApi.m,
      id: o.id,
      name: ProviderToolConstantsApi.$.ANTHROPIC_CODE_EXECUTION,
      input: {
        code: (o => {
          let s = o?.name,
            l = o?.input;
          if ("bash_code_execution" === s) return l?.command || "";
          if ("text_editor_code_execution" === s) {
            if (l?.file_text) return l.file_text;
            let o = l?.command || "",
              s = l?.path || "";
            return `${o} ${s}`.trim();
          }
          return "";
        })(o)
      },
      originalCall: o
    };
    if (b.includes(o?.type)) {
      let s = {
        stdout: o.content?.stdout || "",
        stderr: o.content?.stderr || ""
      };
      return {
        type: ProviderToolConstantsApi.e,
        callID: o.tool_use_id,
        name: ProviderToolConstantsApi.$.ANTHROPIC_CODE_EXECUTION,
        output: s,
        originalResult: o
      };
    }
    return o;
  }) : content,
  D: w
};
var PublicNetworkAddressValidationSection1 = PublicNetworkAddressValidationSection1Import;
let E = {
  user: ["role", "content"],
  assistant: ["role", "content"],
  system: ["role", "content"]
};
let A = {
  text: ["type", "text", "cache_control", "citations"],
  image: ["type", "source", "cache_control"],
  document: ["type", "source", "cache_control", "citations", "context", "title"],
  search_result: ["type", "content", "source", "title", "cache_control", "citations"],
  thinking: ["type", "thinking", "signature"],
  redacted_thinking: ["type", "data"],
  tool_use: ["type", "id", "name", "input", "cache_control", "caller"],
  tool_result: ["type", "tool_use_id", "content", "cache_control", "is_error"],
  server_tool_use: ["type", "id", "name", "input", "cache_control", "caller"],
  web_search_tool_result: ["type", "tool_use_id", "content", "cache_control", "caller"],
  web_fetch_tool_result: ["type", "tool_use_id", "content", "cache_control", "caller"],
  code_execution_tool_result: ["type", "tool_use_id", "content", "cache_control"],
  bash_code_execution_tool_result: ["type", "tool_use_id", "content", "cache_control"],
  text_editor_code_execution_tool_result: ["type", "tool_use_id", "content", "cache_control"],
  tool_search_tool_result: ["type", "tool_use_id", "content", "cache_control"],
  container_upload: ["type", "file_id", "cache_control"],
  mid_conv_system: ["type", "content", "cache_control"],
  tool_reference: ["type", "tool_name", "cache_control"]
};
let k = {
  base64: ["type", "media_type", "data"],
  url: ["type", "url"],
  text: ["type", "media_type", "data"],
  content: ["type", "content"]
};
let I = {
  direct: ["type"],
  code_execution_20250825: ["type", "tool_id"],
  code_execution_20260120: ["type", "tool_id"]
};
let C = (o = [], {
  role
} = {}) => o.map(o => (({
  block,
  role: l
}) => {
  var u, c;
  if ("assistant" === l && block?.type === "image" || block?.type === "text" && "string" == typeof block.text && !block.text.trim()) return null;
  let d = A[block?.type];
  if (!d) return null;
  let p = Lodash.default.pickBy(Lodash.default.pick(block, d), o => null != o);
  return p.cache_control && (p.cache_control = (u = p.cache_control) ? Lodash.default.pickBy(Lodash.default.pick(u, ["type", "ttl"]), o => null != o) : u), p.source && (p.source = (o => {
    if (!o || "object" != typeof o) return o;
    let l = Lodash.default.pickBy(Lodash.default.pick(o, k[o.type] || []), o => null != o);
    return Array.isArray(l.content) && (l.content = C(l.content)), l;
  })(p.source)), p.caller && (p.caller = (c = p.caller) && "object" == typeof c ? Lodash.default.pickBy(Lodash.default.pick(c, I[c.type] || []), o => null != o) : c), Array.isArray(p.content) && "web_search_tool_result" !== block.type && (p.content = C(p.content)), p;
})({
  block: o,
  role
})).filter(Boolean);
import { handleBlockCacheController } from "./ProviderToolMessageConversionParts/handleBlockCacheController.jsx";
import { handleMessagesCacheController } from "./ProviderToolMessageConversionParts/handleMessagesCacheController.jsx";
ProviderToolMessageConversionApi = {
  f: handleMessagesCacheController
};
let D = [": OPENROUTER PROCESSING"];
ProviderToolMessageConversionSection1 = {
  f: (o, s, l, u, c) => {
    let d;
    if (l.trim()) try {
      if (D.includes(l.trim())) return;
      if ((d = JSON.parse(l)).error) {
        let o = "";
        o = "server_error" === d.error.type ? "Claude is currently experiencing a server error. This could be a temporary issue caused by high demand. Please try again. Original error message: " + d.error.message : "Claude is currently experiencing a problem. This could be a temporary issue caused by high demand. Please try again. Original error message: " + d.error.message, c(Error(o));
        return;
      }
      if ("message_start" === o) {
        let message = d.message;
        for (let l in message) s[l] = message[l];
      } else if ("message_delta" === o) {
        let o = d?.delta;
        for (let l in o) s[l] = o[l];
        for (let o in d.usage) s.usage = s.usage || {}, s.usage[o] = d.usage[o];
      } else if ("content_block_delta" === o) {
        let o = d?.delta;
        if (o?.type === "text_delta") {
          if ("string" == typeof s.content) s.content += o.text;else {
            let l = s.content[s.content.length - 1];
            l.text += o.text;
          }
        } else if (o?.type === "citations_delta") {
          if ("string" == typeof s.content) ;else {
            let l = s.content[s.content.length - 1];
            Array.isArray(l.citations) || (l.citations = []), o.citation && l.citations.push(o.citation);
          }
        } else if (o?.type === "input_json_delta") {
          let l = s.content[s.content.length - 1];
          l.input_json_string = l.input_json_string || "", l.input_json_string += o.partial_json;
        } else if (o?.type === "thinking_delta") {
          let l = s.content[s.content.length - 1];
          l.thinking += o.thinking || "", l._reasoning_start || (l._reasoning_start = Date.now());
        } else if (o?.type === "signature_delta") {
          let l = s.content[s.content.length - 1];
          l.signature += o.signature || "";
        }
      } else if ("content_block_start" === o) {
        let content_block = d.content_block;
        s.content = s.content || [], content_block?.type === "thinking" && (content_block._reasoning_start = Date.now()), content_block && "text" === content_block.type && !Array.isArray(content_block.citations) && (content_block.citations = []), s.content.push(content_block);
      } else if ("content_block_stop" === o) {
        let o = s.content[s.content.length - 1];
        if ("string" == typeof o.input_json_string) try {
          o.input_json_string && (o.input = JSON.parse(o.input_json_string)), delete o.input_json_string;
        } catch (error) {
          console.error("error parsing input_json_string", error);
        }
        o._reasoning_start && !o._reasoning_finish && (o._reasoning_finish = Date.now());
      }
      return u(s), s?.stop_reason;
    } catch (error) {
      console.error("stream error", error);
    }
  }
};
export { ProviderToolMessageConversionSection1, ProviderToolMessageConversionApi, ProviderToolMessageConversionSection2 };
export { ProviderToolConstantsApi, S, PublicNetworkAddressValidationApi, AttachmentContentBuildersApi, UuidUtilitiesApi, PublicNetworkAddressValidationSection1, PresignedResourceFetchApi, Base64DataUrlParserApi, AttachmentTextExtractionApi, AttachmentPromptFormatterApi, w, ChatUtilitiesApi, E, C, ContextWindowTruncationSection1 };
