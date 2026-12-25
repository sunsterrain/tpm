import { EyeIcon } from "../icons/EyeIcon.jsx";
import { usePromptSettings } from "../ChatPage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { SearchIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useStoredUserPrompts } from "../state/SyncResponseParser.jsx";
import { useOrganizationUsageMetrics } from "../account/OrganizationUsageMetricsHook.jsx";
import { Combobox, ComboboxOption } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useMemo, useRef, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { Box } from "../components/ui/Box.jsx";
import { ComboboxField } from "../components/ui/ComboboxField.jsx";
import { OptionList } from "../components/ui/OptionList.jsx";
export function PromptCombobox({ onApply, orgPrompts, onEscape, onPreview }) {
  const organizationUsageMetrics = useOrganizationUsageMetrics();
  const [storedUserPrompts, setStoredUserPrompts] = useStoredUserPrompts(null);
  const { user, loading } = useHostedUser();
  const { chatFeatures } = useChatRuntimeContext().serverHostConfig;
  const [promptSettings, setPromptSettings] = usePromptSettings({});
  const [text, setText] = useState("");
  const debouncedValue = useDebouncedValue(text, 10);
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
            (item) =>
              item.title.toLowerCase().includes(debouncedValue.toLowerCase()) ||
              (item.description || "")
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
    setText("");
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
              storedUserPrompts.map((item) => {
                if (item.id === event.id) {
                  item.lastUsedAt = Date.now();
                }
                return item;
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
          setText("");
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
            <Stack
              fullWidth
              layout="inline"
              align="center"
              position="relative"
              className="h-[44px]"
            >
              <ComboboxField
                data-element-id="prompt-library-combobox-search-input"
                layout="filled"
                tone="strong"
                hint="slate"
                rounded="xl"
                fullWidth
                text="base"
                font="normal"
                ps="9"
                fill="slatePlain"
                leading="normal"
                fullHeight
                p="2"
                className="dark:bg-slate-950"
                type="search"
                autoFocus={true}
                onChange={(event) => {
                  setText(event.target.value);
                }}
                placeholder={i18n._({
                  id: "z-mgCt" /* Search prompts... */,
                })}
                onKeyDownCapture={(event) => {
                  if (event.key === "Escape") {
                    closeCombobox();
                  }
                  if (event.key === "Backspace" && text.length === 0) {
                    closeCombobox({
                      reset: true,
                    });
                  }
                }}
                ref={comboboxInputRef}
              />
              <SearchIcon
                className="dark:text-slate-400 text-slate-600 absolute self-center start-2 h-5 w-5 shrink-0"
                aria-hidden="true"
              />
            </Stack>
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
                {matches ? null : text.length > 0 &&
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
                          <Row
                            padding="2"
                            truncate
                            justify="start"
                            textAlign="start"
                            gap="2"
                          >
                            <Stack
                              tone="strong"
                              textSize="base"
                              weight="normal"
                              extraClassName="leading-normal"
                              shrinkNone
                              truncate
                              fitWidth
                            >
                              {item.title}
                            </Stack>
                            <Stack
                              textSize="xs"
                              tone="body"
                              weight="normal"
                              truncate
                              fullWidth
                            >
                              {item.description}
                            </Stack>
                          </Row>
                          <Box
                            padding="1"
                            opacity="full"
                            className="group-hover:opacity-100 sm:opacity-0"
                          >
                            <IconButton
                              data-element-id="prompt-library-combobox-preview-button"
                              data-element-key={item.id}
                              onClick={(event) => {
                                event.stopPropagation();
                                onPreview(item);
                              }}
                              onPointerDown={(event) => {
                                event.preventDefault();
                              }}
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
                            >
                              <EyeIcon className="w-4 h-4 shrink-0" />
                              <Trans id="rdUucN" /* Preview */ />
                            </IconButton>
                          </Box>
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
