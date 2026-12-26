import { tooltip } from "../../../shared/ui/tooltip.ts";
import {
  SearchToggleActionItem,
  DisableField,
  SearchActionLabel,
} from "./ChatSearchDialogContentElements.jsx";
import { HoverInfoIcon } from "../ui/HoverInfoIcon.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { Switch } from "@headlessui/react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { ToggleKnob } from "../../../shared/ui/text/ToggleKnob.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { PinActionButton } from "../ui/PinActionButton.jsx";
import { UnpinnedIcon } from "../ui/UnpinnedIcon.jsx";
import { PinnedIcon } from "../ui/PinnedIcon.jsx";

export function SearchToggleActions({
  matchingToggleItems,
  i18n,
  renderShortcut,
  toggleActions,
  hiddenInputActions,
  setHiddenInputActions,
}) {
  return (
    <div>
      {matchingToggleItems.map((toggleItem) => (
        <SearchToggleActionItem
          data-element-id="search-toggle-action-item"
          data-element-key={toggleItem.id}
          key={toggleItem.id}
        >
          <DisableField>
            <SearchActionLabel>
              <toggleItem.icon className="w-[18px] h-[18px] shrink-0" />
              <span>{i18n._(toggleItem.titleMsg)}</span>
              {toggleItem?.note ? (
                <HoverInfoIcon
                  {...tooltip(i18n._(toggleItem.note))}
                  aria-label={i18n._(toggleItem.note)}
                />
              ) : null}
              {renderShortcut && toggleItem.shortcutID ? (
                <Text weight="normal" tone="soft" scale="xs">
                  {renderShortcut(toggleItem.shortcutID)}
                </Text>
              ) : null}
            </SearchActionLabel>
            <Switch
              checked={toggleActions[toggleItem.id].enabled}
              onChange={toggleActions[toggleItem.id].setEnabled}
              className={joinClassNames(
                toggleActions[toggleItem.id].enabled
                  ? "bg-blue-600 border-transparent"
                  : "bg-slate-100 border-slate-400 dark:bg-slate-950 dark:border-slate-600",
                "focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 h-6 w-10 group cursor-pointer relative inline-flex items-center flex-shrink-0 rounded-full border transition-all duration-200 ease-in-out",
              )}
              data-element-id={
                toggleActions[toggleItem.id].enabled
                  ? "plugins-switch-enabled"
                  : "plugins-switch-disabled"
              }
            >
              <ScreenReaderText>
                {toggleActions[toggleItem.id].enabled
                  ? CoreI18n._({
                      id: "cO9-2L" /* Disable */,
                    })
                  : CoreI18n._({
                      id: "PaQ3df" /* Enable */,
                    })}{" "}
                {i18n._(toggleItem.titleMsg)}
              </ScreenReaderText>
              <ToggleKnob
                aria-hidden="true"
                style={{
                  transform: toggleActions[toggleItem.id].enabled
                    ? "translateX(19px)"
                    : "translateX(3px)",
                }}
                box="4"
                className={joinClassNames(
                  "transform ring-0 duration-200 ease-in-out",
                  toggleActions[toggleItem.id].enabled
                    ? "bg-white"
                    : "bg-slate-600 dark:bg-slate-400",
                )}
              />
            </Switch>
          </DisableField>
          <Stack px="1" py="1" fitWidth>
            <PinActionButton
              data-element-id="search-toggle-action-pin-button"
              aria-label={
                hiddenInputActions.includes(toggleItem.id)
                  ? CoreI18n._({
                      id: "aujoz6" /* Pin this action */,
                    })
                  : CoreI18n._({
                      id: "paxBjh" /* Unpin this action */,
                    })
              }
              onPointerDown={(event) => {
                event.stopPropagation();
                event.preventDefault();
                setHiddenInputActions((previousHiddenInputActions) =>
                  previousHiddenInputActions.includes(toggleItem.id)
                    ? previousHiddenInputActions.filter(
                        (previousHiddenInputAction) => previousHiddenInputAction !== toggleItem.id,
                      )
                    : [...previousHiddenInputActions, toggleItem.id],
                );
              }}
              onClick={(event) => {
                event.stopPropagation();
              }}
              w="fit"
            >
              {hiddenInputActions.includes(toggleItem.id) ? <UnpinnedIcon /> : <PinnedIcon />}
            </PinActionButton>
          </Stack>
        </SearchToggleActionItem>
      ))}
    </div>
  );
}
