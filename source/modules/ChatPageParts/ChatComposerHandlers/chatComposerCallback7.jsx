import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { pickOutputSettings } from "../../ChatUtilities.jsx";
export function chatComposerCallback7(
  { callback, callback31, callback32, loading, matches7, messages, value26 },
  { index, updatedContent },
) {
  if (loading)
    return void toast.error(
      CoreI18n._({
        id: "wNB7kz",
      }),
    );
  let sliced = messages.slice(0, index + 1),
    slicedEntry = sliced[index],
    isMissing4 = !!(
      slicedEntry.role === "tool" || slicedEntry.tool_calls?.length
    ),
    callback6 = (value6) =>
      !!(
        value6.type === "tm_multi_responses" &&
        value6.responses.some((response2) =>
          response2.messages.find((message) => message.role === "user"),
        )
      ) ||
      (isMissing4
        ? value6.role === "user" || value6.role === "tool"
        : value6.role === "user");
  for (; sliced.length > 0; ) {
    if (!callback6(sliced[sliced.length - 1])) {
      sliced.pop();
      continue;
    }
    break;
  }
  if (sliced.length === 0)
    return void toast.error(
      CoreI18n._({
        id: "b4ICwD",
      }),
    );
  let amount = sliced.length - 1,
    structuredCloneResult = structuredClone(sliced.pop());
  if (structuredCloneResult.type === "tm_multi_responses")
    for (let item of structuredCloneResult.responses)
      for (; item.messages.length > 0; ) {
        if (!callback6(item.messages[item.messages.length - 1])) {
          item.messages.pop();
          continue;
        }
        break;
      }
  if (
    structuredCloneResult.role !== "user" &&
    structuredCloneResult.role !== "tool" &&
    structuredCloneResult.type !== "tm_multi_responses"
  )
    return void toast.error(
      CoreI18n._({
        id: "pYWUg-",
      }),
    );
  let sliced2 = messages.slice(amount + 1),
    items = [
      ...sliced,
      {
        ...structuredCloneResult,
        updatedAt: new Date(),
        ...(updatedContent
          ? {
              content: updatedContent,
            }
          : {}),
        ...(updatedContent && structuredCloneResult.role === "user"
          ? {
              outputSettings: pickOutputSettings(value26) || {},
            }
          : {}),
        ...(sliced2.length
          ? {
              createdAt: new Date(),
              threads: [
                ...(structuredCloneResult.threads || []),
                {
                  messages: sliced2,
                  createdAt: structuredCloneResult.createdAt,
                  userMessageContent: structuredCloneResult.content,
                  userMessageOutputSettings:
                    structuredCloneResult.outputSettings ?? null,
                },
              ].sort(
                (left, right) =>
                  new Date(left.createdAt) - new Date(right.createdAt),
              ),
            }
          : {}),
      },
    ];
  callback(items);
  matches7 ? callback31(items) : callback32(items);
}
