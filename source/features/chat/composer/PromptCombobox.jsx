import { usePromptSettings } from "../../prompts/promptPreferences.js";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { useDebouncedValue } from "../../../shared/hooks/InteractionHooks.js";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { useHostedUser } from "../../account/HostedUserProvider.jsx";
import { useStoredUserPrompts } from "../../../services/sync/SyncResponseParser.js";
import { useOrganizationUsageMetrics } from "../../account/useOrganizationUsageMetrics.js";
import { Combobox, ComboboxOption } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useMemo, useRef, useState } from "react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { OptionList } from "../../../shared/ui/OptionList.jsx";
import { ComboboxInputFrame } from "../../../shared/ui/layout/ComboboxInputFrame.jsx";
import { ComboboxOptionDescription } from "../../../shared/ui/layout/ComboboxOptionDescription.jsx";
import { ComboboxOptionTitle } from "../../../shared/ui/layout/ComboboxOptionTitle.jsx";
import { ComboboxSearchField } from "../../../shared/ui/fields/ComboboxSearchField.jsx";
import { ComboboxSearchIcon } from "../../../shared/ui/icons/ComboboxSearchIcon.jsx";
import { SmallEyeIcon } from "../../../shared/ui/icons/SmallEyeIcon.jsx";
import {
  PromptLibraryComboboxPreviewButton,
  PromptOptionRow,
  PromptPreviewCard,
} from "./PromptComboboxElements.jsx";

export function PromptCombobox({ onApply, orgPrompts, onEscape, onPreview }) {
  const organizationUsageMetrics = useOrganizationUsageMetrics();
  const [storedUserPrompts, setStoredUserPrompts] = useStoredUserPrompts(null);
  const { user, loading } = useHostedUser();
  const { chatFeatures } = useChatRuntimeContext().serverHostConfig;
  const [promptSettings, setPromptSettings] = usePromptSettings({});
  const [inputText, setInputText] = useState("");
  const debouncedValue = useDebouncedValue(inputText, 10);
  const comboboxInputRef = useRef(null);
  const availablePrompts = useMemo(
    () =>
      storedUserPrompts
        ? [
            ...(orgPrompts || []).map((orgPrompt) => ({
              ...orgPrompt,
              isOrgPrompt: true,
              favoritedAt: promptSettings[orgPrompt.id]?.favoritedAt,
              lastUsedAt: promptSettings[orgPrompt.id]?.lastUsedAt,
            })),
            ...storedUserPrompts,
          ].sort((left, right) => {
            const lastUsedAt = left.lastUsedAt || left.createdAt || 0;
            return (right.lastUsedAt || right.createdAt || 0) - lastUsedAt;
          })
        : [],
    [storedUserPrompts, orgPrompts, promptSettings],
  );
  const matchingPrompts = useMemo(
    () =>
      debouncedValue
        ? availablePrompts.filter(
            (availablePrompt) =>
              availablePrompt.title
                .toLowerCase()
                .includes(debouncedValue.toLowerCase()) ||
              (availablePrompt.description || "")
                .toLowerCase()
                .includes(debouncedValue.toLowerCase()),
          )
        : availablePrompts,
    [debouncedValue, availablePrompts],
  );
  const matches =
    useMemo(
      () => !!chatFeatures?.systemPromptsForOnlyMembers,
      [chatFeatures?.systemPromptsForOnlyMembers],
    ) &&
    ((user && user?.externalUserID === "anonymous") || !user);
  function closeCombobox({ reset } = {}) {
    setInputText("");
    if (onEscape) {
      onEscape({
        reset,
      });
    }
  }
  return (
    <Combobox
      onChange={(event) => {
        if (event) {
          if (event?.isOrgPrompt) {
            setPromptSettings({
              ...promptSettings,
              [event.id]: {
                ...(promptSettings[event.id] || {}),
                lastUsedAt: Date.now(),
              },
            });
          } else {
            setStoredUserPrompts(
              storedUserPrompts.map((storedUserPrompt) => {
                if (storedUserPrompt.id === event.id) {
                  storedUserPrompt.lastUsedAt = Date.now();
                }
                return storedUserPrompt;
              }),
            );
          }
          onApply(event);
          if (event.isOrgPrompt) {
            organizationUsageMetrics({
              promptID: event.id,
            });
          }
          closeCombobox();
          setInputText("");
        }
      }}
    >
      <Column antialiased gap="2">
        {matches ? (
          <Paragraph
            layout="center"
            tone="red"
            className="dark:text-red-500"
            py="4"
          >
            <Trans
              id="m1DS6L" /* Please login to see all available prompts */
            />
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
                {matches ? (
                  <Paragraph
                    tone="red"
                    layout="center"
                    className="dark:text-red-500"
                  >
                    <Trans
                      id="m1DS6L" /* Please login to see all available prompts */
                    />
                  </Paragraph>
                ) : null}
                {matches ? null : inputText.length > 0 &&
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
                            focus &&
                              "bg-slate-900/10 transition-colors dark:bg-white/20",
                          )
                        }
                        value={item}
                        key={item.id}
                      >
                        <SplitRow group gap="2">
                          <PromptOptionRow>
                            <ComboboxOptionTitle>
                              {item.title}
                            </ComboboxOptionTitle>
                            <ComboboxOptionDescription>
                              {item.description}
                            </ComboboxOptionDescription>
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
    </Combobox>
  );
}
