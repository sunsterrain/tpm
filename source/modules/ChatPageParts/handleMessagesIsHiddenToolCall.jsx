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
  let s = new Set();
  return messages.flatMap((e) => {
    if (!e) return [e];
    if ("tool" === e.role) {
      let a;
      return (e.tool_call_id
        ? s.has(e.tool_call_id)
        : isHiddenToolCall({
            pluginUUID: e.pluginUUID,
            function: {
              name: e.name,
            },
          })) &&
        ((a = e.pluginResponse?.type),
        "error" === e.format || !a || hiddenToolCallStates.includes(a))
        ? []
        : [e];
    }
    let a = e;
    if (Array.isArray(e.tool_calls)) {
      let n = e.tool_calls.filter(
        (e) => !isHiddenToolCall(e) || (e?.id && s.add(e.id), false),
      );
      if (n.length !== e.tool_calls.length) {
        let t;
        a = n.length
          ? {
              ...e,
              tool_calls: n,
            }
          : (0, LodashOmit.default)(e, "tool_calls");
        if (
          !n.length &&
          ((t = a),
          !(
            hasVisibleContent(t) ||
            hasReasoningContent(t) ||
            hasProviderToolCalls(t) ||
            isMessageIncomplete(t)
          ))
        )
          return [];
      }
    }
    Array.isArray(a.threads) &&
      (a = {
        ...a,
        threads: a.threads.map((e) =>
          e
            ? {
                ...e,
                messages: handleMessagesIsHiddenToolCall({
                  messages: e.messages,
                  isHiddenToolCall,
                }),
              }
            : e,
        ),
      });
    Array.isArray(a.responses) &&
      (a = {
        ...a,
        responses: a.responses.map((e) =>
          e
            ? {
                ...e,
                messages: handleMessagesIsHiddenToolCall({
                  messages: e.messages,
                  isHiddenToolCall,
                }),
              }
            : e,
        ),
      });
    return [a];
  });
};
