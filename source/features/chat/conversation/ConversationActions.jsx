import { tooltip } from "../../../shared/ui/tooltip.js";
import { memo } from "react";
import { useShortcutRenderer } from "../useShortcutRenderer.js";
import { messageActionLabels } from "./messageActionLabels.js";
import { useKeyboardShortcuts } from "../../settings/appPreferences.js";
import { messageActions } from "../chatActions.jsx";
import { trackVercelEvent } from "../../account/accountHelpers.js";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { keyboardShortcuts } from "../../settings/settingsDefaults.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { useLingui } from "@lingui/react";
import { useKeyboardShortcut } from "../useKeyboardShortcut.js";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import {
  ItemDataElementIdItemIdButton,
  MessageActionIcon,
  MessageActionIconSlot,
  MessageActionLabel,
  MessageActionsRow,
} from "./ConversationActionsElements.jsx";

const compactMessageActions = messageActions.filter((messageAction) =>
  ["regenerate", "new-chat", "list-more"].includes(messageAction.id),
);

function checkHasListItems(text) {
  if (!text) return false;
  const listItemPattern = /^((\d+\. )|([\*-] )).+/gm;
  return (
    text.split("\n").filter((line) => listItemPattern.test(line)).length >= 3
  );
}

export const ConversationActions = memo(function ConversationActions({
  messages,
  onRegenerate,
  onNewChatRequested,
  appendReplyAndSubmit,
}) {
  const [savedShortcuts] = useKeyboardShortcuts(keyboardShortcuts);
  const { i18n } = useLingui();
  const { chatFeatures } = useChatRuntimeContext().serverHostConfig;
  const { renderShortcut } = useShortcutRenderer();
  const shortcuts = {
    ...keyboardShortcuts,
    ...savedShortcuts,
  };
  const shortcutNames = {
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
    Array.isArray(content)
      ? content.find((item) => item.type === "text")?.text
      : content,
  );
  const runAction = (id) => {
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
    <MessageActionsRow id="elements-in-action-buttons">
      {visibleActions.map((item) => (
        <ItemDataElementIdItemIdButton
          aria-label={i18n._(messageActionLabels[item.label])}
          onClick={() => runAction(item.id)}
          data-element-id={item.dataElementID || item.id}
          data-element-key={item.id}
          className={joinClassNames(
            item.buttonStyle ||
              "dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 text-slate-900 dark:text-white",
          )}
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
            <MessageActionLabel>
              {i18n._(messageActionLabels[item.label])}
            </MessageActionLabel>
          </MessageActionIcon>
        </ItemDataElementIdItemIdButton>
      ))}
    </MessageActionsRow>
  );
});
