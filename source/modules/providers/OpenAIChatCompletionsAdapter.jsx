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
let omitAnimatedGifImage = (value) => {
  if (!["tm_image_file", "image_url"].includes(value.type)) return null;
  let metadata = value.metadata || {},
    lowerCased = metadata.type?.split(";")[0].trim().toLowerCase(),
    url = value.image_url?.url || value.sync?.url || metadata.base64;
  return "image/gif" === lowerCased ||
    "gif" === getFileExtension(metadata.name) ||
    ("string" == typeof url &&
      (/^data:image\/gif[;,]/i.test(url) || /\.gif(?:[?#]|$)/i.test(url)))
    ? {
        type: "text",
        text: `${formatAttachmentDescription({
          ...value,
          metadata: {
            ...metadata,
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
let getToolNames = (items = []) =>
  items
    .map((item) =>
      "string" == typeof item ? item : item?.name ? item.name : null,
    )
    .filter(Boolean);
let mergeByName = (...args) => {
  let map = new Map();
  args
    .flat()
    .filter((item) => "object" == typeof item && null !== item)
    .forEach((item) => {
      map.set(item.name, item);
    });
  return Array.from(map.values());
};
import { handleBodyModelParameters } from "./OpenAIChatCompletionsAdapterParts/handleBodyModelParameters.jsx";
const pickAllowedParameters = (record = {}, value) => {
  let result = {},
    toolNames = getToolNames(value);
  Object.keys(record).forEach((item) => {
    toolNames.includes(item) && (result[item] = record[item]);
  });
  return result;
};
function OpenAIChatCompletionsAdapter(props) {
  return props?.isEnforceDefaultModel && props?.isEnforceModelParameters
    ? props?.modelParameters
    : null;
}
let options = {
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
    ? providerTools.flatMap((providerTool) => {
        let found = providerToolDefinitions?.find(
          (providerToolDefinition) =>
            providerToolDefinition.name === providerTool,
        );
        return found?.definition
          ? found.definition
          : options[apiType]?.[providerTool] || [];
      })
    : [];
const hasProviderTools = (value) => !!options[value];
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
function mergeImagesIntoContent(value) {
  let items;
  if (!value || !value.images || !value.images?.length) return value;
  let images = value.images,
    content = value.content;
  if ("string" == typeof content) {
    let trimmed = content.trim();
    items = trimmed
      ? [
          {
            type: "text",
            text: trimmed,
          },
        ]
      : [];
  } else items = Array.isArray(content) ? [...content] : [];
  for (let image of images)
    if ("image_url" === image.type && image.image_url?.url) {
      let url = image.image_url.url,
        text = "image/png";
      if (url.startsWith("data:"))
        try {
          let { mimeType } = Base64DataUrlParser(url);
          text = mimeType;
        } catch (error) {}
      items.push({
        id: uuidv4(),
        type: "tm_image_file",
        metadata: {
          type: text,
          base64: url,
        },
      });
    }
  value.content = items;
  delete value.images;
  return value;
}
function formatProviderError(value) {
  let message = value?.message || "",
    provider_name = value?.metadata?.provider_name,
    raw = value?.metadata?.raw;
  if (!raw) return message;
  let value2 = "string" == typeof raw ? raw : JSON.stringify(raw),
    text = value2.length > 1e3 ? value2.slice(0, 1e3) + "…" : value2,
    text2 = provider_name ? `${provider_name}: ${text}` : text;
  return message ? `${message} (${text2})` : text2;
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
