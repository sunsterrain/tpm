import type { Prompt } from "../../../shared/types";
import { ComboboxSearchPanel } from "../../../shared/ui/menus/ComboboxSearchPanel.tsx";
import { ComboboxListOption } from "../../../shared/ui/menus/ComboboxListOption.tsx";

import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";

import { IconButton } from "../../../shared/ui/IconButton.tsx";

import { ComboboxOptionTitle } from "../../../shared/ui/layout/ComboboxOptionTitle.tsx";
import { ComboboxOptionDescription } from "../../../shared/ui/layout/ComboboxOptionDescription.tsx";
import { SmallEyeIcon } from "../../../shared/ui/icons/SmallEyeIcon.tsx";
import type { Dispatch, RefObject, SetStateAction, ComponentProps } from "react";

function PromptLibraryComboboxPreviewButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      variant="menu"
      className="dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-slate-500 rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors text-xs text-center antialiased focus-visible:outline-offset-2"
      {...props}
    />
  );
}

interface PromptComboboxPanelProps {
  isRestrictedToMembers: boolean;
  availablePrompts: any[];
  setInputText: Dispatch<SetStateAction<string>>;
  closeCombobox: (value: { reset: boolean } | undefined) => void;
  inputText: string;
  comboboxInputRef: RefObject<HTMLInputElement | null>;
  matchingPrompts: any[];
  onPreview: (prompt: Prompt) => void;
}

export function PromptComboboxPanel({
  isRestrictedToMembers,
  availablePrompts,
  setInputText,
  closeCombobox,
  inputText,
  comboboxInputRef,
  matchingPrompts,
  onPreview,
}: PromptComboboxPanelProps) {
  return (
    <div className="flex flex-col antialiased gap-2">
      {isRestrictedToMembers ? (
        <p className="text-center text-red-600 dark:text-red-500 py-4">
          <Trans id="Please login to see all available prompts" />
        </p>
      ) : availablePrompts?.length < 1 ? (
        <p className="text-sm text-center text-slate-600 dark:text-slate-400 p-4">
          <Trans id="You have no saved prompts. Go to 'Prompts' tab to add a new prompt." />
        </p>
      ) : (
        <>
          <ComboboxSearchPanel
            elementIDPrefix="prompt-library-combobox"
            autoFocus
            placeholder={i18n._("Search prompts...")}
            searchText={inputText}
            onSearch={setInputText}
            onClose={closeCombobox}
            inputRef={comboboxInputRef}
          >
            {isRestrictedToMembers ? (
              <p className="text-red-600 text-center dark:text-red-500">
                <Trans id="Please login to see all available prompts" />
              </p>
            ) : null}
            {isRestrictedToMembers ? null : inputText.length > 0 && matchingPrompts.length === 0 ? (
              <div className="text-slate-600 dark:text-slate-400 p-4 text-center">
                <Trans id="No prompts found" />
              </div>
            ) : (
              <div>
                {matchingPrompts.map((item) => (
                  <ComboboxListOption
                    data-element-id="prompt-library-combobox-item"
                    data-element-key={item.id}
                    value={item}
                    key={item.id}
                  >
                    <div className="flex justify-between items-center group gap-2">
                      <div className="flex items-center p-2 truncate justify-start text-start gap-2">
                        <ComboboxOptionTitle>{item.title}</ComboboxOptionTitle>
                        <ComboboxOptionDescription>{item.description}</ComboboxOptionDescription>
                      </div>
                      <div className="p-1 opacity-100 group-hover:opacity-100 sm:opacity-0">
                        <PromptLibraryComboboxPreviewButton
                          data-element-id="prompt-library-combobox-preview-button"
                          data-element-key={item.id}
                          onClick={(event) => {
                            event.stopPropagation();
                            onPreview(item);
                          }}
                          onPointerDown={(event) => {
                            event.preventDefault();
                          }}
                        >
                          <SmallEyeIcon />
                          <Trans id="Preview" />
                        </PromptLibraryComboboxPreviewButton>
                      </div>
                    </div>
                  </ComboboxListOption>
                ))}
              </div>
            )}
          </ComboboxSearchPanel>
        </>
      )}
    </div>
  );
}
