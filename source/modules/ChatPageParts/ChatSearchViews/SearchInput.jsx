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
export function renderSearchInput({
  G,
  onSelected,
  N,
  C,
  k,
  chatFeatures,
  S,
  z,
  q,
  R,
  W,
  i18n,
  hasOutputEffect,
  renderShortcut,
  hiddenInputActions,
  setHiddenInputActions,
  H,
  toggleActions,
  showFooter,
}) {
  return (
    <Combobox
      onChange={(e) => {
        if (e) {
          G();
          setTimeout(() => {
            onSelected(e, N);
          }, 10);
          C("");
          e?.isFromOrg &&
            ["prompt"].includes(e.type) &&
            k({
              promptID: e.id,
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
                onChange={(e) => {
                  C(e.target.value);
                }}
                placeholder={CoreI18n._({
                  id: "sAePxr",
                })}
                onKeyDownCapture={(e) => {
                  "Escape" === e.key && G();
                  "Backspace" === e.key &&
                    0 === N.length &&
                    G({
                      reset: true,
                    });
                }}
                ref={S}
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
              {N.length >= 1 ? (
                <div className="h-[300px] mt-2">
                  {N.length < 2 ? (
                    <p className="text-center text-slate-500 dark:text-slate-400">
                      <Trans id="4elSI1" />
                    </p>
                  ) : z.filteredChats?.length ||
                    q.prompts?.length ||
                    q.characters?.length ||
                    R.length ? (
                    <div className="space-y-4">
                      {R.length > 0 && (
                        <div>
                          <p className="pb-2 sticky top-0 bg-white dark:bg-[--main-dark-popup-color] z-10 px-2 dark:text-slate-400 text-xs text-slate-500 tracking-tight font-semibold">
                            <Trans id="__nm2_" />
                          </p>
                          <div className="space-y-1">
                            {R.map((e) => (
                              <div key={e.id}>
                                <ComboboxOption
                                  data-element-id="search-model-option"
                                  data-element-key={e.id}
                                  as="div"
                                  className="cursor-default text-slate-900 dark:text-white data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 rounded-[10px] px-2 py-2.5 sm:text-sm font-normal text-base gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                                  value={e}
                                >
                                  <DescriptionActiveView
                                    title={CoreI18n._({
                                      id: "1-P9RR",
                                      values: {
                                        0: e.title,
                                      },
                                    })}
                                  />
                                </ComboboxOption>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      {q.prompts?.length > 0 && (
                        <div>
                          <p className="pb-2 sticky top-0 bg-white dark:bg-[--main-dark-popup-color] z-10 px-2 dark:text-slate-400 text-xs text-slate-500 tracking-tight font-semibold">
                            <Trans id="Qmr3jO" />
                          </p>
                          <div className="space-y-1">
                            {q.prompts.map((e) => (
                              <div key={e.id}>
                                <ComboboxOption
                                  data-element-id="search-prompt-option"
                                  data-element-key={e.id}
                                  as="div"
                                  className="cursor-default text-slate-900 dark:text-white data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 rounded-[10px] px-2 py-2.5 sm:text-sm font-normal text-base gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                                  value={{
                                    ...e,
                                    type: "prompt",
                                  }}
                                >
                                  <DescriptionActiveView
                                    title={
                                      q.highlighted[e.id]?.title || e.title
                                    }
                                    description={
                                      q.highlighted[e.id]?.description ||
                                      e.description?.substring(0, 50)
                                    }
                                  />
                                </ComboboxOption>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      {q.characters?.length > 0 && (
                        <div>
                          <p className="pb-2 sticky top-0 bg-white dark:bg-[--main-dark-popup-color] z-10 px-2 dark:text-slate-400 text-xs text-slate-500 tracking-tight font-semibold">
                            <Trans id="uHkL3b" />
                          </p>
                          <div className="space-y-1">
                            {q.characters.map((e) => (
                              <div key={e.id}>
                                <ComboboxOption
                                  data-element-id="search-agent-option"
                                  data-element-key={e.id}
                                  as="div"
                                  className="cursor-default text-slate-900 dark:text-white data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 rounded-[10px] px-2 py-2.5 sm:text-sm font-normal text-base gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                                  value={{
                                    ...e,
                                    type: "character",
                                  }}
                                >
                                  <DescriptionActiveView
                                    title={
                                      q.highlighted[e.id]?.title || e.title
                                    }
                                    description={
                                      q.highlighted[e.id]?.description ||
                                      e.description?.substring(0, 50)
                                    }
                                  />
                                </ComboboxOption>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      {z.filteredChats?.length > 0 && (
                        <div>
                          <p className="pb-2 sticky top-0 bg-white dark:bg-[--main-dark-popup-color] z-10 px-2 dark:text-slate-400 text-xs text-slate-500 tracking-tight font-semibold">
                            <Trans id="8Q-lLG" />
                          </p>
                          <div className="space-y-1">
                            {z.filteredChats.map((e) => (
                              <div key={e.id}>
                                <ComboboxOption
                                  data-element-id="search-chat-option"
                                  data-element-key={e.id}
                                  as="div"
                                  className="cursor-default text-slate-900 dark:text-white data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 rounded-[10px] px-2 py-2.5 sm:text-sm font-normal text-base gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                                  value={e}
                                >
                                  <DescriptionActiveView
                                    title={
                                      z.highlighted[e.id]?.title ||
                                      e.title ||
                                      CoreI18n._({
                                        id: "q2-WzE",
                                      })
                                    }
                                    description={
                                      z.highlighted[e.id]?.preview ||
                                      e.preview?.substring(0, 50)
                                    }
                                  />
                                </ComboboxOption>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-center text-slate-500 dark:text-slate-400">
                      <Trans id="ow3fug" />
                    </p>
                  )}
                </div>
              ) : null}
              {N.length >= 1 ? null : (
                <ReactJsxRuntime.Fragment>
                  {W?.length > 0 ? (
                    <div>
                      {W.map((e) => (
                        <ComboboxOption
                          data-element-key={e.id}
                          data-element-id={`search-action-${e.id}`}
                          as="div"
                          className="data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 w-full rounded-[10px] flex items-center justify-between sm:text-sm font-normal text-base cursor-pointer gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                          value={{
                            action: e.id,
                          }}
                          key={e.id}
                        >
                          <span className="px-2 py-2.5 gap-2 flex items-center text-start flex-1 text-sm font-normal antialiased">
                            <e.icon className="w-[18px] h-[18px] shrink-0" />
                            <span>{i18n._(e.titleMsg)}</span>
                            {"open-output-settings" === e.id &&
                            hasOutputEffect ? (
                              <span className="bg-orange-500 w-2 h-2 rounded-full inline-block" />
                            ) : null}
                            {renderShortcut && e.shortcutID ? (
                              <span className="font-normal text-slate-500 dark:text-slate-400 text-xs">
                                {renderShortcut(e.shortcutID)}
                              </span>
                            ) : null}
                          </span>
                          <div className="px-1 py-1 w-fit">
                            <button
                              data-element-id="search-action-pin-button"
                              aria-label={
                                hiddenInputActions.includes(e.id)
                                  ? CoreI18n._({
                                      id: "aujoz6",
                                    })
                                  : CoreI18n._({
                                      id: "paxBjh",
                                    })
                              }
                              onPointerDown={(t) => {
                                t.stopPropagation();
                                t.preventDefault();
                                setHiddenInputActions((t) =>
                                  t.includes(e.id)
                                    ? t.filter((t) => t !== e.id)
                                    : [...t, e.id],
                                );
                              }}
                              onClick={(e) => {
                                e.stopPropagation();
                              }}
                              className="transition-colors dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 text-slate-900 dark:text-white p-2 rounded-lg inline-flex justify-center items-center"
                            >
                              {hiddenInputActions.includes(e.id) ? (
                                <PinOutlineIcon className="w-[18px] h-[18px] shrink-0" />
                              ) : (
                                <PinFilledIcon className="w-[18px] h-[18px] shrink-0" />
                              )}
                            </button>
                          </div>
                        </ComboboxOption>
                      ))}
                    </div>
                  ) : null}
                  {W?.length > 0 && H?.length > 0 ? (
                    <span
                      aria-hidden="true"
                      className="border-t border-slate-200 dark:border-slate-700 my-2 block"
                    />
                  ) : null}
                  {H?.length > 0 ? (
                    <div>
                      {H.map((e) => (
                        <div
                          data-element-id="search-toggle-action-item"
                          data-element-key={e.id}
                          className="gap-1 flex items-center justify-between cursor-default text-slate-900 dark:text-white data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 rounded-[10px] sm:text-sm font-normal text-base active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                          key={e.id}
                        >
                          <Field className="flex-1 flex items-center flex-shrink-0 gap-x-2">
                            <Label className="px-2 py-2.5 gap-2 flex items-center text-start flex-1 text-sm font-normal antialiased">
                              <e.icon className="w-[18px] h-[18px] shrink-0" />
                              <span>{i18n._(e.titleMsg)}</span>
                              {e?.note ? (
                                <InfoCircleIcon
                                  data-tooltip-id="global"
                                  data-tooltip-content={i18n._(e.note)}
                                  aria-label={i18n._(e.note)}
                                  className="hidden sm:block w-[18px] h-[18px] text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-100"
                                />
                              ) : null}
                              {renderShortcut && e.shortcutID ? (
                                <span className="font-normal text-slate-500 dark:text-slate-400 text-xs">
                                  {renderShortcut(e.shortcutID)}
                                </span>
                              ) : null}
                            </Label>
                            <Switch
                              checked={toggleActions[e.id].enabled}
                              onChange={toggleActions[e.id].setEnabled}
                              className={joinClassNames(
                                toggleActions[e.id].enabled
                                  ? "bg-blue-600 border-transparent"
                                  : "bg-slate-100 border-slate-400 dark:bg-slate-950 dark:border-slate-600",
                                "focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 h-6 w-10 group cursor-pointer relative inline-flex items-center flex-shrink-0 rounded-full border transition-all duration-200 ease-in-out",
                              )}
                              data-element-id={
                                toggleActions[e.id].enabled
                                  ? "plugins-switch-enabled"
                                  : "plugins-switch-disabled"
                              }
                            >
                              <span className="sr-only">
                                {toggleActions[e.id].enabled
                                  ? CoreI18n._({
                                      id: "cO9-2L",
                                    })
                                  : CoreI18n._({
                                      id: "PaQ3df",
                                    })}{" "}
                                {i18n._(e.titleMsg)}
                              </span>
                              <span
                                aria-hidden="true"
                                style={{
                                  transform: toggleActions[e.id].enabled
                                    ? "translateX(19px)"
                                    : "translateX(3px)",
                                }}
                                className={joinClassNames(
                                  toggleActions[e.id].enabled
                                    ? "bg-white"
                                    : "bg-slate-600 dark:bg-slate-400",
                                  "h-4 w-4 pointer-events-none inline-block transition-all transform rounded-full ring-0 duration-200 ease-in-out",
                                )}
                              />
                            </Switch>
                          </Field>
                          <div className="px-1 py-1 w-fit">
                            <button
                              data-element-id="search-toggle-action-pin-button"
                              aria-label={
                                hiddenInputActions.includes(e.id)
                                  ? CoreI18n._({
                                      id: "aujoz6",
                                    })
                                  : CoreI18n._({
                                      id: "paxBjh",
                                    })
                              }
                              onPointerDown={(t) => {
                                t.stopPropagation();
                                t.preventDefault();
                                setHiddenInputActions((t) =>
                                  t.includes(e.id)
                                    ? t.filter((t) => t !== e.id)
                                    : [...t, e.id],
                                );
                              }}
                              onClick={(e) => {
                                e.stopPropagation();
                              }}
                              className="w-fit transition-colors dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 text-slate-900 dark:text-white p-2 rounded-lg inline-flex justify-center items-center"
                            >
                              {hiddenInputActions.includes(e.id) ? (
                                <PinOutlineIcon className="w-[18px] h-[18px] shrink-0" />
                              ) : (
                                <PinFilledIcon className="w-[18px] h-[18px] shrink-0" />
                              )}
                            </button>
                          </div>
                        </div>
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
                <kbd className="text-white rounded-md bg-gray-700 py-0.5 px-2">
                  Esc
                </kbd>
                <span>
                  <Trans id="UbVgIu" />
                </span>
              </div>
              <div className="space-x-1">
                <kbd className="text-white rounded-md bg-gray-700 py-0.5 px-2">
                  ⬆
                </kbd>
                <kbd className="text-white rounded-md bg-gray-700 py-0.5 px-2">
                  ⬇
                </kbd>
                <span>
                  <Trans id="S0fQBK" />
                </span>
              </div>
              <div className="space-x-1">
                <kbd className="text-white rounded-md bg-gray-700 py-0.5 px-2">
                  Enter
                </kbd>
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
