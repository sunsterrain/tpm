import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import type { ComponentProps, MouseEvent } from "react";
import { type MenuTriggerProps, MenuTrigger } from "../../../shared/ui/MenuTrigger.tsx";

import { tooltip } from "../../../shared/ui/tooltip.ts";
import { Menu, MenuItem } from "@headlessui/react";

import { i18n as CoreI18n, type I18n } from "@lingui/core";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.tsx";
import { PopTransition } from "../../../shared/ui/PopTransition.tsx";
import { ChatHeaderMenuPanel } from "../ui/ChatHeaderMenuPanel.tsx";

import { messageActionLabels } from "./messageActionLabels.ts";

import { PlatformShortcut } from "../PlatformShortcut.ts";

import { HoverInfoIcon } from "../ui/HoverInfoIcon.tsx";
import { PinActionButton } from "../ui/PinActionButton.tsx";
import { UnpinnedIcon } from "../ui/UnpinnedIcon.tsx";
import { PinnedIcon } from "../ui/PinnedIcon.tsx";

interface MoreActionsMenuProps {
  matchingConversationStartActions: Record<string, any>[];
  runAction: (id: string, event: MouseEvent<any>) => void;
  i18n: I18n;
  options: any;
  shortcutNames: any;
  setHiddenButtons: (nextStateOrUpdater: (previousHiddenButtons: any[]) => any[]) => void;
  hiddenButtons: string[];
}

/** The menu with all header actions, where each can be pinned or unpinned. */
export function MoreActionsMenu({
  matchingConversationStartActions,
  runAction,
  i18n,
  options,
  shortcutNames,
  setHiddenButtons,
  hiddenButtons,
}: MoreActionsMenuProps) {
  return (
    <Menu>
      {({ open, close }) => (
        <div>
          <ChatHeaderMoreButton
            data-element-id="chat-header-more-button"
            variant={open ? "highlighted" : "toolbar"}
            {...tooltip(CoreI18n._("More actions"))}
          >
            <ChevronDownIcon className="w-[18px] h-[18px] shrink-0" />
          </ChatHeaderMoreButton>
          <PopTransition>
            <ChatHeaderMenuPanel
              data-element-id="chat-header-more-menu"
              anchor="bottom end"
              className="mt-2 w-64"
            >
              {matchingConversationStartActions.map((item) => (
                <MenuItem key={item.id}>
                  <HeaderActionItem
                    onClick={(event) => {
                      runAction(item.id, event);
                      if (item.id === "minimap") {
                        close();
                      }
                    }}
                    data-element-key={item.id}
                    data-element-id={item.dataElementID || item.id}
                  >
                    <div className="flex items-center justify-center gap-x-2 truncate">
                      <item.icon className="w-[18px] h-[18px] shrink-0" />
                      <span className="text-start flex-1 text-sm font-normal antialiased">
                        {i18n._(messageActionLabels[item.label])}
                      </span>
                      {options[shortcutNames[item.id]] ? (
                        <span className="font-normal text-slate-500 dark:text-slate-400 text-xs">
                          <PlatformShortcut>
                            {"⌘⌥" + options[shortcutNames[item.id]]}
                          </PlatformShortcut>
                        </span>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-x-1">
                      {item.note ? <HoverInfoIcon {...tooltip(i18n._(item.note))} /> : null}
                      <PinActionButton
                        data-element-id="chat-header-hide-action-button"
                        data-element-key={item.id}
                        onClick={(event) => {
                          event.stopPropagation();
                          setHiddenButtons((previousHiddenButtons) =>
                            previousHiddenButtons.includes(item.id)
                              ? previousHiddenButtons.filter(
                                  (previousHiddenButton) => previousHiddenButton !== item.id,
                                )
                              : [...previousHiddenButtons, item.id],
                          );
                        }}
                        aria-label={
                          hiddenButtons.includes(item.id)
                            ? CoreI18n._("Pin button")
                            : CoreI18n._("Unpin button")
                        }
                      >
                        {hiddenButtons.includes(item.id) ? <UnpinnedIcon /> : <PinnedIcon />}
                      </PinActionButton>
                    </div>
                  </HeaderActionItem>
                </MenuItem>
              ))}
            </ChatHeaderMenuPanel>
          </PopTransition>
        </div>
      )}
    </Menu>
  );
}

function ChatHeaderMoreButton(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      {...props}
      className={joinClassNames(
        "inline-flex items-center justify-center dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-slate-500 rounded-lg transition-colors aspect-square focus-visible:outline-offset-2 gap-x-1.5 w-9",
        props.className,
      )}
    />
  );
}

function HeaderActionItem(props: ComponentProps<"div">) {
  return (
    <div
      className="hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 dark:text-white flex items-center justify-between w-full rounded-lg gap-x-1 px-2 py-1 cursor-pointer data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
      {...props}
    />
  );
}
