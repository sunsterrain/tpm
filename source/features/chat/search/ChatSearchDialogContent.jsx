import { TitleWithDescription } from "../../../shared/ui/TitleWithDescription.jsx";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { Combobox, Switch } from "@headlessui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.jsx";
import { OrangeDot } from "../../../shared/ui/common/OrangeDot.jsx";
import { KeyboardKey } from "../../../shared/ui/common/KeyboardKey.jsx";
import { ResultGroup } from "../../../shared/ui/blocks/ResultGroup.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { OptionList } from "../../../shared/ui/OptionList.jsx";
import { HoverInfoIcon } from "../../../shared/ui/icons/HoverInfoIcon.jsx";
import { PinActionButton } from "../../../shared/ui/icons/PinActionButton.jsx";
import { PinnedIcon } from "../../../shared/ui/icons/PinnedIcon.jsx";
import { SearchBarFrame } from "../../../shared/ui/layout/SearchBarFrame.jsx";
import { SearchFieldIcon } from "../../../shared/ui/icons/SearchFieldIcon.jsx";
import { SearchResultOption } from "../../../shared/ui/menus/SearchResultOption.jsx";
import { ToggleKnob } from "../../../shared/ui/text/ToggleKnob.jsx";
import { UnpinnedIcon } from "../../../shared/ui/icons/UnpinnedIcon.jsx";
import {
  DisableField,
  EscSection,
  SearchActionItemIdOption,
  SearchActionLabel,
  SearchInputComboboxField,
  SearchResultDivider,
  SearchResultRow,
  SearchToggleActionItem,
} from "./ChatSearchDialogContentElements.jsx";

export function ChatSearchDialogContent({
  closeSearch,
  onSelected,
  searchText,
  setText,
  recordPromptUse,
  chatFeatures,
  comboboxInputRef,
  value: chatResults,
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
            <SearchBarFrame shrinkNone>
              <SearchInputComboboxField
                data-element-id="search-input"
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
                              <SearchResultOption
                                data-element-id="search-model-option"
                                data-element-key={item.id}
                                as="div"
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
                              </SearchResultOption>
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
                              <SearchResultOption
                                data-element-id="search-prompt-option"
                                data-element-key={prompt.id}
                                as="div"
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
                              </SearchResultOption>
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
                              <SearchResultOption
                                data-element-id="search-agent-option"
                                data-element-key={character.id}
                                as="div"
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
                              </SearchResultOption>
                            </div>
                          ))}
                        </ResultGroup>
                      )}
                      {chatResults.filteredChats?.length > 0 && (
                        <ResultGroup title={<Trans id="8Q-lLG" /* Chats */ />}>
                          {chatResults.filteredChats.map((chat) => (
                            <div key={chat.id}>
                              <SearchResultOption
                                data-element-id="search-chat-option"
                                data-element-key={chat.id}
                                as="div"
                                value={chat}
                              >
                                <TitleWithDescription
                                  title={
                                    chatResults.highlighted[chat.id]?.title ||
                                    chat.title ||
                                    CoreI18n._({
                                      id: "q2-WzE" /* New Chat */,
                                    })
                                  }
                                  description={
                                    chatResults.highlighted[chat.id]?.preview ||
                                    chat.preview?.substring(0, 50)
                                  }
                                />
                              </SearchResultOption>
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
                      {matchingNavItems.map((navItem) => (
                        <SearchActionItemIdOption
                          data-element-key={navItem.id}
                          data-element-id={`search-action-${navItem.id}`}
                          as="div"
                          value={{
                            action: navItem.id,
                          }}
                          key={navItem.id}
                        >
                          <SearchResultRow>
                            <navItem.icon className="w-[18px] h-[18px] shrink-0" />
                            <span>{i18n._(navItem.titleMsg)}</span>
                            {navItem.id === "open-output-settings" &&
                            hasOutputEffect ? (
                              <OrangeDot />
                            ) : null}
                            {renderShortcut && navItem.shortcutID ? (
                              <Text weight="normal" tone="soft" scale="xs">
                                {renderShortcut(navItem.shortcutID)}
                              </Text>
                            ) : null}
                          </SearchResultRow>
                          <Stack px="1" py="1" fitWidth>
                            <PinActionButton
                              data-element-id="search-action-pin-button"
                              aria-label={
                                hiddenInputActions.includes(navItem.id)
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
                                    previousHiddenInputActions.includes(
                                      navItem.id,
                                    )
                                      ? previousHiddenInputActions.filter(
                                          (previousHiddenInputAction) =>
                                            previousHiddenInputAction !==
                                            navItem.id,
                                        )
                                      : [
                                          ...previousHiddenInputActions,
                                          navItem.id,
                                        ],
                                );
                              }}
                              onClick={(event) => {
                                event.stopPropagation();
                              }}
                            >
                              {hiddenInputActions.includes(navItem.id) ? (
                                <UnpinnedIcon />
                              ) : (
                                <PinnedIcon />
                              )}
                            </PinActionButton>
                          </Stack>
                        </SearchActionItemIdOption>
                      ))}
                    </div>
                  ) : null}
                  {matchingNavItems?.length > 0 &&
                  matchingToggleItems?.length > 0 ? (
                    <SearchResultDivider aria-hidden="true" />
                  ) : null}
                  {matchingToggleItems?.length > 0 ? (
                    <div>
                      {matchingToggleItems.map((toggleItem) => (
                        <SearchToggleActionItem
                          data-element-id="search-toggle-action-item"
                          data-element-key={toggleItem.id}
                          key={toggleItem.id}
                        >
                          <DisableField>
                            <SearchActionLabel>
                              <toggleItem.icon className="w-[18px] h-[18px] shrink-0" />
                              <span>{i18n._(toggleItem.titleMsg)}</span>
                              {toggleItem?.note ? (
                                <HoverInfoIcon
                                  data-tooltip-id="global"
                                  data-tooltip-content={i18n._(toggleItem.note)}
                                  aria-label={i18n._(toggleItem.note)}
                                />
                              ) : null}
                              {renderShortcut && toggleItem.shortcutID ? (
                                <Text weight="normal" tone="soft" scale="xs">
                                  {renderShortcut(toggleItem.shortcutID)}
                                </Text>
                              ) : null}
                            </SearchActionLabel>
                            <Switch
                              checked={toggleActions[toggleItem.id].enabled}
                              onChange={toggleActions[toggleItem.id].setEnabled}
                              className={joinClassNames(
                                toggleActions[toggleItem.id].enabled
                                  ? "bg-blue-600 border-transparent"
                                  : "bg-slate-100 border-slate-400 dark:bg-slate-950 dark:border-slate-600",
                                "focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 h-6 w-10 group cursor-pointer relative inline-flex items-center flex-shrink-0 rounded-full border transition-all duration-200 ease-in-out",
                              )}
                              data-element-id={
                                toggleActions[toggleItem.id].enabled
                                  ? "plugins-switch-enabled"
                                  : "plugins-switch-disabled"
                              }
                            >
                              <ScreenReaderText>
                                {toggleActions[toggleItem.id].enabled
                                  ? CoreI18n._({
                                      id: "cO9-2L" /* Disable */,
                                    })
                                  : CoreI18n._({
                                      id: "PaQ3df" /* Enable */,
                                    })}{" "}
                                {i18n._(toggleItem.titleMsg)}
                              </ScreenReaderText>
                              <ToggleKnob
                                aria-hidden="true"
                                style={{
                                  transform: toggleActions[toggleItem.id]
                                    .enabled
                                    ? "translateX(19px)"
                                    : "translateX(3px)",
                                }}
                                box="4"
                                className={joinClassNames(
                                  "transform ring-0 duration-200 ease-in-out",
                                  toggleActions[toggleItem.id].enabled
                                    ? "bg-white"
                                    : "bg-slate-600 dark:bg-slate-400",
                                )}
                              />
                            </Switch>
                          </DisableField>
                          <Stack px="1" py="1" fitWidth>
                            <PinActionButton
                              data-element-id="search-toggle-action-pin-button"
                              aria-label={
                                hiddenInputActions.includes(toggleItem.id)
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
                                    previousHiddenInputActions.includes(
                                      toggleItem.id,
                                    )
                                      ? previousHiddenInputActions.filter(
                                          (previousHiddenInputAction) =>
                                            previousHiddenInputAction !==
                                            toggleItem.id,
                                        )
                                      : [
                                          ...previousHiddenInputActions,
                                          toggleItem.id,
                                        ],
                                );
                              }}
                              onClick={(event) => {
                                event.stopPropagation();
                              }}
                              w="fit"
                            >
                              {hiddenInputActions.includes(toggleItem.id) ? (
                                <UnpinnedIcon />
                              ) : (
                                <PinnedIcon />
                              )}
                            </PinActionButton>
                          </Stack>
                        </SearchToggleActionItem>
                      ))}
                    </div>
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
            </EscSection>
          )}
        </Column>
      )}
    </Combobox>
  );
}
