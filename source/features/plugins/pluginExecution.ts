import type { Message, PluginFunction } from "../../shared/types";
import {
  SYNCABLE_BLOCK_TYPES,
  READ_KB_DOCUMENT_PLUGIN_ID,
} from "../../shared/constants/ApplicationConstants.ts";
import type { Plugin } from "../../shared/types";

export const extractPluginInput = (message: Message) => {
  let outputText = "";
  const attachments: any[] = [];
  if (message) {
    if (typeof message.content == "string") {
      outputText = message.content;
    } else if (Array.isArray(message.content)) {
      message.content.forEach((item) => {
        if (item.type === "text") {
          outputText += item.text + "\n";
        } else if (item.id && SYNCABLE_BLOCK_TYPES.includes(item.type)) {
          attachments.push({
            id: item.id || "",
            type: item.metadata?.type || "",
            url: item.sync?.url,
            name: item.metadata?.name || "Unknown",
            size: item.metadata?.size || 0,
            localBlobID: item.metadata?.localBlobID,
          });
        } else {
          console.warn("Unsupported content type for plugin:", item.type);
        }
      });
    }
  }
  return {
    text: outputText,
    attachments,
  };
};

export const getPluginResponseData = (message: Message) => {
  const pluginResponse = message?.pluginResponse;
  if (!(pluginResponse && pluginResponse.data === undefined)) {
    return pluginResponse?.data;
  }
  if (pluginResponse.type !== "respond_to_ai") {
    return;
  }
  if (Array.isArray(message.content)) {
    return {
      content: message.content,
    };
  }
  return message.content;
};

export const resolvePluginOutput = ({
  pluginFunction,
  pluginResponse,
}: {
  pluginFunction: PluginFunction;
  pluginResponse: any;
}) => {
  const returnsContentBlocks = pluginFunction.outputType === "content_blocks";
  if (pluginResponse?._TM_CUSTOM_OUTPUT && !returnsContentBlocks) {
    if (pluginResponse?.type === "markdown")
      return {
        outputType: "render_markdown",
        response: pluginResponse?.data,
      };
    if (pluginResponse?.type === "html")
      return {
        outputType: "render_html",
        response: pluginResponse.data?.source,
      };
  }
  return {
    outputType: pluginFunction.outputType || "respond_to_ai",
    response: pluginResponse,
  };
};

export const formatToolArguments = ({ args, toolInfo }: { args: string; toolInfo: Plugin }) => {
  let parsedArgs;
  if (!args) return "";
  try {
    parsedArgs = JSON.parse(args);
  } catch (error) {}
  if (!parsedArgs) {
    return `(${args.length}) ` + args;
  }
  if (toolInfo?.id === READ_KB_DOCUMENT_PLUGIN_ID) {
    return parsedArgs.documentName?.trim() || "";
  }
  return Object.keys(parsedArgs)
    .map((parsedArgsKey) => JSON.stringify(parsedArgs[parsedArgsKey]))
    .join(", ");
};
