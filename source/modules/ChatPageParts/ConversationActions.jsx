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
      o = {
        ...keyboardShortcuts,
        ...keyboardShortcuts4,
      },
      d = {
        "new-chat": "newChat",
        regenerate: "regenerate",
      };
    useKeyboardShortcut(
      `mod+alt+${o.newChat}`,
      (e) => {
        e.preventDefault();
        m("new-chat");
      },
      {
        enabled: !!o.newChat,
        enableOnFormTags: true,
        preventDefault: true,
      },
    );
    useKeyboardShortcut(
      `mod+alt+${o.regenerate}`,
      () => {
        m("regenerate");
      },
      {
        enabled: !!o.regenerate,
        enableOnFormTags: true,
        preventDefault: true,
      },
    );
    useKeyboardShortcut(
      `mod+alt+${o.search}`,
      () => {
        m("prompts");
      },
      {
        enabled: !!o.search,
        enableOnFormTags: true,
        preventDefault: true,
      },
    );
    let c = messages[messages.length - 1]?.content,
      u = ((e) => {
        if (!e) return false;
        let t = /^((\d+\. )|([\*-] )).+/gm;
        return e.split("\n").filter((e) => t.test(e)).length >= 3;
      })(Array.isArray(c) ? c.find((e) => "text" === e.type)?.text : c),
      m = (e) =>
        "regenerate" === e
          ? (trackVercelEvent("action-buttons", {
              type: "regenerate",
            }),
            onRegenerate())
          : "new-chat" === e
            ? (trackVercelEvent("action-buttons", {
                type: "new-chat",
              }),
              onNewChatRequested())
            : "list-more" === e && u
              ? (trackVercelEvent("action-buttons", {
                  type: "list-more",
                }),
                appendReplyAndSubmit("List some more"))
              : void 0,
      x = compactMessageActions
        .filter(
          (e) =>
            !!isChatFeatureEnabled(`actionButtons.${e.id}`, chatFeatures) &&
            ("list-more" !== e.id || !!u),
        )
        .sort((e, t) =>
          "regenerate" === e.id ? 1 : "regenerate" === t.id ? -1 : 0,
        );
    return !isChatFeatureEnabled("actionButtons", chatFeatures) ||
      messages.length <= 1 ? null : (
      <div
        id="elements-in-action-buttons"
        className="text-center w-full flex items-center justify-end gap-1"
      >
        {x.map((e) => (
          <button
            aria-label={i18n._(messageActionLabels[e.label])}
            onClick={() => m(e.id)}
            data-element-id={e.dataElementID || e.id}
            data-element-key={e.id}
            className={joinClassNames(
              e.buttonStyle ||
                "dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 text-slate-900 dark:text-white",
              "inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-lg h-9 transition-all group font-semibold text-xs",
            )}
            key={e.id}
          >
            <span
              data-tooltip-id="global"
              data-tooltip-content={
                i18n._(messageActionLabels[e.label]) +
                (o[d[e.id]] ? ` (${renderShortcut(d[e.id])})` : "")
              }
              className="w-9 aspect-square @[640px]/chat-composer:hidden flex items-center justify-center"
            >
              <e.icon className="w-[18px] h-[18px] transition-all" />
            </span>
            <span className="ps-2.5 pe-3.5 w-auto aspect-auto hidden @[640px]/chat-composer:flex items-center justify-center">
              <e.icon className="w-[18px] h-[18px] transition-all" />
              <span className="inline-block antialiased ms-1.5 text-center text-sm font-semibold leading-5">
                {i18n._(messageActionLabels[e.label])}
              </span>
            </span>
          </button>
        ))}
      </div>
    );
  });
}
