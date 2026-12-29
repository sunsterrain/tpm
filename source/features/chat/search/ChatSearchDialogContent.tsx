import type { Chat } from "../../../shared/types";
import type { Agent, Prompt } from "../../../shared/types";
import type { ReactNode } from "react";
import { ChatSearchResults } from "./ChatSearchResults.tsx";
import { SearchNavigationActions } from "./SearchNavigationActions.tsx";
import { SearchToggleActions } from "./SearchToggleActions.tsx";

import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { Combobox } from "@headlessui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Column } from "../../../shared/ui/Column.tsx";

import { KeyboardKey } from "../ui/KeyboardKey.tsx";

import { OptionList } from "../../../shared/ui/OptionList.tsx";

import { SearchBarFrame } from "../../../shared/ui/layout/SearchBarFrame.tsx";
import { SearchFieldIcon } from "../../../shared/ui/icons/SearchFieldIcon.tsx";

import {
  EscSection,
  SearchInputComboboxField,
  SearchResultDivider,
} from "./ChatSearchDialogContentElements.tsx";
import type { I18n } from "@lingui/core";
import type { Dispatch, RefObject, SetStateAction } from "react";

function getActiveOptionHint(activeOption: any) {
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

interface ChatSearchDialogContentProps {
  closeSearch: (value?: { reset: boolean }) => void;
  onSelected: (event: Record<string, any>, searchText: string) => void;
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>;
  recordPromptUse: any;
  chatFeatures: Record<string, any> | null | undefined;
  comboboxInputRef: RefObject<any>;
  chatResults: { filteredChats: Chat[]; highlighted: Record<string, any> };
  libraryResults: { prompts: Prompt[]; characters: Agent[]; highlighted: Record<string, any> };
  matchingChats: any[];
  matchingNavItems: Record<string, any>[];
  i18n: I18n;
  hasOutputEffect: boolean;
  renderShortcut: (shortcutID: string) => ReactNode;
  hiddenInputActions: string[];
  setHiddenInputActions: (value: (previousHiddenInputActions: any[]) => any[]) => void;
  matchingToggleItems: Record<string, any>[];
  toggleActions: {
    "toggle-kb": { enabled: boolean; setEnabled: (enabled: boolean) => void };
    "toggle-thinking": { enabled: boolean; setEnabled: (enabled: boolean) => void };
    "toggle-background-mode": { enabled: boolean; setEnabled: (enabled: boolean) => void };
  };
  showFooter: boolean;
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
}: ChatSearchDialogContentProps) {
  return (
    <Combobox
      onChange={(event: any) => {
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
        <Column gap="2" maxHeight="calc(100vh-200px)">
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
                onKeyDownCapture={(event: any) => {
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
