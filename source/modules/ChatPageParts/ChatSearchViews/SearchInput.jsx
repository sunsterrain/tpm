import { InfoCircleIcon } from "../../icons/InfoCircleIcon.jsx";
import { PinFilledIcon } from "../../icons/PinFilledIcon.jsx";
import { PinOutlineIcon } from "../../icons/PinOutlineIcon.jsx";
import { TitleWithDescription } from "../../ChatPage.jsx";
import { SearchIcon } from "../../icons/ClockSearchAndUtilityIcons.jsx";
import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import {
  Combobox,
  ComboboxInput,
  ComboboxOptions,
  ComboboxOption,
  Field,
  Label,
  Switch,
} from "@headlessui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { InlineRow } from "../../components/ui/InlineRow.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { ScreenReaderText } from "../../components/ui/ScreenReaderText.jsx";
import { OrangeDot } from "../../components/common/OrangeDot.jsx";
import { IconButton } from "../../components/ui/IconButton.jsx";
import { KeyboardKey } from "../../components/common/KeyboardKey.jsx";
import { ResultGroup } from "../../components/blocks/ResultGroup.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
export function SearchInput({
  closeSearch,
  onSelected,
  searchText,
  setText,
  callback: recordPromptUse,
  chatFeatures,
  comboboxInputRef,
  value: chatResults,
  value2: libraryResults,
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
          setText("");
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
            <Row
              shrinkNone
              antialiased
              rounded="xl"
              position="relative"
              className="h-11"
            >
              <ComboboxInput
                data-element-id="search-input"
                className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 ps-10 pe-2 focus:ring-blue-600 focus:ring-2 grow w-full h-full border-none rounded-xl"
                type="search"
                onChange={(event) => {
                  setText(event.target.value);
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
              <SearchIcon className="h-5 w-5 absolute start-2.5 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-400" />
            </Row>
          ) : null}
          <Stack overflow="yAuto" scrollbar>
            <ComboboxOptions
              data-element-id="search-results-list"
              as="div"
              static={true}
              className="w-full text-base focus:outline-none sm:text-sm"
            >
              {searchText.length >= 1 ? (
                <div className="h-[300px] mt-2">
                  {searchText.length < 2 ? (
                    <Paragraph layout="center" tone="soft">
                      <Trans
                        id="4elSI1" /* Type 2 or more characters to search... */
                      />
                    </Paragraph>
                  ) : chatResults.filteredChats?.length ||
                    libraryResults.prompts?.length ||
                    libraryResults.characters?.length ||
                    matchingChats.length ? (
                    <Stack space="4">
                      {matchingChats.length > 0 && (
                        <ResultGroup title={<Trans id="__nm2_" /* Models */ />}>
                          {matchingChats.map((item) => (
                            <div key={item.id}>
                              <ComboboxOption
                                data-element-id="search-model-option"
                                data-element-key={item.id}
                                as="div"
                                className="cursor-default text-slate-900 dark:text-white data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 rounded-[10px] px-2 py-2.5 sm:text-sm font-normal text-base gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                                value={item}
                              >
                                <TitleWithDescription
                                  title={CoreI18n._({
                                    id: "1-P9RR" /* Switch to {0} */,
                                    values: {
                                      0: item.title,
                                    },
                                  })}
                                />
                              </ComboboxOption>
                            </div>
                          ))}
                        </ResultGroup>
                      )}
                      {libraryResults.prompts?.length > 0 && (
                        <ResultGroup
                          title={<Trans id="Qmr3jO" /* Prompts */ />}
                        >
                          {libraryResults.prompts.map((prompt) => (
                            <div key={prompt.id}>
                              <ComboboxOption
                                data-element-id="search-prompt-option"
                                data-element-key={prompt.id}
                                as="div"
                                className="cursor-default text-slate-900 dark:text-white data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 rounded-[10px] px-2 py-2.5 sm:text-sm font-normal text-base gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                                value={{
                                  ...prompt,
                                  type: "prompt",
                                }}
                              >
                                <TitleWithDescription
                                  title={
                                    libraryResults.highlighted[prompt.id]
                                      ?.title || prompt.title
                                  }
                                  description={
                                    libraryResults.highlighted[prompt.id]
                                      ?.description ||
                                    prompt.description?.substring(0, 50)
                                  }
                                />
                              </ComboboxOption>
                            </div>
                          ))}
                        </ResultGroup>
                      )}
                      {libraryResults.characters?.length > 0 && (
                        <ResultGroup
                          title={<Trans id="uHkL3b" /* AI Agents */ />}
                        >
                          {libraryResults.characters.map((character) => (
                            <div key={character.id}>
                              <ComboboxOption
                                data-element-id="search-agent-option"
                                data-element-key={character.id}
                                as="div"
                                className="cursor-default text-slate-900 dark:text-white data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 rounded-[10px] px-2 py-2.5 sm:text-sm font-normal text-base gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                                value={{
                                  ...character,
                                  type: "character",
                                }}
                              >
                                <TitleWithDescription
                                  title={
                                    libraryResults.highlighted[character.id]
                                      ?.title || character.title
                                  }
                                  description={
                                    libraryResults.highlighted[character.id]
                                      ?.description ||
                                    character.description?.substring(0, 50)
                                  }
                                />
                              </ComboboxOption>
                            </div>
                          ))}
                        </ResultGroup>
                      )}
                      {chatResults.filteredChats?.length > 0 && (
                        <ResultGroup title={<Trans id="8Q-lLG" /* Chats */ />}>
                          {chatResults.filteredChats.map((filteredChat) => (
                            <div key={filteredChat.id}>
                              <ComboboxOption
                                data-element-id="search-chat-option"
                                data-element-key={filteredChat.id}
                                as="div"
                                className="cursor-default text-slate-900 dark:text-white data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 rounded-[10px] px-2 py-2.5 sm:text-sm font-normal text-base gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                                value={filteredChat}
                              >
                                <TitleWithDescription
                                  title={
                                    chatResults.highlighted[filteredChat.id]
                                      ?.title ||
                                    filteredChat.title ||
                                    CoreI18n._({
                                      id: "q2-WzE" /* New Chat */,
                                    })
                                  }
                                  description={
                                    chatResults.highlighted[filteredChat.id]
                                      ?.preview ||
                                    filteredChat.preview?.substring(0, 50)
                                  }
                                />
                              </ComboboxOption>
                            </div>
                          ))}
                        </ResultGroup>
                      )}
                    </Stack>
                  ) : (
                    <Paragraph layout="center" tone="soft">
                      <Trans id="ow3fug" /* Nothing found */ />
                    </Paragraph>
                  )}
                </div>
              ) : null}
              {searchText.length >= 1 ? null : (
                <>
                  {matchingNavItems?.length > 0 ? (
                    <div>
                      {matchingNavItems.map((item) => (
                        <ComboboxOption
                          data-element-key={item.id}
                          data-element-id={`search-action-${item.id}`}
                          as="div"
                          className="data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 w-full rounded-[10px] flex items-center justify-between sm:text-sm font-normal text-base cursor-pointer gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                          value={{
                            action: item.id,
                          }}
                          key={item.id}
                        >
                          <InlineRow
                            px="2"
                            py="2.5"
                            gap="2"
                            className="text-start"
                            grow
                            scale="sm"
                            extraClassName="font-normal"
                            antialiased
                          >
                            <item.icon className="w-[18px] h-[18px] shrink-0" />
                            <span>{i18n._(item.titleMsg)}</span>
                            {item.id === "open-output-settings" &&
                            hasOutputEffect ? (
                              <OrangeDot />
                            ) : null}
                            {renderShortcut && item.shortcutID ? (
                              <Text
                                className="font-normal"
                                tone="soft"
                                scale="xs"
                              >
                                {renderShortcut(item.shortcutID)}
                              </Text>
                            ) : null}
                          </InlineRow>
                          <Stack px="1" py="1" fitWidth>
                            <IconButton
                              data-element-id="search-action-pin-button"
                              aria-label={
                                hiddenInputActions.includes(item.id)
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
                                setHiddenInputActions(
                                  (previousHiddenInputActions) =>
                                    previousHiddenInputActions.includes(item.id)
                                      ? previousHiddenInputActions.filter(
                                          (previousHiddenInputAction) =>
                                            previousHiddenInputAction !==
                                            item.id,
                                        )
                                      : [
                                          ...previousHiddenInputActions,
                                          item.id,
                                        ],
                                );
                              }}
                              onClick={(event) => {
                                event.stopPropagation();
                              }}
                              variant="menu"
                              mutedWhenDisabled
                              slateOutline
                              rounded="lg"
                              layout="inlineCenter"
                              transition="colors"
                              outlineOffset
                            >
                              {hiddenInputActions.includes(item.id) ? (
                                <PinOutlineIcon className="w-[18px] h-[18px] shrink-0" />
                              ) : (
                                <PinFilledIcon className="w-[18px] h-[18px] shrink-0" />
                              )}
                            </IconButton>
                          </Stack>
                        </ComboboxOption>
                      ))}
                    </div>
                  ) : null}
                  {matchingNavItems?.length > 0 &&
                  matchingToggleItems?.length > 0 ? (
                    <span
                      aria-hidden="true"
                      className="border-t border-slate-200 dark:border-slate-700 my-2 block"
                    />
                  ) : null}
                  {matchingToggleItems?.length > 0 ? (
                    <div>
                      {matchingToggleItems.map((item) => (
                        <div
                          data-element-id="search-toggle-action-item"
                          data-element-key={item.id}
                          className="gap-1 flex items-center justify-between cursor-default text-slate-900 dark:text-white data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 rounded-[10px] sm:text-sm font-normal text-base active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                          key={item.id}
                        >
                          <Field className="flex-1 flex items-center flex-shrink-0 gap-x-2">
                            <Label className="px-2 py-2.5 gap-2 flex items-center text-start flex-1 text-sm font-normal antialiased">
                              <item.icon className="w-[18px] h-[18px] shrink-0" />
                              <span>{i18n._(item.titleMsg)}</span>
                              {item?.note ? (
                                <InfoCircleIcon
                                  data-tooltip-id="global"
                                  data-tooltip-content={i18n._(item.note)}
                                  aria-label={i18n._(item.note)}
                                  className="hidden sm:block w-[18px] h-[18px] text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-100"
                                />
                              ) : null}
                              {renderShortcut && item.shortcutID ? (
                                <Text
                                  className="font-normal"
                                  tone="soft"
                                  scale="xs"
                                >
                                  {renderShortcut(item.shortcutID)}
                                </Text>
                              ) : null}
                            </Label>
                            <Switch
                              checked={toggleActions[item.id].enabled}
                              onChange={toggleActions[item.id].setEnabled}
                              className={joinClassNames(
                                toggleActions[item.id].enabled
                                  ? "bg-blue-600 border-transparent"
                                  : "bg-slate-100 border-slate-400 dark:bg-slate-950 dark:border-slate-600",
                                "focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 h-6 w-10 group cursor-pointer relative inline-flex items-center flex-shrink-0 rounded-full border transition-all duration-200 ease-in-out",
                              )}
                              data-element-id={
                                toggleActions[item.id].enabled
                                  ? "plugins-switch-enabled"
                                  : "plugins-switch-disabled"
                              }
                            >
                              <ScreenReaderText>
                                {toggleActions[item.id].enabled
                                  ? CoreI18n._({
                                      id: "cO9-2L" /* Disable */,
                                    })
                                  : CoreI18n._({
                                      id: "PaQ3df" /* Enable */,
                                    })}{" "}
                                {i18n._(item.titleMsg)}
                              </ScreenReaderText>
                              <span
                                aria-hidden="true"
                                style={{
                                  transform: toggleActions[item.id].enabled
                                    ? "translateX(19px)"
                                    : "translateX(3px)",
                                }}
                                className={joinClassNames(
                                  toggleActions[item.id].enabled
                                    ? "bg-white"
                                    : "bg-slate-600 dark:bg-slate-400",
                                  "h-4 w-4 pointer-events-none inline-block transition-all transform rounded-full ring-0 duration-200 ease-in-out",
                                )}
                              />
                            </Switch>
                          </Field>
                          <Stack px="1" py="1" fitWidth>
                            <IconButton
                              data-element-id="search-toggle-action-pin-button"
                              aria-label={
                                hiddenInputActions.includes(item.id)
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
                                setHiddenInputActions(
                                  (previousHiddenInputActions) =>
                                    previousHiddenInputActions.includes(item.id)
                                      ? previousHiddenInputActions.filter(
                                          (previousHiddenInputAction) =>
                                            previousHiddenInputAction !==
                                            item.id,
                                        )
                                      : [
                                          ...previousHiddenInputActions,
                                          item.id,
                                        ],
                                );
                              }}
                              onClick={(event) => {
                                event.stopPropagation();
                              }}
                              variant="menu"
                              mutedWhenDisabled
                              slateOutline
                              rounded="lg"
                              layout="inlineCenter"
                              transition="colors"
                              outlineOffset
                              className="w-fit"
                            >
                              {hiddenInputActions.includes(item.id) ? (
                                <PinOutlineIcon className="w-[18px] h-[18px] shrink-0" />
                              ) : (
                                <PinFilledIcon className="w-[18px] h-[18px] shrink-0" />
                              )}
                            </IconButton>
                          </Stack>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </>
              )}
            </ComboboxOptions>
          </Stack>
          {showFooter && (
            <Stack
              hidden
              className="md:flex"
              mt="4"
              textSize="xs"
              align="center"
              padding="4"
              spaceX="4"
              borderTop
              extraClassName="border-gray-300 dark:border-gray-700"
            >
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
                      0: activeOption?.prompt
                        ? CoreI18n._({
                            id: "1Il5lG" /* fill */,
                          })
                        : activeOption?.instruction
                          ? CoreI18n._({
                              id: "jDO-4L" /* start a new chat */,
                            })
                          : activeOption?.preview
                            ? CoreI18n._({
                                id: "DzE6FV" /* go to chat */,
                              })
                            : CoreI18n._({
                                id: "sCn6kt" /* select */,
                              }),
                    }}
                  />
                </span>
              </Stack>
            </Stack>
          )}
        </Column>
      )}
    </Combobox>
  );
}
