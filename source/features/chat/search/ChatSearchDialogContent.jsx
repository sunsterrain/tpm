import { ChatSearchResults } from "./ChatSearchResults.jsx";
import { SearchNavigationActions } from "./SearchNavigationActions.jsx";
import { SearchToggleActions } from "./SearchToggleActions.jsx";

import { isChatFeatureEnabled } from "../chatFeatures.js";
import { Combobox } from "@headlessui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Column } from "../../../shared/ui/Column.jsx";

import { KeyboardKey } from "../ui/KeyboardKey.jsx";

import { OptionList } from "../../../shared/ui/OptionList.jsx";

import { SearchBarFrame } from "../../../shared/ui/layout/SearchBarFrame.jsx";
import { SearchFieldIcon } from "../../../shared/ui/icons/SearchFieldIcon.jsx";

import {
  EscSection,
  SearchInputComboboxField,
  SearchResultDivider,
} from "./ChatSearchDialogContentElements.jsx";

function getActiveOptionHint(activeOption) {
  if (activeOption?.prompt)
    return CoreI18n._({
      id: "1Il5lG" /* fill */,
    });
  if (activeOption?.instruction)
    return CoreI18n._({
      id: "jDO-4L" /* start a new chat */,
    });
  if (activeOption?.preview)
    return CoreI18n._({
      id: "DzE6FV" /* go to chat */,
    });
  return CoreI18n._({
    id: "sCn6kt" /* select */,
  });
}

export function ChatSearchDialogContent({
  closeSearch,
  onSelected,
  searchText,
  setSearchText,
  recordPromptUse,
  chatFeatures,
  comboboxInputRef,
  chatResults,
  libraryResults,
  matchingChats,
  matchingNavItems,
  i18n,
  hasOutputEffect,
  renderShortcut,
  hiddenInputActions,
  setHiddenInputActions,
  matchingToggleItems,
  toggleActions,
  showFooter,
}) {
  return (
    <Combobox
      onChange={(event) => {
        if (event) {
          closeSearch();
          setTimeout(() => {
            onSelected(event, searchText);
          }, 10);
          setSearchText("");
          if (event?.isFromOrg && ["prompt"].includes(event.type)) {
            recordPromptUse({
              promptID: event.id,
            });
          }
        }
      }}
    >
      {({ activeOption }) => (
        <Column gap="2" className="max-h-[calc(100vh-200px)]">
          {isChatFeatureEnabled("commandK", chatFeatures) ? (
            <SearchBarFrame shrinkNone>
              <SearchInputComboboxField
                data-element-id="search-input"
                type="search"
                onChange={(event) => {
                  setSearchText(event.target.value);
                }}
                placeholder={CoreI18n._({
                  id: "sAePxr" /* Search agents, prompts, chats... */,
                })}
                onKeyDownCapture={(event) => {
                  if (event.key === "Escape") {
                    closeSearch();
                  }
                  if (event.key === "Backspace" && searchText.length === 0) {
                    closeSearch({
                      reset: true,
                    });
                  }
                }}
                ref={comboboxInputRef}
              />
              <SearchFieldIcon />
            </SearchBarFrame>
          ) : null}
          <Stack overflow="yAuto" scrollbar>
            <OptionList
              data-element-id="search-results-list"
              as="div"
              static={true}
              textSize="fine"
              width="full"
              quiet
            >
              {searchText.length >= 1 ? (
                <ChatSearchResults
                  searchText={searchText}
                  chatResults={chatResults}
                  libraryResults={libraryResults}
                  matchingChats={matchingChats}
                />
              ) : null}
              {searchText.length >= 1 ? null : (
                <>
                  {matchingNavItems?.length > 0 ? (
                    <SearchNavigationActions
                      matchingNavItems={matchingNavItems}
                      i18n={i18n}
                      hasOutputEffect={hasOutputEffect}
                      renderShortcut={renderShortcut}
                      hiddenInputActions={hiddenInputActions}
                      setHiddenInputActions={setHiddenInputActions}
                    />
                  ) : null}
                  {matchingNavItems?.length > 0 && matchingToggleItems?.length > 0 ? (
                    <SearchResultDivider aria-hidden="true" />
                  ) : null}
                  {matchingToggleItems?.length > 0 ? (
                    <SearchToggleActions
                      matchingToggleItems={matchingToggleItems}
                      i18n={i18n}
                      renderShortcut={renderShortcut}
                      toggleActions={toggleActions}
                      hiddenInputActions={hiddenInputActions}
                      setHiddenInputActions={setHiddenInputActions}
                    />
                  ) : null}
                </>
              )}
            </OptionList>
          </Stack>
          {showFooter && (
            <EscSection>
              <Stack spaceX="1">
                <KeyboardKey>Esc</KeyboardKey>
                <span>
                  <Trans id="UbVgIu" /* to close */ />
                </span>
              </Stack>
              <Stack spaceX="1">
                <KeyboardKey>⬆</KeyboardKey>
                <KeyboardKey>⬇</KeyboardKey>
                <span>
                  <Trans id="S0fQBK" /* to navigate */ />
                </span>
              </Stack>
              <Stack spaceX="1">
                <KeyboardKey>Enter</KeyboardKey>
                <span>
                  <Trans
                    id="3fpIq1"
                    /* to {0} */ values={{
                      0: getActiveOptionHint(activeOption),
                    }}
                  />
                </span>
              </Stack>
            </EscSection>
          )}
        </Column>
      )}
    </Combobox>
  );
}
