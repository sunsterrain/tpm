import type { Chat, Agent } from "../../../shared/types";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { memo } from "react";
import { useShortcutRenderer } from "../useShortcutRenderer.ts";
import { messageActionLabels } from "./messageActionLabels.ts";
import { useKeyboardShortcuts } from "../../settings/appPreferences.ts";
import { messageActions } from "../chatActions.tsx";
import { trackVercelEvent } from "../../account/accountHelpers.ts";
import { useChatRuntimeContext } from "../ChatRuntimeContext.tsx";
import { keyboardShortcuts } from "../../settings/settingsDefaults.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { useLingui } from "@lingui/react";
import { useKeyboardShortcut } from "../useKeyboardShortcut.ts";
import { Button } from "../../../shared/ui/Button.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

function MessageActionsRow(props: ComponentProps<typeof Row>) {
  return <Row textAlign="center" fullWidth justify="end" gap="1" {...props} />;
}

function ItemDataElementIdItemIdButton(props: ButtonProps) {
  return (
    <Button
      rounded="lg"
      weight="semibold"
      layout="inlineCenter"
      transition="all"
      scale="xs"
      wrap="nowrap"
      noShrink
      group
      h="9"
      {...props}
    />
  );
}

function MessageActionIconSlot(props: TextProps) {
  return (
    <Text
      layout="row"
      w="9"
      justify="center"
      squareAspect
      className="@[640px]/chat-composer:hidden"
      {...props}
    />
  );
}

function MessageActionIcon(props: TextProps) {
  return (
    <Text
      hidden
      ps="2.5"
      w="auto"
      justify="center"
      alignItems="center"
      className="pe-3.5 aspect-auto @[640px]/chat-composer:flex"
      {...props}
    />
  );
}

function MessageActionLabel(props: TextProps) {
  return (
    <Text
      inlineBlock
      antialiased
      ms="1.5"
      layout="center"
      scale="sm"
      weight="semibold"
      extraClassName="leading-5"
      {...props}
    />
  );
}

const compactMessageActions = messageActions.filter((messageAction) =>
  ["regenerate", "new-chat", "list-more"].includes(messageAction.id),
);

function checkHasListItems(text: string) {
  if (!text) return false;
  const listItemPattern = /^((\d+\. )|([\*-] )).+/gm;
  return text.split("\n").filter((line) => listItemPattern.test(line)).length >= 3;
}

interface ConversationActionsProps {
  messages: any;
  onRegenerate: () => Promise<void>;
  onNewChatRequested: (
    value?:
      | {
          clonedChat?: Chat | undefined;
          defaultEditting?: boolean | undefined;
          character?: Agent | undefined;
        }
      | undefined,
  ) => void;
  appendReplyAndSubmit: (...args: any[]) => Promise<void>;
}

export const ConversationActions = memo(function ConversationActions({
  messages,
  onRegenerate,
  onNewChatRequested,
  appendReplyAndSubmit,
}: ConversationActionsProps) {
  const [savedShortcuts] = useKeyboardShortcuts(keyboardShortcuts);
  const { i18n } = useLingui();
  const { chatFeatures } = useChatRuntimeContext().serverHostConfig;
  const { renderShortcut } = useShortcutRenderer();
  const shortcuts: Record<string, string> = {
    ...keyboardShortcuts,
    ...savedShortcuts,
  };
  const shortcutNames: Record<string, any> = {
    "new-chat": "newChat",
    regenerate: "regenerate",
  };
  useKeyboardShortcut(
    `mod+alt+${shortcuts.newChat}`,
    (event) => {
      event.preventDefault();
      runAction("new-chat");
    },
    {
      enabled: !!shortcuts.newChat,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  useKeyboardShortcut(
    `mod+alt+${shortcuts.regenerate}`,
    () => {
      runAction("regenerate");
    },
    {
      enabled: !!shortcuts.regenerate,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  useKeyboardShortcut(
    `mod+alt+${shortcuts.search}`,
    () => {
      runAction("prompts");
    },
    {
      enabled: !!shortcuts.search,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  const content = messages[messages.length - 1]?.content;
  const hasListItems = checkHasListItems(
    Array.isArray(content) ? content.find((item) => item.type === "text")?.text : content,
  );
  const runAction = (id: string) => {
    if (id === "regenerate") {
      trackVercelEvent("action-buttons", {
        type: "regenerate",
      });
      return onRegenerate();
    }
    if (id === "new-chat") {
      trackVercelEvent("action-buttons", {
        type: "new-chat",
      });
      return onNewChatRequested();
    }
    if (id === "list-more" && hasListItems) {
      trackVercelEvent("action-buttons", {
        type: "list-more",
      });
      return appendReplyAndSubmit("List some more");
    }
    return undefined;
  };
  const visibleActions = compactMessageActions
    .filter(
      (compactMessageAction) =>
        !!isChatFeatureEnabled(`actionButtons.${compactMessageAction.id}`, chatFeatures) &&
        (compactMessageAction.id !== "list-more" || !!hasListItems),
    )
    .sort((left, right) => (left.id === "regenerate" ? 1 : right.id === "regenerate" ? -1 : 0));
  if (!isChatFeatureEnabled("actionButtons", chatFeatures) || messages.length <= 1) return null;
  return (
    <MessageActionsRow id="elements-in-action-buttons">
      {visibleActions.map((item) => (
        <ItemDataElementIdItemIdButton
          aria-label={i18n._(messageActionLabels[item.label])}
          onClick={() => runAction(item.id)}
          data-element-id={item.dataElementID || item.id}
          data-element-key={item.id}
          className={
            item.buttonStyle ||
            "dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 text-slate-900 dark:text-white"
          }
          key={item.id}
        >
          <MessageActionIconSlot
            {...tooltip(
              i18n._(messageActionLabels[item.label]) +
                (shortcuts[shortcutNames[item.id]]
                  ? ` (${renderShortcut(shortcutNames[item.id])})`
                  : ""),
            )}
          >
            <item.icon className="w-[18px] h-[18px] transition-all" />
          </MessageActionIconSlot>
          <MessageActionIcon>
            <item.icon className="w-[18px] h-[18px] transition-all" />
            <MessageActionLabel>{i18n._(messageActionLabels[item.label])}</MessageActionLabel>
          </MessageActionIcon>
        </ItemDataElementIdItemIdButton>
      ))}
    </MessageActionsRow>
  );
});
