import { memo } from "react";
import {
  useKeyboardShortcuts4,
  useShortcutRenderer,
  compactMessageActions,
  messageActionLabels,
} from "../ChatPage.jsx";
import { trackVercelEvent } from "../Account.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { keyboardShortcuts, isChatFeatureEnabled } from "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import { useKeyboardShortcut } from "./useKeyboardShortcut.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
export function createConversationActions() {
  return memo(function ({
    messages,
    onRegenerate,
    onNewChatRequested,
    appendReplyAndSubmit,
  }) {
    const [keyboardShortcuts4] = useKeyboardShortcuts4(keyboardShortcuts);
    const { i18n } = useLingui();
    const { chatFeatures } = useChatRuntimeContext().serverHostConfig;
    const { renderShortcut } = useShortcutRenderer();
    const options = {
      ...keyboardShortcuts,
      ...keyboardShortcuts4,
    };
    const shortcutNames = {
      "new-chat": "newChat",
      regenerate: "regenerate",
    };
    useKeyboardShortcut(
      `mod+alt+${options.newChat}`,
      (event) => {
        event.preventDefault();
        runAction("new-chat");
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
        runAction("regenerate");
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
        runAction("prompts");
      },
      {
        enabled: !!options.search,
        enableOnFormTags: true,
        preventDefault: true,
      },
    );
    const content = messages[messages.length - 1]?.content;
    const hasListItems = ((text) => {
      if (!text) return false;
      const listItemPattern = /^((\d+\. )|([\*-] )).+/gm;
      return (
        text.split("\n").filter((line) => listItemPattern.test(line)).length >=
        3
      );
    })(
      Array.isArray(content)
        ? content.find((item) => item.type === "text")?.text
        : content,
    );
    const runAction = (id) =>
      id === "regenerate"
        ? (trackVercelEvent("action-buttons", {
            type: "regenerate",
          }),
          onRegenerate())
        : id === "new-chat"
          ? (trackVercelEvent("action-buttons", {
              type: "new-chat",
            }),
            onNewChatRequested())
          : id === "list-more" && hasListItems
            ? (trackVercelEvent("action-buttons", {
                type: "list-more",
              }),
              appendReplyAndSubmit("List some more"))
            : undefined;
    const sorted = compactMessageActions
      .filter(
        (compactMessageAction) =>
          !!isChatFeatureEnabled(
            `actionButtons.${compactMessageAction.id}`,
            chatFeatures,
          ) &&
          (compactMessageAction.id !== "list-more" || !!hasListItems),
      )
      .sort((left, right) =>
        left.id === "regenerate" ? 1 : right.id === "regenerate" ? -1 : 0,
      );
    if (
      !isChatFeatureEnabled("actionButtons", chatFeatures) ||
      messages.length <= 1
    )
      return null;
    return (
      <Row
        id="elements-in-action-buttons"
        textAlign="center"
        fullWidth
        justify="end"
        gap="1"
      >
        {sorted.map((item) => (
          <Button
            aria-label={i18n._(messageActionLabels[item.label])}
            onClick={() => runAction(item.id)}
            data-element-id={item.dataElementID || item.id}
            data-element-key={item.id}
            rounded="lg"
            weight="semibold"
            layout="inlineCenter"
            transition="all"
            scale="xs"
            wrap="nowrap"
            noShrink
            group
            h="9"
            className={joinClassNames(
              item.buttonStyle ||
                "dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 text-slate-900 dark:text-white",
            )}
            key={item.id}
          >
            <Text
              data-tooltip-id="global"
              data-tooltip-content={
                i18n._(messageActionLabels[item.label]) +
                (options[shortcutNames[item.id]]
                  ? ` (${renderShortcut(shortcutNames[item.id])})`
                  : "")
              }
              layout="row"
              w="9"
              justify="center"
              squareAspect
              className="@[640px]/chat-composer:hidden"
            >
              <item.icon className="w-[18px] h-[18px] transition-all" />
            </Text>
            <Text
              hidden
              ps="2.5"
              w="auto"
              justify="center"
              alignItems="center"
              className="pe-3.5 aspect-auto @[640px]/chat-composer:flex"
            >
              <item.icon className="w-[18px] h-[18px] transition-all" />
              <Text
                inlineBlock
                antialiased
                ms="1.5"
                layout="center"
                scale="sm"
                weight="semibold"
                extraClassName="leading-5"
              >
                {i18n._(messageActionLabels[item.label])}
              </Text>
            </Text>
          </Button>
        ))}
      </Row>
    );
  });
}
