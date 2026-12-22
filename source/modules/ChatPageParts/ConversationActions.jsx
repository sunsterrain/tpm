import * as React from "react";
import {
  useKeyboardShortcuts4,
  useShortcutRenderer,
  compactMessageActions,
  messageActionLabels,
} from "../ChatPage.jsx";
import { trackVercelEvent } from "../Account.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import {
  keyboardShortcuts,
  isChatFeatureEnabled,
  joinClassNames,
} from "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import { useKeyboardShortcut } from "./useKeyboardShortcut.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
export function createConversationActions() {
  return React.memo(function ({
    messages,
    onRegenerate,
    onNewChatRequested,
    appendReplyAndSubmit,
  }) {
    let [keyboardShortcuts4] = useKeyboardShortcuts4(keyboardShortcuts),
      { i18n } = useLingui(),
      { chatFeatures } = useChatRuntimeContext().serverHostConfig,
      { renderShortcut } = useShortcutRenderer(),
      options = {
        ...keyboardShortcuts,
        ...keyboardShortcuts4,
      },
      options2 = {
        "new-chat": "newChat",
        regenerate: "regenerate",
      };
    useKeyboardShortcut(
      `mod+alt+${options.newChat}`,
      (event) => {
        event.preventDefault();
        callback("new-chat");
      },
      {
        enabled: !!options.newChat,
        enableOnFormTags: true,
        preventDefault: true,
      },
    );
    useKeyboardShortcut(
      `mod+alt+${options.regenerate}`,
      () => {
        callback("regenerate");
      },
      {
        enabled: !!options.regenerate,
        enableOnFormTags: true,
        preventDefault: true,
      },
    );
    useKeyboardShortcut(
      `mod+alt+${options.search}`,
      () => {
        callback("prompts");
      },
      {
        enabled: !!options.search,
        enableOnFormTags: true,
        preventDefault: true,
      },
    );
    let content = messages[messages.length - 1]?.content,
      value = ((text) => {
        if (!text) return false;
        let value2 = /^((\d+\. )|([\*-] )).+/gm;
        return text.split("\n").filter((item) => value2.test(item)).length >= 3;
      })(
        Array.isArray(content)
          ? content.find((item) => item.type === "text")?.text
          : content,
      ),
      callback = (value2) =>
        value2 === "regenerate"
          ? (trackVercelEvent("action-buttons", {
              type: "regenerate",
            }),
            onRegenerate())
          : value2 === "new-chat"
            ? (trackVercelEvent("action-buttons", {
                type: "new-chat",
              }),
              onNewChatRequested())
            : value2 === "list-more" && value
              ? (trackVercelEvent("action-buttons", {
                  type: "list-more",
                }),
                appendReplyAndSubmit("List some more"))
              : undefined,
      sorted = compactMessageActions
        .filter(
          (compactMessageAction) =>
            !!isChatFeatureEnabled(
              `actionButtons.${compactMessageAction.id}`,
              chatFeatures,
            ) &&
            (compactMessageAction.id !== "list-more" || !!value),
        )
        .sort((left, right) =>
          left.id === "regenerate" ? 1 : right.id === "regenerate" ? -1 : 0,
        );
    return !isChatFeatureEnabled("actionButtons", chatFeatures) ||
      messages.length <= 1 ? null : (
      <Stack
        id="elements-in-action-buttons"
        textAlign="center"
        fullWidth
        layout="row"
        align="center"
        justify="end"
        gap="1"
      >
        {sorted.map((item) => (
          <Button
            aria-label={i18n._(messageActionLabels[item.label])}
            onClick={() => callback(item.id)}
            data-element-id={item.dataElementID || item.id}
            data-element-key={item.id}
            rounded="lg"
            weight="semibold"
            layout="inlineCenter"
            transition="all"
            scale="xs"
            wrap="nowrap"
            noShrink
            className={joinClassNames(
              "h-9 group",
              item.buttonStyle ||
                "dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 text-slate-900 dark:text-white",
            )}
            key={item.id}
          >
            <span
              data-tooltip-id="global"
              data-tooltip-content={
                i18n._(messageActionLabels[item.label]) +
                (options[options2[item.id]]
                  ? ` (${renderShortcut(options2[item.id])})`
                  : "")
              }
              className="w-9 aspect-square @[640px]/chat-composer:hidden flex items-center justify-center"
            >
              <item.icon className="w-[18px] h-[18px] transition-all" />
            </span>
            <span className="ps-2.5 pe-3.5 w-auto aspect-auto hidden @[640px]/chat-composer:flex items-center justify-center">
              <item.icon className="w-[18px] h-[18px] transition-all" />
              <Text
                inlineBlock
                antialiased
                className="ms-1.5"
                layout="center"
                scale="sm"
                weight="semibold"
                extraClassName="leading-5"
              >
                {i18n._(messageActionLabels[item.label])}
              </Text>
            </span>
          </Button>
        ))}
      </Stack>
    );
  });
}
