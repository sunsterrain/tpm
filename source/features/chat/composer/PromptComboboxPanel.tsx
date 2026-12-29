import { ComboboxSearchPanel } from "../../../shared/ui/menus/ComboboxSearchPanel.tsx";
import { ComboboxListOption } from "../../../shared/ui/menus/ComboboxListOption.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { IconButton } from "../../../shared/ui/IconButton.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import { ComboboxOptionTitle } from "../../../shared/ui/layout/ComboboxOptionTitle.tsx";
import { ComboboxOptionDescription } from "../../../shared/ui/layout/ComboboxOptionDescription.tsx";
import { SmallEyeIcon } from "../../../shared/ui/icons/SmallEyeIcon.tsx";
import type { Dispatch, RefObject, SetStateAction, ComponentProps } from "react";

function PromptOptionRow(props: ComponentProps<typeof Row>) {
  return <Row padding="2" truncate justify="start" textAlign="start" gap="2" {...props} />;
}

function PromptPreviewCard(props: StackProps) {
  return (
    <Box padding="1" opacity="full" className="group-hover:opacity-100 sm:opacity-0" {...props} />
  );
}

function PromptLibraryComboboxPreviewButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      variant="menu"
      mutedWhenDisabled
      slateOutline
      rounded="lg"
      layout="inlineCenter"
      gap="1.5"
      transition="colors"
      scale="xs"
      align="center"
      antialiased
      outlineOffset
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
  onPreview: (value: string) => void;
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
