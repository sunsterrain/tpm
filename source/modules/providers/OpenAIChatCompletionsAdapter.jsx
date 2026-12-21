import "lodash";
import "../attachments/TextRangeExtractor.jsx";
import { Base64DataUrlParser } from "../attachments/Base64DataUrlParser.jsx";
import "../chat/ContextWindowTruncation.jsx";
import { formatAttachmentDescription } from "../attachments/AttachmentPromptFormatter.jsx";
import { getFileExtension } from "../attachments/FileFormatAndMimeUtilities.jsx";
import { AttachmentTextExtractionApi as AttachmentTextExtractionApiImport } from "../attachments/AttachmentTextExtraction.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import "../state/ApplicationConstants.jsx";
import { PublicNetworkAddressValidationApi as PublicNetworkAddressValidationApiImport } from "../state/PublicNetworkAddressValidation.jsx";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "../attachments/AttachmentContentBuilders.jsx";
let omitAnimatedGifImage = (o) => {
  if (!["tm_image_file", "image_url"].includes(o.type)) return null;
  let s = o.metadata || {},
    l = s.type?.split(";")[0].trim().toLowerCase(),
    u = o.image_url?.url || o.sync?.url || s.base64;
  return "image/gif" === l ||
    "gif" === getFileExtension(s.name) ||
    ("string" == typeof u &&
      (/^data:image\/gif[;,]/i.test(u) || /\.gif(?:[?#]|$)/i.test(u)))
    ? {
        type: "text",
        text: `${formatAttachmentDescription({
          ...o,
          metadata: {
            ...s,
            type: "image/gif",
          },
        })}
[GIF image content omitted because it may be animated. The original file remains available as an attachment.]`,
      }
    : null;
};
var AttachmentTextExtractionApi = AttachmentTextExtractionApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let _ = {
  system: ["role", "content", "name"],
  user: ["role", "content", "name"],
  assistant: [
    "role",
    "content",
    "name",
    "refusal",
    "tool_calls",
    "function_call",
  ],
  tool: ["role", "content", "tool_call_id"],
  function: ["role", "content", "name"],
};
let chatContentTypesByRole = {
  system: ["text"],
  user: ["text", "image_url", "input_audio", "file"],
  assistant: ["text", "refusal"],
  tool: ["text"],
};
let chatContentPartFields = {
  text: ["type", "text"],
  image_url: ["type", "image_url"],
  file: ["type", "file"],
  refusal: ["type", "refusal"],
};
import "./OpenAIChatCompletionsAdapterParts/handleMessagesCacheController.jsx";
import "./OpenAIChatCompletionsAdapterParts/handleMessagesCacheController2.jsx";
var UuidUtilitiesApi = UuidUtilitiesApiImport;
var PublicNetworkAddressValidationApi = PublicNetworkAddressValidationApiImport;
var AttachmentContentBuildersApi = AttachmentContentBuildersApiImport;
let getToolNames = (o = []) =>
  o
    .map((o) => ("string" == typeof o ? o : o?.name ? o.name : null))
    .filter(Boolean);
let mergeByName = (...o) => {
  let s = new Map();
  o.flat()
    .filter((o) => "object" == typeof o && null !== o)
    .forEach((o) => {
      s.set(o.name, o);
    });
  return Array.from(s.values());
};
import { handleBodyModelParameters } from "./OpenAIChatCompletionsAdapterParts/handleBodyModelParameters.jsx";
const pickAllowedParameters = (o = {}, s) => {
  let l = {},
    u = getToolNames(s);
  Object.keys(o).forEach((s) => {
    u.includes(s) && (l[s] = o[s]);
  });
  return l;
};
function OpenAIChatCompletionsAdapter(o) {
  return o?.isEnforceDefaultModel && o?.isEnforceModelParameters
    ? o?.modelParameters
    : null;
}
let P = {
  "openai-response-api": {
    PROVIDER_WEB_SEARCH: [
      {
        type: "web_search",
      },
    ],
    PROVIDER_CODE_EXECUTION: [
      {
        type: "code_interpreter",
        container: {
          type: "auto",
          memory_limit: "4g",
        },
      },
    ],
  },
  claude: {
    PROVIDER_WEB_SEARCH: [
      {
        type: "web_search_20250305",
        name: "web_search",
        max_uses: 5,
      },
      {
        type: "web_fetch_20250910",
        name: "web_fetch",
        max_uses: 10,
        max_content_tokens: 1e4,
      },
    ],
    PROVIDER_CODE_EXECUTION: [
      {
        type: "code_execution_20250825",
        name: "code_execution",
      },
    ],
  },
  gemini: {
    PROVIDER_WEB_SEARCH: [
      {
        google_search: {},
      },
      {
        url_context: {},
      },
    ],
    PROVIDER_CODE_EXECUTION: [
      {
        code_execution: {},
      },
    ],
  },
};
let resolveProviderTools = ({
  providerTools,
  providerToolDefinitions,
  apiType,
}) =>
  Array.isArray(providerTools)
    ? providerTools.flatMap((o) => {
        let u = providerToolDefinitions?.find((s) => s.name === o);
        return u?.definition ? u.definition : P[apiType]?.[o] || [];
      })
    : [];
const hasProviderTools = (o) => !!P[o];
let openAIChatNetworkErrorMessage =
  "Something went wrong. This could be a temporary network connection issue. Please try again or contact support. Opening the console might help clarifying the issue.";
let openAIChatParameterDefinitions = [
  {
    name: "temperature",
    keyName: "temperature",
    type: "number",
  },
  {
    name: "presencePenalty",
    keyName: "presence_penalty",
    type: "number",
  },
  {
    name: "frequencyPenalty",
    keyName: "frequency_penalty",
    type: "number",
  },
  {
    name: "topP",
    keyName: "top_p",
    type: "number",
  },
  {
    name: "maxTokens",
    keyName: "max_completion_tokens",
    type: "number",
  },
  {
    name: "reasoningEffort",
    keyName: "reasoning_effort",
    type: "enum",
    options: ["low", "medium", "high"],
  },
];
function mergeImagesIntoContent(o) {
  let s;
  if (!o || !o.images || !o.images?.length) return o;
  let images = o.images,
    content = o.content;
  if ("string" == typeof content) {
    let o = content.trim();
    s = o
      ? [
          {
            type: "text",
            text: o,
          },
        ]
      : [];
  } else s = Array.isArray(content) ? [...content] : [];
  for (let o of images)
    if ("image_url" === o.type && o.image_url?.url) {
      let l = o.image_url.url,
        u = "image/png";
      if (l.startsWith("data:"))
        try {
          let { mimeType } = Base64DataUrlParser(l);
          u = mimeType;
        } catch (error) {}
      s.push({
        id: uuidv4(),
        type: "tm_image_file",
        metadata: {
          type: u,
          base64: l,
        },
      });
    }
  o.content = s;
  delete o.images;
  return o;
}
function formatProviderError(o) {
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
export {
  ChatUtilitiesApi,
  AttachmentTextExtractionApi,
  omitAnimatedGifImage as g,
  mergeByName as C,
  _,
  chatContentTypesByRole,
  chatContentPartFields,
  resolveProviderTools as D,
  openAIChatParameterDefinitions,
  PublicNetworkAddressValidationApi,
  formatProviderError,
  openAIChatNetworkErrorMessage,
  mergeImagesIntoContent,
  UuidUtilitiesApi,
  AttachmentContentBuildersApi,
};
export { omitAnimatedGifImage };
export {
  OpenAIChatCompletionsAdapter,
  mergeByName,
  handleBodyModelParameters,
  getToolNames,
  pickAllowedParameters,
};
export { hasProviderTools, resolveProviderTools };
export { requestOpenAICompletion };
