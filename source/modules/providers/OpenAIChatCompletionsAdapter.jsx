import "lodash";
import "../attachments/TextRangeExtractor.jsx";
import { Base64DataUrlParser } from "../attachments/Base64DataUrlParser.jsx";
import "../chat/ContextWindowTruncation.jsx";
import { formatAttachmentDescription } from "../attachments/AttachmentPromptFormatter.jsx";
import { getFileExtension } from "../attachments/FileFormatAndMimeUtilities.jsx";
import "../attachments/AttachmentTextExtraction.jsx";
import "../ChatUtilities.jsx";
import { v4 as uuidv4 } from "uuid";
import "../state/ApplicationConstants.jsx";
import "../state/PublicNetworkAddressValidation.jsx";
import "../attachments/AttachmentContentBuilders.jsx";
const omitAnimatedGifImage = (attachment) => {
  if (!["tm_image_file", "image_url"].includes(attachment.type)) return null;
  const metadata = attachment.metadata || {};
  const lowerCased = metadata.type?.split(";")[0].trim().toLowerCase();
  const url =
    attachment.image_url?.url || attachment.sync?.url || metadata.base64;
  return lowerCased === "image/gif" ||
    getFileExtension(metadata.name) === "gif" ||
    (typeof url == "string" &&
      (/^data:image\/gif[;,]/i.test(url) || /\.gif(?:[?#]|$)/i.test(url)))
    ? {
        type: "text",
        text: `${formatAttachmentDescription({
          ...attachment,
          metadata: {
            ...metadata,
            type: "image/gif",
          },
        })}
[GIF image content omitted because it may be animated. The original file remains available as an attachment.]`,
      }
    : null;
};
const _ = {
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
const chatContentTypesByRole = {
  system: ["text"],
  user: ["text", "image_url", "input_audio", "file"],
  assistant: ["text", "refusal"],
  tool: ["text"],
};
const chatContentPartFields = {
  text: ["type", "text"],
  image_url: ["type", "image_url"],
  file: ["type", "file"],
  refusal: ["type", "refusal"],
};
import "./OpenAIChatCompletionsAdapterParts/handleMessagesCacheController.jsx";
import "./OpenAIChatCompletionsAdapterParts/restoreReasoningDetails.jsx";
const getToolNames = (items = []) =>
  items
    .map((item) =>
      typeof item == "string" ? item : item?.name ? item.name : null,
    )
    .filter(Boolean);
const mergeByName = (...args) => {
  const map = new Map();
  args
    .flat()
    .filter((item) => typeof item == "object" && item !== null)
    .forEach((item) => {
      map.set(item.name, item);
    });
  return Array.from(map.values());
};
import { handleBodyModelParameters } from "./OpenAIChatCompletionsAdapterParts/handleBodyModelParameters.jsx";
const pickAllowedParameters = (parameters = {}, supportedParameters) => {
  const result = {};
  const toolNames = getToolNames(supportedParameters);
  Object.keys(parameters).forEach((item) => {
    if (toolNames.includes(item)) {
      result[item] = parameters[item];
    }
  });
  return result;
};
function OpenAIChatCompletionsAdapter(character) {
  return character?.isEnforceDefaultModel && character?.isEnforceModelParameters
    ? character?.modelParameters
    : null;
}
const options = {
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
const resolveProviderTools = ({
  providerTools,
  providerToolDefinitions,
  apiType,
}) =>
  Array.isArray(providerTools)
    ? providerTools.flatMap((providerTool) => {
        const found = providerToolDefinitions?.find(
          (providerToolDefinition) =>
            providerToolDefinition.name === providerTool,
        );
        return found?.definition
          ? found.definition
          : options[apiType]?.[providerTool] || [];
      })
    : [];
const hasProviderTools = (apiType) => !!options[apiType];
const openAIChatNetworkErrorMessage =
  "Something went wrong. This could be a temporary network connection issue. Please try again or contact support. Opening the console might help clarifying the issue.";
const openAIChatParameterDefinitions = [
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
function mergeImagesIntoContent(imagesIntoContent) {
  let items;
  if (
    !imagesIntoContent ||
    !imagesIntoContent.images ||
    !imagesIntoContent.images?.length
  )
    return imagesIntoContent;
  const images = imagesIntoContent.images;
  const content = imagesIntoContent.content;
  if (typeof content == "string") {
    const trimmed = content.trim();
    items = trimmed
      ? [
          {
            type: "text",
            text: trimmed,
          },
        ]
      : [];
  } else items = Array.isArray(content) ? [...content] : [];
  for (const image of images) {
    if (image.type === "image_url" && image.image_url?.url) {
      const url = image.image_url.url;
      let text = "image/png";
      if (url.startsWith("data:")) {
        try {
          const { mimeType } = Base64DataUrlParser(url);
          text = mimeType;
        } catch (error) {}
      }
      items.push({
        id: uuidv4(),
        type: "tm_image_file",
        metadata: {
          type: text,
          base64: url,
        },
      });
    }
  }
  imagesIntoContent.content = items;
  delete imagesIntoContent.images;
  return imagesIntoContent;
}
function formatProviderError(error) {
  const message = error?.message || "";
  const provider_name = error?.metadata?.provider_name;
  const raw = error?.metadata?.raw;
  if (!raw) return message;
  const raw2 = typeof raw == "string" ? raw : JSON.stringify(raw);
  const text = raw2.length > 1e3 ? raw2.slice(0, 1e3) + "…" : raw2;
  const providerMessage = provider_name ? `${provider_name}: ${text}` : text;
  return message ? `${message} (${providerMessage})` : providerMessage;
}
import { requestOpenAICompletion } from "./OpenAIChatCompletionsAdapterParts/requestOpenAICompletion.jsx";
export {
  omitAnimatedGifImage as g,
  mergeByName as C,
  _,
  chatContentTypesByRole,
  chatContentPartFields,
  resolveProviderTools as D,
  openAIChatParameterDefinitions,
  formatProviderError,
  openAIChatNetworkErrorMessage,
  mergeImagesIntoContent,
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
