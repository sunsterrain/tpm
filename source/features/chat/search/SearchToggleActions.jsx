import { SearchOptionSwitch } from "./SearchToggleActionsElements.jsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import {
  SearchToggleActionItem,
  DisableField,
  SearchActionLabel,
} from "./ChatSearchDialogContentElements.jsx";
import { HoverInfoIcon } from "../ui/HoverInfoIcon.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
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
            <SearchOptionSwitch
              checked={toggleActions[toggleItem.id].enabled}
              onChange={toggleActions[toggleItem.id].setEnabled}
              on={toggleActions[toggleItem.id].enabled}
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
                ring="0"
                duration="200"
                ease="in-out"
                fill={toggleActions[toggleItem.id].enabled ? "white" : "slate-600 | slate-400"}
                className="transform"
              />
            </SearchOptionSwitch>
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
