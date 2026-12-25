import { Column } from "../../../shared/ui/Column.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { ComboboxInputFrame } from "../../../shared/ui/layout/ComboboxInputFrame.jsx";
import { ComboboxSearchField } from "../../../shared/ui/fields/ComboboxSearchField.jsx";
import { i18n } from "@lingui/core";
import { ComboboxSearchIcon } from "../../../shared/ui/icons/ComboboxSearchIcon.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { OptionList } from "../../../shared/ui/OptionList.jsx";
import { ComboboxOption } from "@headlessui/react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import {
  PromptOptionRow,
  PromptPreviewCard,
  PromptLibraryComboboxPreviewButton,
} from "./PromptComboboxElements.jsx";
import { ComboboxOptionTitle } from "../../../shared/ui/layout/ComboboxOptionTitle.jsx";
import { ComboboxOptionDescription } from "../../../shared/ui/layout/ComboboxOptionDescription.jsx";
import { SmallEyeIcon } from "../../../shared/ui/icons/SmallEyeIcon.jsx";

export function PromptComboboxPanel({
  isRestrictedToMembers,
  availablePrompts,
  setInputText,
  closeCombobox,
  inputText,
  comboboxInputRef,
  matchingPrompts,
  onPreview,
}) {
  return (
    <Column antialiased gap="2">
      {isRestrictedToMembers ? (
        <Paragraph layout="center" tone="red" className="dark:text-red-500" py="4">
          <Trans id="m1DS6L" /* Please login to see all available prompts */ />
        </Paragraph>
      ) : availablePrompts?.length < 1 ? (
        <Paragraph scale="sm" layout="center" tone="body" padding="4">
          <Trans
            id="10ZdnN" /* You have no saved prompts. Go to 'Prompts' tab to add a new prompt. */
          />
        </Paragraph>
      ) : (
        <>
          <ComboboxInputFrame>
            <ComboboxSearchField
              data-element-id="prompt-library-combobox-search-input"
              type="search"
              autoFocus={true}
              onChange={(event) => {
                setInputText(event.target.value);
              }}
              placeholder={i18n._({
                id: "z-mgCt" /* Search prompts... */,
              })}
              onKeyDownCapture={(event) => {
                if (event.key === "Escape") {
                  closeCombobox();
                }
                if (event.key === "Backspace" && inputText.length === 0) {
                  closeCombobox({
                    reset: true,
                  });
                }
              }}
              ref={comboboxInputRef}
            />
            <ComboboxSearchIcon aria-hidden="true" />
          </ComboboxInputFrame>
          <Stack scrollbar className="h-48" overflow="auto">
            <OptionList
              data-element-id="prompt-library-combobox-list"
              as="div"
              static={true}
              textSize="fine"
              padding="y1"
              width="full"
              quiet
            >
              {isRestrictedToMembers ? (
                <Paragraph tone="red" layout="center" className="dark:text-red-500">
                  <Trans id="m1DS6L" /* Please login to see all available prompts */ />
                </Paragraph>
              ) : null}
              {isRestrictedToMembers ? null : inputText.length > 0 &&
                matchingPrompts.length === 0 ? (
                <div className="text-center text-slate-600 dark:text-slate-400 p-4">
                  <Trans id="KaEIDi" /* No prompts found */ />
                </div>
              ) : (
                <div>
                  {matchingPrompts.map((item) => (
                    <ComboboxOption
                      data-element-id="prompt-library-combobox-item"
                      data-element-key={item.id}
                      as="div"
                      className={({ focus }) =>
                        joinClassNames(
                          "cursor-default select-none rounded-xl",
                          focus && "bg-slate-900/10 transition-colors dark:bg-white/20",
                        )
                      }
                      value={item}
                      key={item.id}
                    >
                      <SplitRow group gap="2">
                        <PromptOptionRow>
                          <ComboboxOptionTitle>{item.title}</ComboboxOptionTitle>
                          <ComboboxOptionDescription>{item.description}</ComboboxOptionDescription>
                        </PromptOptionRow>
                        <PromptPreviewCard>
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
                            <Trans id="rdUucN" /* Preview */ />
                          </PromptLibraryComboboxPreviewButton>
                        </PromptPreviewCard>
                      </SplitRow>
                    </ComboboxOption>
                  ))}
                </div>
              )}
            </OptionList>
          </Stack>
        </>
      )}
    </Column>
  );
}
