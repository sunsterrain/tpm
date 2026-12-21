import { InfoCircleIcon } from "../../icons/InfoCircleIcon.jsx";
import { PinFilledIcon } from "../../icons/PinFilledIcon.jsx";
import { PinOutlineIcon } from "../../icons/PinOutlineIcon.jsx";
import { DescriptionActiveView } from "../../ChatPage.jsx";
import { SearchIcon } from "../../icons/ClockSearchAndUtilityIcons.jsx";
import { isChatFeatureEnabled, joinClassNames } from "../../ChatUtilities.jsx";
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
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack1, Stack4 } from "../../components/layout/Stack.jsx";
import { StickyListHeader } from "../../components/surfaces/Lists.jsx";
import { OrangeDot } from "../../components/surfaces/Dots.jsx";
import { SearchActionPinButton } from "../../components/buttons/SearchActionPinButton.jsx";
import { SearchToggleActionItem } from "../../components/layout/SearchToggleActionItem.jsx";
import { ScreenReaderOnly } from "../../components/text/Text.jsx";
import { SearchToggleActionPinButton } from "../../components/buttons/SearchToggleActionPinButton.jsx";
import { KeyboardKey } from "../../components/surfaces/Cards.jsx";
export function renderSearchInput({
  G: G10,
  onSelected,
  N: N10,
  C: C10,
  k: callback,
  chatFeatures,
  S: S10,
  z: value,
  q: value2,
  R: R10,
  W: W10,
  i18n,
  hasOutputEffect,
  renderShortcut,
  hiddenInputActions,
  setHiddenInputActions,
  H: H10,
  toggleActions,
  showFooter,
}) {
  return (
    <Combobox
      onChange={(event) => {
        if (event) {
          G10();
          setTimeout(() => {
            onSelected(event, N10);
          }, 10);
          C10("");
          event?.isFromOrg &&
            ["prompt"].includes(event.type) &&
            callback({
              promptID: event.id,
            });
        }
      }}
    >
      {({ activeOption }) => (
        <div className="flex flex-col gap-2 max-h-[calc(100vh-200px)]">
          {isChatFeatureEnabled("commandK", chatFeatures) ? (
            <div className="flex-shrink-0 antialiased rounded-xl relative h-11 flex items-center">
              <ComboboxInput
                data-element-id="search-input"
                className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 ps-10 pe-2 focus:ring-blue-600 focus:ring-2 grow w-full h-full border-none rounded-xl"
                type="search"
                onChange={(event) => {
                  C10(event.target.value);
                }}
                placeholder={CoreI18n._({
                  id: "sAePxr",
                })}
                onKeyDownCapture={(event) => {
                  "Escape" === event.key && G10();
                  "Backspace" === event.key &&
                    0 === N10.length &&
                    G10({
                      reset: true,
                    });
                }}
                ref={S10}
              />
              <SearchIcon className="h-5 w-5 absolute start-2.5 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-400" />
            </div>
          ) : null}
          <div className="overflow-y-auto custom-scrollbar">
            <ComboboxOptions
              data-element-id="search-results-list"
              as="div"
              static={true}
              className="w-full text-base focus:outline-none sm:text-sm"
            >
              {N10.length >= 1 ? (
                <div className="h-[300px] mt-2">
                  {N10.length < 2 ? (
                    <p className="text-center text-slate-500 dark:text-slate-400">
                      <Trans id="4elSI1" />
                    </p>
                  ) : value.filteredChats?.length ||
                    value2.prompts?.length ||
                    value2.characters?.length ||
                    R10.length ? (
                    <Stack4>
                      {R10.length > 0 && (
                        <div>
                          <StickyListHeader>
                            <Trans id="__nm2_" />
                          </StickyListHeader>
                          <Stack1>
                            {R10.map((item) => (
                              <div key={item.id}>
                                <ComboboxOption
                                  data-element-id="search-model-option"
                                  data-element-key={item.id}
                                  as="div"
                                  className="cursor-default text-slate-900 dark:text-white data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 rounded-[10px] px-2 py-2.5 sm:text-sm font-normal text-base gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                                  value={item}
                                >
                                  <DescriptionActiveView
                                    title={CoreI18n._({
                                      id: "1-P9RR",
                                      values: {
                                        0: item.title,
                                      },
                                    })}
                                  />
                                </ComboboxOption>
                              </div>
                            ))}
                          </Stack1>
                        </div>
                      )}
                      {value2.prompts?.length > 0 && (
                        <div>
                          <StickyListHeader>
                            <Trans id="Qmr3jO" />
                          </StickyListHeader>
                          <Stack1>
                            {value2.prompts.map((prompt) => (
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
                                  <DescriptionActiveView
                                    title={
                                      value2.highlighted[prompt.id]?.title ||
                                      prompt.title
                                    }
                                    description={
                                      value2.highlighted[prompt.id]
                                        ?.description ||
                                      prompt.description?.substring(0, 50)
                                    }
                                  />
                                </ComboboxOption>
                              </div>
                            ))}
                          </Stack1>
                        </div>
                      )}
                      {value2.characters?.length > 0 && (
                        <div>
                          <StickyListHeader>
                            <Trans id="uHkL3b" />
                          </StickyListHeader>
                          <Stack1>
                            {value2.characters.map((character) => (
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
                                  <DescriptionActiveView
                                    title={
                                      value2.highlighted[character.id]?.title ||
                                      character.title
                                    }
                                    description={
                                      value2.highlighted[character.id]
                                        ?.description ||
                                      character.description?.substring(0, 50)
                                    }
                                  />
                                </ComboboxOption>
                              </div>
                            ))}
                          </Stack1>
                        </div>
                      )}
                      {value.filteredChats?.length > 0 && (
                        <div>
                          <StickyListHeader>
                            <Trans id="8Q-lLG" />
                          </StickyListHeader>
                          <Stack1>
                            {value.filteredChats.map((filteredChat) => (
                              <div key={filteredChat.id}>
                                <ComboboxOption
                                  data-element-id="search-chat-option"
                                  data-element-key={filteredChat.id}
                                  as="div"
                                  className="cursor-default text-slate-900 dark:text-white data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 rounded-[10px] px-2 py-2.5 sm:text-sm font-normal text-base gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                                  value={filteredChat}
                                >
                                  <DescriptionActiveView
                                    title={
                                      value.highlighted[filteredChat.id]
                                        ?.title ||
                                      filteredChat.title ||
                                      CoreI18n._({
                                        id: "q2-WzE",
                                      })
                                    }
                                    description={
                                      value.highlighted[filteredChat.id]
                                        ?.preview ||
                                      filteredChat.preview?.substring(0, 50)
                                    }
                                  />
                                </ComboboxOption>
                              </div>
                            ))}
                          </Stack1>
                        </div>
                      )}
                    </Stack4>
                  ) : (
                    <p className="text-center text-slate-500 dark:text-slate-400">
                      <Trans id="ow3fug" />
                    </p>
                  )}
                </div>
              ) : null}
              {N10.length >= 1 ? null : (
                <ReactJsxRuntime.Fragment>
                  {W10?.length > 0 ? (
                    <div>
                      {W10.map((item) => (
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
                          <span className="px-2 py-2.5 gap-2 flex items-center text-start flex-1 text-sm font-normal antialiased">
                            <item.icon className="w-[18px] h-[18px] shrink-0" />
                            <span>{i18n._(item.titleMsg)}</span>
                            {"open-output-settings" === item.id &&
                            hasOutputEffect ? (
                              <OrangeDot />
                            ) : null}
                            {renderShortcut && item.shortcutID ? (
                              <span className="font-normal text-slate-500 dark:text-slate-400 text-xs">
                                {renderShortcut(item.shortcutID)}
                              </span>
                            ) : null}
                          </span>
                          <div className="px-1 py-1 w-fit">
                            <SearchActionPinButton
                              aria-label={
                                hiddenInputActions.includes(item.id)
                                  ? CoreI18n._({
                                      id: "aujoz6",
                                    })
                                  : CoreI18n._({
                                      id: "paxBjh",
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
                            >
                              {hiddenInputActions.includes(item.id) ? (
                                <PinOutlineIcon className="w-[18px] h-[18px] shrink-0" />
                              ) : (
                                <PinFilledIcon className="w-[18px] h-[18px] shrink-0" />
                              )}
                            </SearchActionPinButton>
                          </div>
                        </ComboboxOption>
                      ))}
                    </div>
                  ) : null}
                  {W10?.length > 0 && H10?.length > 0 ? (
                    <span
                      aria-hidden="true"
                      className="border-t border-slate-200 dark:border-slate-700 my-2 block"
                    />
                  ) : null}
                  {H10?.length > 0 ? (
                    <div>
                      {H10.map((item) => (
                        <SearchToggleActionItem
                          data-element-key={item.id}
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
                                <span className="font-normal text-slate-500 dark:text-slate-400 text-xs">
                                  {renderShortcut(item.shortcutID)}
                                </span>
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
                              <ScreenReaderOnly>
                                {toggleActions[item.id].enabled
                                  ? CoreI18n._({
                                      id: "cO9-2L",
                                    })
                                  : CoreI18n._({
                                      id: "PaQ3df",
                                    })}{" "}
                                {i18n._(item.titleMsg)}
                              </ScreenReaderOnly>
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
                          <div className="px-1 py-1 w-fit">
                            <SearchToggleActionPinButton
                              aria-label={
                                hiddenInputActions.includes(item.id)
                                  ? CoreI18n._({
                                      id: "aujoz6",
                                    })
                                  : CoreI18n._({
                                      id: "paxBjh",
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
                            >
                              {hiddenInputActions.includes(item.id) ? (
                                <PinOutlineIcon className="w-[18px] h-[18px] shrink-0" />
                              ) : (
                                <PinFilledIcon className="w-[18px] h-[18px] shrink-0" />
                              )}
                            </SearchToggleActionPinButton>
                          </div>
                        </SearchToggleActionItem>
                      ))}
                    </div>
                  ) : null}
                </ReactJsxRuntime.Fragment>
              )}
            </ComboboxOptions>
          </div>
          {showFooter && (
            <div className="hidden md:flex mt-4 text-xs items-center p-4 space-x-4 border-t border-gray-300 dark:border-gray-700">
              <div className="space-x-1">
                <KeyboardKey>Esc</KeyboardKey>
                <span>
                  <Trans id="UbVgIu" />
                </span>
              </div>
              <div className="space-x-1">
                <KeyboardKey>⬆</KeyboardKey>
                <KeyboardKey>⬇</KeyboardKey>
                <span>
                  <Trans id="S0fQBK" />
                </span>
              </div>
              <div className="space-x-1">
                <KeyboardKey>Enter</KeyboardKey>
                <span>
                  <Trans
                    id="3fpIq1"
                    values={{
                      0: activeOption?.prompt
                        ? CoreI18n._({
                            id: "1Il5lG",
                          })
                        : activeOption?.instruction
                          ? CoreI18n._({
                              id: "jDO-4L",
                            })
                          : activeOption?.preview
                            ? CoreI18n._({
                                id: "DzE6FV",
                              })
                            : CoreI18n._({
                                id: "sCn6kt",
                              }),
                    }}
                  />
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </Combobox>
  );
}
