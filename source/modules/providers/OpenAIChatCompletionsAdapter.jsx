import * as LodashPackage from "lodash";
const LodashImport = LodashPackage;
import { TextRangeExtractorSection1 as TextRangeExtractorSection1Import } from "../attachments/TextRangeExtractor.jsx";
import { ContextWindowTruncationApi as ContextWindowTruncationApiImport } from "../chat/ContextWindowTruncation.jsx";
import { Base64DataUrlParserApi as Base64DataUrlParserApiImport } from "../attachments/Base64DataUrlParser.jsx";
import { ContextWindowTruncationSection2 as ContextWindowTruncationSection2Import } from "../chat/ContextWindowTruncation.jsx";
import { ContextWindowTruncationSection1 as ContextWindowTruncationSection1Import } from "../chat/ContextWindowTruncation.jsx";
import { AttachmentPromptFormatterApi as AttachmentPromptFormatterApiImport } from "../attachments/AttachmentPromptFormatter.jsx";
import { FileFormatAndMimeUtilitiesApi as FileFormatAndMimeUtilitiesApiImport } from "../attachments/FileFormatAndMimeUtilities.jsx";
import { AttachmentTextExtractionApi as AttachmentTextExtractionApiImport } from "../attachments/AttachmentTextExtraction.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import { ApplicationConstantsApi as ApplicationConstantsApiImport } from "../state/ApplicationConstants.jsx";
import { PublicNetworkAddressValidationApi as PublicNetworkAddressValidationApiImport } from "../state/PublicNetworkAddressValidation.jsx";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "../attachments/AttachmentContentBuilders.jsx";
let OpenAIChatCompletionsAdapterSection3;
let OpenAIChatCompletionsAdapterSection2;
let OpenAIChatCompletionsAdapterSection1;
let OpenAIChatCompletionsAdapterApi;
var Lodash = LodashImport;
var TextRangeExtractorSection1 = TextRangeExtractorSection1Import;
var ContextWindowTruncationApi = ContextWindowTruncationApiImport;
var Base64DataUrlParserApi = Base64DataUrlParserApiImport;
var ContextWindowTruncationSection2 = ContextWindowTruncationSection2Import;
var ContextWindowTruncationSection1 = ContextWindowTruncationSection1Import;
var AttachmentPromptFormatterApi = AttachmentPromptFormatterApiImport;
var FileFormatAndMimeUtilitiesApi = FileFormatAndMimeUtilitiesApiImport;
let g = o => {
  if (!["tm_image_file", "image_url"].includes(o.type)) return null;
  let s = o.metadata || {},
    l = s.type?.split(";")[0].trim().toLowerCase(),
    u = o.image_url?.url || o.sync?.url || s.base64;
  return "image/gif" === l || "gif" === (0, FileFormatAndMimeUtilitiesApi.D)(s.name) || "string" == typeof u && (/^data:image\/gif[;,]/i.test(u) || /\.gif(?:[?#]|$)/i.test(u)) ? {
    type: "text",
    text: `${(0, AttachmentPromptFormatterApi.s)({
      ...o,
      metadata: {
        ...s,
        type: "image/gif"
      }
    })}
[GIF image content omitted because it may be animated. The original file remains available as an attachment.]`
  } : null;
};
OpenAIChatCompletionsAdapterSection3 = {
  f: g
};
var AttachmentTextExtractionApi = AttachmentTextExtractionApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let _ = {
  system: ["role", "content", "name"],
  user: ["role", "content", "name"],
  assistant: ["role", "content", "name", "refusal", "tool_calls", "function_call"],
  tool: ["role", "content", "tool_call_id"],
  function: ["role", "content", "name"]
};
let b = {
  system: ["text"],
  user: ["text", "image_url", "input_audio", "file"],
  assistant: ["text", "refusal"],
  tool: ["text"]
};
let w = {
  text: ["type", "text"],
  image_url: ["type", "image_url"],
  file: ["type", "file"],
  refusal: ["type", "refusal"]
};
import { handleMessagesCacheController } from "./OpenAIChatCompletionsAdapterParts/handleMessagesCacheController.jsx";
import { handleMessagesCacheController2 } from "./OpenAIChatCompletionsAdapterParts/handleMessagesCacheController2.jsx";
var UuidUtilitiesApi = UuidUtilitiesApiImport;
var ApplicationConstantsApi = ApplicationConstantsApiImport;
var PublicNetworkAddressValidationApi = PublicNetworkAddressValidationApiImport;
var AttachmentContentBuildersApi = AttachmentContentBuildersApiImport;
let I = (o = []) => o.map(o => "string" == typeof o ? o : o?.name ? o.name : null).filter(Boolean);
let C = (...o) => {
  let s = new Map();
  return o.flat().filter(o => "object" == typeof o && null !== o).forEach(o => {
    s.set(o.name, o);
  }), Array.from(s.values());
};
import { handleBodyModelParameters } from "./OpenAIChatCompletionsAdapterParts/handleBodyModelParameters.jsx";
OpenAIChatCompletionsAdapterSection2 = {
  c: handleBodyModelParameters,
  $: (o = {}, s) => {
    let l = {},
      u = I(s);
    return Object.keys(o).forEach(s => {
      u.includes(s) && (l[s] = o[s]);
    }), l;
  },
  f: function (o) {
    return o?.isEnforceDefaultModel && o?.isEnforceModelParameters ? o?.modelParameters : null;
  },
  m: I,
  W: C
};
let P = {
  "openai-response-api": {
    PROVIDER_WEB_SEARCH: [{
      type: "web_search"
    }],
    PROVIDER_CODE_EXECUTION: [{
      type: "code_interpreter",
      container: {
        type: "auto",
        memory_limit: "4g"
      }
    }]
  },
  claude: {
    PROVIDER_WEB_SEARCH: [{
      type: "web_search_20250305",
      name: "web_search",
      max_uses: 5
    }, {
      type: "web_fetch_20250910",
      name: "web_fetch",
      max_uses: 10,
      max_content_tokens: 1e4
    }],
    PROVIDER_CODE_EXECUTION: [{
      type: "code_execution_20250825",
      name: "code_execution"
    }]
  },
  gemini: {
    PROVIDER_WEB_SEARCH: [{
      google_search: {}
    }, {
      url_context: {}
    }],
    PROVIDER_CODE_EXECUTION: [{
      code_execution: {}
    }]
  }
};
let D = ({
  providerTools,
  providerToolDefinitions,
  apiType
}) => Array.isArray(providerTools) ? providerTools.flatMap(o => {
  let u = providerToolDefinitions?.find(s => s.name === o);
  return u?.definition ? u.definition : P[apiType]?.[o] || [];
}) : [];
OpenAIChatCompletionsAdapterSection1 = {
  v: D,
  J: o => !!P[o]
};
let O = "Something went wrong. This could be a temporary network connection issue. Please try again or contact support. Opening the console might help clarifying the issue.";
let R = [{
  name: "temperature",
  keyName: "temperature",
  type: "number"
}, {
  name: "presencePenalty",
  keyName: "presence_penalty",
  type: "number"
}, {
  name: "frequencyPenalty",
  keyName: "frequency_penalty",
  type: "number"
}, {
  name: "topP",
  keyName: "top_p",
  type: "number"
}, {
  name: "maxTokens",
  keyName: "max_completion_tokens",
  type: "number"
}, {
  name: "reasoningEffort",
  keyName: "reasoning_effort",
  type: "enum",
  options: ["low", "medium", "high"]
}];
function M(o) {
  let s;
  if (!o || !o.images || !o.images?.length) return o;
  let images = o.images,
    content = o.content;
  if ("string" == typeof content) {
    let o = content.trim();
    s = o ? [{
      type: "text",
      text: o
    }] : [];
  } else s = Array.isArray(content) ? [...content] : [];
  for (let o of images) if ("image_url" === o.type && o.image_url?.url) {
    let l = o.image_url.url,
      u = "image/png";
    if (l.startsWith("data:")) try {
      let {
        mimeType
      } = (0, Base64DataUrlParserApi.f)(l);
      u = mimeType;
    } catch (error) {}
    s.push({
      id: (0, UuidUtilitiesApi.f)(),
      type: "tm_image_file",
      metadata: {
        type: u,
        base64: l
      }
    });
  }
  return o.content = s, delete o.images, o;
}
function U(o) {
  let s = o?.message || "",
    l = o?.metadata?.provider_name,
    u = o?.metadata?.raw;
  if (!u) return s;
  let c = "string" == typeof u ? u : JSON.stringify(u),
    d = c.length > 1e3 ? c.slice(0, 1e3) + "…" : c,
    p = l ? `${l}: ${d}` : d;
  return s ? `${s} (${p})` : p;
}
import { requestOpenAICompletion } from "./OpenAIChatCompletionsAdapterParts/requestOpenAICompletion.jsx";
OpenAIChatCompletionsAdapterApi = {
  f: requestOpenAICompletion
};
export { OpenAIChatCompletionsAdapterApi, OpenAIChatCompletionsAdapterSection1, OpenAIChatCompletionsAdapterSection2, OpenAIChatCompletionsAdapterSection3 };
export { ChatUtilitiesApi, AttachmentTextExtractionApi, g, AttachmentPromptFormatterApi, ContextWindowTruncationSection1, C, ApplicationConstantsApi, ContextWindowTruncationApi, TextRangeExtractorSection1, _, b, w, D, R, PublicNetworkAddressValidationApi, U, O, ContextWindowTruncationSection2, M, UuidUtilitiesApi, AttachmentContentBuildersApi };
