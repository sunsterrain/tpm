import { hiddenToolCallStates } from "../ChatPage.jsx";
import { hasProviderToolCalls } from "../providers/ProviderToolConstants.jsx";
import {
  hasVisibleContent,
  hasReasoningContent,
  isMessageIncomplete,
} from "../MessageContent.jsx";
import * as LodashOmit from "lodash/omit";
export const handleMessagesIsHiddenToolCall = ({
  messages,
  isHiddenToolCall,
}) => {
  if (!Array.isArray(messages)) return messages;
  let set = new Set();
  return messages.flatMap((message) => {
    if (!message) return [message];
    if ("tool" === message.role) {
      let type;
      return (message.tool_call_id
        ? set.has(message.tool_call_id)
        : isHiddenToolCall({
            pluginUUID: message.pluginUUID,
            function: {
              name: message.name,
            },
          })) &&
        ((type = message.pluginResponse?.type),
        "error" === message.format ||
          !type ||
          hiddenToolCallStates.includes(type))
        ? []
        : [message];
    }
    let value = message;
    if (Array.isArray(message.tool_calls)) {
      let filtered = message.tool_calls.filter(
        (tool_call) =>
          !isHiddenToolCall(tool_call) ||
          (tool_call?.id && set.add(tool_call.id), false),
      );
      if (filtered.length !== message.tool_calls.length) {
        let value2;
        value = filtered.length
          ? {
              ...message,
              tool_calls: filtered,
            }
          : (0, LodashOmit.default)(message, "tool_calls");
        if (
          !filtered.length &&
          ((value2 = value),
          !(
            hasVisibleContent(value2) ||
            hasReasoningContent(value2) ||
            hasProviderToolCalls(value2) ||
            isMessageIncomplete(value2)
          ))
        )
          return [];
      }
    }
    Array.isArray(value.threads) &&
      (value = {
        ...value,
        threads: value.threads.map((thread) =>
          thread
            ? {
                ...thread,
                messages: handleMessagesIsHiddenToolCall({
                  messages: thread.messages,
                  isHiddenToolCall,
                }),
              }
            : thread,
        ),
      });
    Array.isArray(value.responses) &&
      (value = {
        ...value,
        responses: value.responses.map((response) =>
          response
            ? {
                ...response,
                messages: handleMessagesIsHiddenToolCall({
                  messages: response.messages,
                  isHiddenToolCall,
                }),
              }
            : response,
        ),
      });
    return [value];
  });
};
