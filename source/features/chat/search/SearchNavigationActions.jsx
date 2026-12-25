import { SearchActionItemIdOption, SearchResultRow } from "./ChatSearchDialogContentElements.jsx";
import { StatusDot } from "../../../shared/ui/StatusDot.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { PinActionButton } from "../ui/PinActionButton.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { UnpinnedIcon } from "../ui/UnpinnedIcon.jsx";
import { PinnedIcon } from "../ui/PinnedIcon.jsx";

export function SearchNavigationActions({
  matchingNavItems,
  i18n,
  hasOutputEffect,
  renderShortcut,
  hiddenInputActions,
  setHiddenInputActions,
}) {
  return (
    <div>
      {matchingNavItems.map((navItem) => (
        <SearchActionItemIdOption
          data-element-key={navItem.id}
          data-element-id={`search-action-${navItem.id}`}
          as="div"
          value={{
            action: navItem.id,
          }}
          key={navItem.id}
        >
          <SearchResultRow>
            <navItem.icon className="w-[18px] h-[18px] shrink-0" />
            <span>{i18n._(navItem.titleMsg)}</span>
            {navItem.id === "open-output-settings" && hasOutputEffect ? (
              <StatusDot tone="attention" />
            ) : null}
            {renderShortcut && navItem.shortcutID ? (
              <Text weight="normal" tone="soft" scale="xs">
                {renderShortcut(navItem.shortcutID)}
              </Text>
            ) : null}
          </SearchResultRow>
          <Stack px="1" py="1" fitWidth>
            <PinActionButton
              data-element-id="search-action-pin-button"
              aria-label={
                hiddenInputActions.includes(navItem.id)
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
                  previousHiddenInputActions.includes(navItem.id)
                    ? previousHiddenInputActions.filter(
                        (previousHiddenInputAction) => previousHiddenInputAction !== navItem.id,
                      )
                    : [...previousHiddenInputActions, navItem.id],
                );
              }}
              onClick={(event) => {
                event.stopPropagation();
              }}
            >
              {hiddenInputActions.includes(navItem.id) ? <UnpinnedIcon /> : <PinnedIcon />}
            </PinActionButton>
          </Stack>
        </SearchActionItemIdOption>
      ))}
    </div>
  );
}
