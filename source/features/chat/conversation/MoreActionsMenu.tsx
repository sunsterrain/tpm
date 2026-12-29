import { tooltip } from "../../../shared/ui/tooltip.ts";
import { Menu, MenuItem } from "@headlessui/react";
import {
  ChatHeaderMoreButton,
  HeaderActionItem,
  HeaderActionLabel,
} from "./ConversationStartElements.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.tsx";
import { PopTransition } from "../../../shared/ui/PopTransition.tsx";
import { ChatHeaderMenuPanel } from "../ui/ChatHeaderMenuPanel.tsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { messageActionLabels } from "./messageActionLabels.ts";
import { Text } from "../../../shared/ui/Text.tsx";
import { PlatformShortcut } from "../PlatformShortcut.ts";
import { Row } from "../../../shared/ui/Row.tsx";
import { HoverInfoIcon } from "../ui/HoverInfoIcon.tsx";
import { PinActionButton } from "../ui/PinActionButton.tsx";
import { UnpinnedIcon } from "../ui/UnpinnedIcon.tsx";
import { PinnedIcon } from "../ui/PinnedIcon.tsx";
import type { I18n } from "@lingui/core";
import type { MouseEvent } from "react";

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
            {...tooltip(
              CoreI18n._({
                id: "JcD7qf" /* More actions */,
              }),
            )}
          >
            <ChevronDownIcon size="18px" noShrink />
          </ChatHeaderMoreButton>
          <PopTransition>
            <ChatHeaderMenuPanel
              data-element-id="chat-header-more-menu"
              anchor="bottom end"
              offset="2"
              width="64"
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
                    <CenteredRow gapX="2" truncate>
                      <item.icon className="w-[18px] h-[18px] shrink-0" />
                      <HeaderActionLabel>
                        {i18n._(messageActionLabels[item.label])}
                      </HeaderActionLabel>
                      {options[shortcutNames[item.id]] ? (
                        <Text weight="normal" tone="soft" scale="xs">
                          <PlatformShortcut>
                            {"⌘⌥" + options[shortcutNames[item.id]]}
                          </PlatformShortcut>
                        </Text>
                      ) : null}
                    </CenteredRow>
                    <Row gapX="1">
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
                            ? CoreI18n._({
                                id: "YjjeDr" /* Pin button */,
                              })
                            : CoreI18n._({
                                id: "t0_3n1" /* Unpin button */,
                              })
                        }
                      >
                        {hiddenButtons.includes(item.id) ? <UnpinnedIcon /> : <PinnedIcon />}
                      </PinActionButton>
                    </Row>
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
