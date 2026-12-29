import type { ComponentProps, ReactNode, Dispatch, RefObject, SetStateAction } from "react";
import { type ComboboxFieldProps, ComboboxField } from "../../../shared/ui/ComboboxField.tsx";

import type { Chat, Agent, Prompt } from "../../../shared/types";
import { ChatSearchResults } from "./ChatSearchResults.tsx";
import { SearchNavigationActions } from "./SearchNavigationActions.tsx";
import { SearchToggleActions } from "./SearchToggleActions.tsx";

import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { Combobox } from "@headlessui/react";
import { i18n as CoreI18n, type I18n } from "@lingui/core";
import { Trans } from "@lingui/react";

import { KeyboardKey } from "../ui/KeyboardKey.tsx";

import { OptionList } from "../../../shared/ui/OptionList.tsx";

import { SearchBarFrame } from "../../../shared/ui/layout/SearchBarFrame.tsx";
import { SearchFieldIcon } from "../../../shared/ui/icons/SearchFieldIcon.tsx";

function getActiveOptionHint(activeOption: any) {
  if (activeOption?.prompt) return CoreI18n._("fill");
  if (activeOption?.instruction) return CoreI18n._("start a new chat");
  if (activeOption?.preview) return CoreI18n._("go to chat");
  return CoreI18n._("select");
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
        <div className="flex flex-col gap-2 max-h-[calc(100vh-200px)]">
          {isChatFeatureEnabled("commandK", chatFeatures) ? (
            <SearchBarFrame className="flex-shrink-0">
              <SearchInputComboboxField
                data-element-id="search-input"
                type="search"
                onChange={(event) => {
                  setSearchText(event.target.value);
                }}
                placeholder={CoreI18n._("Search agents, prompts, chats...")}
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
          <div className="overflow-y-auto custom-scrollbar">
            <OptionList
              data-element-id="search-results-list"
              as="div"
              static={true}
              className="text-base sm:text-sm w-full focus:outline-none"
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
                    <span
                      className="border-slate-200 dark:border-slate-700 block my-2 border-t"
                      aria-hidden="true"
                    />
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
          </div>
          {showFooter && (
            <EscSection>
              <div className="space-x-1">
                <KeyboardKey>Esc</KeyboardKey>
                <span>
                  <Trans id="to close" />
                </span>
              </div>
              <div className="space-x-1">
                <KeyboardKey>⬆</KeyboardKey>
                <KeyboardKey>⬇</KeyboardKey>
                <span>
                  <Trans id="to navigate" />
                </span>
              </div>
              <div className="space-x-1">
                <KeyboardKey>Enter</KeyboardKey>
                <span>
                  <Trans
                    id="to {0}"
                    values={{
                      0: getActiveOptionHint(activeOption),
                    }}
                  />
                </span>
              </div>
            </EscSection>
          )}
        </div>
      )}
    </Combobox>
  );
}

type SearchInputComboboxFieldProps = Omit<ComboboxFieldProps, "type" | "placeholder"> & {
  type?: string;
  placeholder?: string;
};

function SearchInputComboboxField(props: SearchInputComboboxFieldProps) {
  return (
    <ComboboxField
      variant="insetSelect"
      layout="plain"
      className="rounded-xl w-full text-base ps-10 pe-2 h-full"
      {...props}
    />
  );
}

function EscSection(props: ComponentProps<"div">) {
  return (
    <div
      className="hidden md:flex mt-4 text-xs items-center p-4 space-x-4 border-t border-gray-300 dark:border-gray-700"
      {...props}
    />
  );
}
