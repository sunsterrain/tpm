import type { Agent, Attachment } from "../../../shared/types";
import { Base64DataUrlParser } from "../../attachments/Base64DataUrlParser.ts";
import { formatAttachmentDescription } from "../../attachments/AttachmentPromptFormatter.ts";
import { getFileExtension } from "../../attachments/FileFormatAndMimeUtilities.ts";
import { v4 as uuidv4 } from "uuid";

export const omitAnimatedGifImage = (attachment: any) => {
  if (!["tm_image_file", "image_url"].includes(attachment.type)) return null;
  const metadata = attachment.metadata || {};
  const lowerCased = metadata.type?.split(";")[0].trim().toLowerCase();
  const url = attachment.image_url?.url || attachment.sync?.url || metadata.base64;
  return lowerCased === "image/gif" ||
    getFileExtension(metadata.name!) === "gif" ||
    (typeof url == "string" && (/^data:image\/gif[;,]/i.test(url) || /\.gif(?:[?#]|$)/i.test(url)))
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

export const allowedMessageKeysByRole: Record<string, any> = {
  system: ["role", "content", "name"],
  user: ["role", "content", "name"],
  assistant: ["role", "content", "name", "refusal", "tool_calls", "function_call"],
  tool: ["role", "content", "tool_call_id"],
  function: ["role", "content", "name"],
};

export const chatContentTypesByRole: Record<string, any> = {
  system: ["text"],
  user: ["text", "image_url", "input_audio", "file"],
  assistant: ["text", "refusal"],
  tool: ["text"],
};

export const chatContentPartFields = {
  text: ["type", "text"],
  image_url: ["type", "image_url"],
  file: ["type", "file"],
  refusal: ["type", "refusal"],
};

export const getToolNames = (items: any[] = []) =>
  items
    .map((item) => (typeof item == "string" ? item : item?.name ? item.name : null))
    .filter(Boolean);

export const mergeByName = (...args: any[]) => {
  const map = new Map<any, any>();
  args
    .flat()
    .filter((item) => typeof item == "object" && item !== null)
    .forEach((item) => {
      map.set(item.name, item);
    });
  return Array.from(map.values());
};

export const pickAllowedParameters = (
  parameters: Record<string, any> = {},
  supportedParameters: any[] | undefined,
) => {
  const result: Record<string, any> = {};
  const toolNames = getToolNames(supportedParameters);
  Object.keys(parameters).forEach((item) => {
    if (toolNames.includes(item)) {
      result[item] = parameters[item];
    }
  });
  return result;
};

export function getEnforcedModelParameters(character: Agent | null | undefined) {
  return character?.isEnforceDefaultModel && character?.isEnforceModelParameters
    ? character?.modelParameters
    : null;
}

const ENDPOINT_TYPES: Record<string, any> = {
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
        max_content_tokens: 10_000,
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

export const resolveProviderTools = ({
  providerTools,
  providerToolDefinitions,
  apiType,
}: {
  providerTools: any[] | undefined;
  providerToolDefinitions: any[];
  apiType: string;
}) =>
  Array.isArray(providerTools)
    ? providerTools.flatMap((providerTool) => {
        const matchingProviderToolDefinition = providerToolDefinitions?.find(
          (providerToolDefinition) => providerToolDefinition.name === providerTool,
        );
        return matchingProviderToolDefinition?.definition
          ? matchingProviderToolDefinition.definition
          : ENDPOINT_TYPES[apiType]?.[providerTool] || [];
      })
    : [];

export const hasProviderTools = (apiType: string) => !!ENDPOINT_TYPES[apiType];
export const openAIChatNetworkErrorMessage =
  "Something went wrong. This could be a temporary network connection issue. Please try again or contact support. Opening the console might help clarifying the issue.";

export const openAIChatParameterDefinitions = [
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

export function mergeImagesIntoContent(imagesIntoContent: any) {
  let items;
  if (!imagesIntoContent || !imagesIntoContent.images || !imagesIntoContent.images?.length)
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
      let imageMimeType = "image/png";
      if (url.startsWith("data:")) {
        try {
          const { mimeType } = Base64DataUrlParser(url);
          imageMimeType = mimeType;
        } catch (error) {}
      }
      items.push({
        id: uuidv4(),
        type: "tm_image_file",
        metadata: {
          type: imageMimeType,
          base64: url,
        },
      });
    }
  }
  imagesIntoContent.content = items;
  delete imagesIntoContent.images;
  return imagesIntoContent;
}

export function formatProviderError(error: any) {
  const message = error?.message || "";
  const provider_name = error?.metadata?.provider_name;
  const raw = error?.metadata?.raw;
  if (!raw) return message;
  const rawText = typeof raw == "string" ? raw : JSON.stringify(raw);
  const shortenedText = rawText.length > 1000 ? rawText.slice(0, 1000) + "…" : rawText;
  const providerMessage = provider_name ? `${provider_name}: ${shortenedText}` : shortenedText;
  return message ? `${message} (${providerMessage})` : providerMessage;
}
