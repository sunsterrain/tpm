import { hiddenToolCallStates } from "./hiddenToolCallStates.js";
import { hasProviderToolCalls } from "../../providers/ProviderToolConstants.js";
import {
  hasVisibleContent,
  hasReasoningContent,
  isMessageIncomplete,
} from "../conversation/MessageContent.jsx";
import omit from "lodash/omit";

export const handleMessagesIsHiddenToolCall = ({
  messages,
  isHiddenToolCall,
}) => {
  if (!Array.isArray(messages)) return messages;
  const set = new Set();
  return messages.flatMap((message) => {
    if (!message) return [message];
    if (message.role === "tool") {
      return (message.tool_call_id
        ? set.has(message.tool_call_id)
        : isHiddenToolCall({
            pluginUUID: message.pluginUUID,
            function: {
              name: message.name,
            },
          })) &&
        (message.format === "error" ||
          !message.pluginResponse?.type ||
          hiddenToolCallStates.includes(message.pluginResponse.type))
        ? []
        : [message];
    }
    let message2 = message;
    if (Array.isArray(message.tool_calls)) {
      const filtered = message.tool_calls.filter((tool_call) => {
        if (!isHiddenToolCall(tool_call)) return true;
        if (tool_call?.id) {
          set.add(tool_call.id);
        }
        return false;
      });
      if (filtered.length !== message.tool_calls.length) {
        let message3;
        message2 = filtered.length
          ? {
              ...message,
              tool_calls: filtered,
            }
          : omit(message, "tool_calls");
        if (!filtered.length) {
          message3 = message2;
          if (
            !(
              hasVisibleContent(message3) ||
              hasReasoningContent(message3) ||
              hasProviderToolCalls(message3) ||
              isMessageIncomplete(message3)
            )
          )
            return [];
        }
      }
    }
    if (Array.isArray(message2.threads)) {
      message2 = {
        ...message2,
        threads: message2.threads.map((thread) =>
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
      };
    }
    if (Array.isArray(message2.responses)) {
      message2 = {
        ...message2,
        responses: message2.responses.map((response) =>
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
      };
    }
    return [message2];
  });
};
