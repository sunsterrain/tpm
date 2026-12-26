import type { ModelBranch } from "../../../shared/types";
import type { Message, MessageThread, ToolCall } from "../../../shared/types";
import { hiddenToolCallStates } from "./hiddenToolCallStates.ts";
import { hasProviderToolCalls } from "../../providers/ProviderToolConstants.ts";
import {
  hasVisibleContent,
  hasReasoningContent,
  isMessageIncomplete,
} from "../conversation/MessageContent.jsx";
import omit from "lodash/omit";

export const removeHiddenToolCalls = ({
  messages,
  isHiddenToolCall,
}: {
  messages: Message[];
  isHiddenToolCall: (...args: any[]) => any;
}) => {
  if (!Array.isArray(messages)) return messages;
  const hiddenCallIDs = new Set<any>();
  return messages.flatMap((message) => {
    if (!message) return [message];
    if (message.role === "tool") {
      return (message.tool_call_id
        ? hiddenCallIDs.has(message.tool_call_id)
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
    let visibleMessage = message;
    if (Array.isArray(message.tool_calls)) {
      const visibleToolCalls = message.tool_calls.filter((tool_call: ToolCall) => {
        if (!isHiddenToolCall(tool_call)) return true;
        if (tool_call?.id) {
          hiddenCallIDs.add(tool_call.id);
        }
        return false;
      });
      if (visibleToolCalls.length !== message.tool_calls.length) {
        let strippedMessage;
        visibleMessage = visibleToolCalls.length
          ? {
              ...message,
              tool_calls: visibleToolCalls,
            }
          : omit(message, "tool_calls");
        if (!visibleToolCalls.length) {
          strippedMessage = visibleMessage;
          if (
            !(
              hasVisibleContent(strippedMessage) ||
              hasReasoningContent(strippedMessage) ||
              hasProviderToolCalls(strippedMessage) ||
              isMessageIncomplete(strippedMessage)
            )
          )
            return [];
        }
      }
    }
    if (Array.isArray(visibleMessage.threads)) {
      visibleMessage = {
        ...visibleMessage,
        threads: visibleMessage.threads.map((thread: MessageThread) =>
          thread
            ? {
                ...thread,
                messages: removeHiddenToolCalls({
                  messages: thread.messages,
                  isHiddenToolCall,
                }),
              }
            : thread,
        ),
      };
    }
    if (Array.isArray(visibleMessage.responses)) {
      visibleMessage = {
        ...visibleMessage,
        responses: visibleMessage.responses.map((response: ModelBranch) =>
          response
            ? {
                ...response,
                messages: removeHiddenToolCalls({
                  messages: response.messages,
                  isHiddenToolCall,
                }),
              }
            : response,
        ),
      };
    }
    return [visibleMessage];
  });
};
