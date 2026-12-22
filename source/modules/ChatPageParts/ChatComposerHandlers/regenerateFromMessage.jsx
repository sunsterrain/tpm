import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { pickOutputSettings } from "../../ChatUtilities.jsx";
export function regenerateFromMessage(
  {
    persistMessages,
    partCallback: callback31,
    partCallback2: callback32,
    loading,
    isMultiModel: matches,
    messages,
    activeModelParameters,
  },
  { index, updatedContent },
) {
  if (loading) {
    toast.error(
      CoreI18n._({
        id: "wNB7kz" /* Please wait for the current message to finish. */,
      }),
    );
    return;
  }
  const sliced = messages.slice(0, index + 1);
  const slicedEntry = sliced[index];
  const isMissing = !!(
    slicedEntry.role === "tool" || slicedEntry.tool_calls?.length
  );
  const isUser = (message) =>
    !!(
      message.type === "tm_multi_responses" &&
      message.responses.some((response) =>
        response.messages.find((message) => message.role === "user"),
      )
    ) ||
    (isMissing
      ? message.role === "user" || message.role === "tool"
      : message.role === "user");
  for (; sliced.length > 0; ) {
    if (!isUser(sliced[sliced.length - 1])) {
      sliced.pop();
      continue;
    }
    break;
  }
  if (sliced.length === 0) {
    toast.error(
      CoreI18n._({
        id: "b4ICwD" /* Cannot regenerate because there's no previous user message. Please send a new message inst... */,
      }),
    );
    return;
  }
  const amount = sliced.length - 1;
  const structuredCloneResult = structuredClone(sliced.pop());
  if (structuredCloneResult.type === "tm_multi_responses") {
    for (const response of structuredCloneResult.responses) {
      for (; response.messages.length > 0; ) {
        if (!isUser(response.messages[response.messages.length - 1])) {
          response.messages.pop();
          continue;
        }
        break;
      }
    }
  }
  if (
    structuredCloneResult.role !== "user" &&
    structuredCloneResult.role !== "tool" &&
    structuredCloneResult.type !== "tm_multi_responses"
  ) {
    toast.error(
      CoreI18n._({
        id: "pYWUg-" /* Cannot regenerate this message. Please send a new message instead. */,
      }),
    );
    return;
  }
  const sliced2 = messages.slice(amount + 1);
  const items = [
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
            outputSettings: pickOutputSettings(activeModelParameters) || {},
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
  persistMessages(items);
  if (matches) {
    callback31(items);
  } else {
    callback32(items);
  }
}
