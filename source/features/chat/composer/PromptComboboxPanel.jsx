import { ComboboxSearchPanel } from "../../../shared/ui/menus/ComboboxSearchPanel.jsx";
import { ComboboxListOption } from "../../../shared/ui/menus/ComboboxListOption.jsx";
import { Box } from "../../../shared/ui/Box.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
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
          <ComboboxSearchPanel
            elementIDPrefix="prompt-library-combobox"
            autoFocus
            placeholder={i18n._({
              id: "z-mgCt" /* Search prompts... */,
            })}
            searchText={inputText}
            onSearch={setInputText}
            onClose={closeCombobox}
            inputRef={comboboxInputRef}
          >
            {isRestrictedToMembers ? (
              <Paragraph tone="red" layout="center" className="dark:text-red-500">
                <Trans id="m1DS6L" /* Please login to see all available prompts */ />
              </Paragraph>
            ) : null}
            {isRestrictedToMembers ? null : inputText.length > 0 && matchingPrompts.length === 0 ? (
              <Box tone="body" padding="4" textAlign="center">
                <Trans id="KaEIDi" /* No prompts found */ />
              </Box>
            ) : (
              <div>
                {matchingPrompts.map((item) => (
                  <ComboboxListOption
                    data-element-id="prompt-library-combobox-item"
                    data-element-key={item.id}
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
                  </ComboboxListOption>
                ))}
              </div>
            )}
          </ComboboxSearchPanel>
        </>
      )}
    </Column>
  );
}
