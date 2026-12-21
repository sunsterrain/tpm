import * as React from "react";
import * as Lodash from "lodash";
import { handleContentAttachments } from "../../chat/AttachmentReferenceResolver.jsx";
import ExampleChatData from "../../data/ExampleChatData.jsx";
import {
  isChatFeatureEnabled,
  getToolCallsFromMessage,
} from "../../ChatUtilities.jsx";
export function useChatComposerPart({
  attachmentRegistry,
  callback,
  callback17,
  ref2,
  ref6,
  setContent,
  setEdittingIndex,
  setState3,
}) {
  let value38 = React.useCallback(
    ({ message, threadIndex }) => {
      callback((items) => {
        let index = items.findIndex((item) => item.uuid === message.uuid),
          item2 = items[index];
        if (!item2?.threads?.length) return items;
        let value6 = item2.threads[threadIndex];
        if (!value6) return items;
        let sliced = items.slice(index + 1),
          sliced2 = items.slice(0, index),
          userMessageOutputSettings =
            "userMessageOutputSettings" in value6
              ? value6.userMessageOutputSettings
              : item2.outputSettings;
        return [
          ...sliced2,
          {
            ...Lodash.default.omit(item2, "outputSettings"),
            ...(userMessageOutputSettings
              ? {
                  outputSettings: userMessageOutputSettings,
                }
              : {}),
            updatedAt: new Date(),
            createdAt: value6.createdAt,
            content: value6.userMessageContent || item2.content,
            threads: [
              ...item2.threads.filter(
                (thread, index2) => index2 !== threadIndex,
              ),
              {
                messages: sliced,
                createdAt: item2.createdAt,
                userMessageContent: item2.content,
                userMessageOutputSettings: item2.outputSettings ?? null,
              },
            ].sort(
              (left, right) =>
                new Date(left.createdAt) - new Date(right.createdAt),
            ),
          },
          ...value6.messages,
        ];
      });
    },
    [callback],
  );
  let callback45 = React.useCallback(
    (edittingIndex2) => {
      ref2.current ||
        callback((value6) => {
          let value6Entry = value6[edittingIndex2];
          value6Entry &&
            setTimeout(() => {
              if (!ref2.current) {
                setEdittingIndex(edittingIndex2);
                setState3([]);
                if (
                  "system" === value6Entry.role &&
                  value6Entry.originalContent
                )
                  setContent(value6Entry.originalContent);
                else if ("string" == typeof value6Entry.content)
                  setContent(value6Entry.content);
                else {
                  setContent(
                    value6Entry.content?.find?.(
                      (value14) => "text" === value14.type,
                    )?.text || "",
                  );
                  "assistant" !== value6Entry.role &&
                    setState3(
                      handleContentAttachments({
                        content: value6Entry.content,
                        attachments: attachmentRegistry,
                      })?.filter?.((value14) => "text" !== value14.type) || [],
                    );
                }
                callback17(true);
                ref6.current?.setSelectionRange(
                  ref6.current?.value?.length || 0,
                  ref6.current?.value?.length || 0,
                );
              }
            }, 200);
          return value6;
        });
    },
    [attachmentRegistry, callback17, callback],
  );
  return {
    callback45,
    value38,
  };
}
