import type { Message, Plugin } from "../../../../shared/types";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
  hasProviderToolCalls,
} from "../../../providers/ProviderToolConstants.ts";
import { getMessageText } from "../messageText.ts";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  TM_PLUGIN_OUTPUT_TYPE,
} from "../../../../shared/constants/ApplicationConstants.ts";

/** Leaves out the parts of a message that this view does not show. */
export function selectVisibleContent(
  content: any,
  {
    rendersContent,
    rendersThinking,
    rendersProviderTools,
  }: { rendersContent: any; rendersThinking: any; rendersProviderTools: any },
) {
  if (!Array.isArray(content)) return content;
  return content.filter((item) =>
    item.type === "thinking"
      ? rendersThinking
      : item.type === PROVIDER_TOOL_CALL_TYPE
        ? rendersProviderTools
        : !(
            item.type === PROVIDER_TOOL_CALL_RESULT_TYPE ||
            !rendersContent ||
            [
              "server_tool_use",
              "web_search_tool_result",
              "web_fetch_tool_result",
              "text_editor_code_execution_tool_result",
              "bash_code_execution_tool_result",
              "redacted_thinking",
            ].includes(item.type)
          ),
  );
}

/** Returns a check that tells whether the use of a tool is shown to the user. */
export function createToolVisibilityCheck({
  lookupPluginByCallParam,
  showKnowledgeBaseResults,
}: {
  lookupPluginByCallParam: any;
  showKnowledgeBaseResults: (...args: any[]) => any;
}) {
  return (plugin: Plugin, { alwaysShowRichContent }: { alwaysShowRichContent?: any } = {}) => {
    if (!plugin) return false;
    const toolPlugin = plugin?.uuid ? plugin : lookupPluginByCallParam?.(plugin);
    return (
      ((toolPlugin?.id !== SEARCH_KB_PLUGIN.id && toolPlugin?.id !== READ_KB_DOCUMENT_PLUGIN.id) ||
        !!showKnowledgeBaseResults) &&
      ((!!alwaysShowRichContent && toolPlugin?.outputType !== "respond_to_ai") ||
        !toolPlugin?.hideUsageInUserConversation)
    );
  };
}

/** Tool messages that have nothing to show in the conversation. */
export function isMessageHidden({
  message,
  plugin,
  isToolVisible,
  isTruncated,
  rendersContent,
  rendersTools,
  rendersProviderTools,
}: {
  message: any;
  plugin: Plugin;
  isToolVisible: (...args: any[]) => any;
  isTruncated: boolean;
  rendersContent: any;
  rendersTools: any;
  rendersProviderTools: any;
}) {
  return (
    (message.role === "tool" &&
      (!message.content ||
        message.content.startsWith?.(`<${TM_PLUGIN_OUTPUT_TYPE}`) ||
        (plugin &&
          isToolVisible(plugin, {
            alwaysShowRichContent: true,
          }) === false) ||
        message?.pluginResponse?.type === "hidden")) ||
    (message.type === "tool-response" && message?.pluginResponse?.type === "respond_to_ai") ||
    (rendersTools &&
      !isTruncated &&
      !(rendersContent && getMessageText(message.content)) &&
      !(rendersProviderTools && hasProviderToolCalls(message)) &&
      message.tool_calls &&
      message.tool_calls.filter(Boolean).every((item: any) => isToolVisible(item) === false))
  );
}
