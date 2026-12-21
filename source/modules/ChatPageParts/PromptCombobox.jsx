import { EyeIcon } from "../icons/EyeIcon.jsx";
import { usePromptSettings } from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { SearchIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { SyncResponseParser } from "../state/SyncResponseParser.jsx";
import { OrganizationUsageMetricsHook } from "../account/OrganizationUsageMetricsHook.jsx";
import {
  Combobox,
  ComboboxInput,
  ComboboxOptions,
  ComboboxOption,
} from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function PromptCombobox({ onApply, orgPrompts, onEscape, onPreview }) {
  let n = OrganizationUsageMetricsHook(),
    [i, r] = SyncResponseParser(null),
    { user, loading } = useHostedUser(),
    { chatFeatures } = useChatRuntimeContext().serverHostConfig,
    [promptSettings, setPromptSettings] = usePromptSettings({}),
    [m, x] = React.useState(""),
    p = useDebouncedValue(m, 10),
    b = React.useRef(null),
    j = React.useMemo(
      () =>
        i
          ? [
              ...(orgPrompts || []).map((e) => ({
                ...e,
                isOrgPrompt: true,
                favoritedAt: promptSettings[e.id]?.favoritedAt,
                lastUsedAt: promptSettings[e.id]?.lastUsedAt,
              })),
              ...i,
            ].sort((e, t) => {
              let s = e.lastUsedAt || e.createdAt || 0;
              return (t.lastUsedAt || t.createdAt || 0) - s;
            })
          : [],
      [i, orgPrompts, promptSettings],
    ),
    v = React.useMemo(
      () =>
        p
          ? j.filter(
              (e) =>
                e.title.toLowerCase().includes(p.toLowerCase()) ||
                (e.description || "").toLowerCase().includes(p.toLowerCase()),
            )
          : j,
      [p, j],
    ),
    w =
      React.useMemo(
        () => !!chatFeatures?.systemPromptsForOnlyMembers,
        [chatFeatures?.systemPromptsForOnlyMembers],
      ) &&
      ((user && user?.externalUserID === "anonymous") || !user);
  function y({ reset } = {}) {
    x("");
    onEscape &&
      onEscape({
        reset,
      });
  }
  return (
    <Combobox
      onChange={(t) => {
        if (t) {
          t?.isOrgPrompt
            ? setPromptSettings({
                ...promptSettings,
                [t.id]: {
                  ...(promptSettings[t.id] || {}),
                  lastUsedAt: Date.now(),
                },
              })
            : r(
                i.map((e) => {
                  e.id === t.id && (e.lastUsedAt = Date.now());
                  return e;
                }),
              );
          onApply(t);
          t.isOrgPrompt &&
            n({
              promptID: t.id,
            });
          y();
          x("");
        }
      }}
    >
      <div className="antialiased flex flex-col gap-2">
        {w ? (
          <p className="text-center text-red-600 dark:text-red-500 py-4">
            <Trans id="m1DS6L" />
          </p>
        ) : j?.length < 1 ? (
          <p className="text-sm text-center text-slate-600 dark:text-slate-400 p-4">
            <Trans id="10ZdnN" />
          </p>
        ) : (
          <ReactJsxRuntime.Fragment>
            <div className="w-full inline-flex items-center relative h-[44px]">
              <ComboboxInput
                data-element-id="prompt-library-combobox-search-input"
                className="ps-9 border-none w-full h-full focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-slate-950 rounded-xl p-2 text-slate-900 dark:text-white dark:placeholder:text-slate-400 placeholder:text-slate-600 text-base font-normal leading-normal"
                type="search"
                autoFocus={true}
                onChange={(e) => {
                  x(e.target.value);
                }}
                placeholder={i18n._({
                  id: "z-mgCt",
                })}
                onKeyDownCapture={(e) => {
                  "Escape" === e.key && y();
                  "Backspace" === e.key &&
                    0 === m.length &&
                    y({
                      reset: true,
                    });
                }}
                ref={b}
              />
              <SearchIcon
                className="dark:text-slate-400 text-slate-600 absolute self-center start-2 h-5 w-5 shrink-0"
                aria-hidden="true"
              />
            </div>
            <div className="custom-scrollbar h-48 overflow-auto">
              <ComboboxOptions
                data-element-id="prompt-library-combobox-list"
                as="div"
                static={true}
                className="w-full py-1 text-base focus:outline-none sm:text-sm"
              >
                {w ? (
                  <p className="text-center text-red-600 dark:text-red-500">
                    <Trans id="m1DS6L" />
                  </p>
                ) : null}
                {w ? null : m.length > 0 && 0 === v.length ? (
                  <div className="text-center text-slate-600 dark:text-slate-400 p-4">
                    <Trans id="KaEIDi" />
                  </div>
                ) : (
                  <div>
                    {v.map((e) => (
                      <ComboboxOption
                        data-element-id="prompt-library-combobox-item"
                        data-element-key={e.id}
                        as="div"
                        className={({ focus }) =>
                          joinClassNames(
                            "cursor-default select-none rounded-xl",
                            focus &&
                              "bg-slate-900/10 transition-colors dark:bg-white/20",
                          )
                        }
                        value={e}
                        key={e.id}
                      >
                        <div className="group flex items-center justify-between gap-2">
                          <div className="p-2 truncate flex items-center justify-start text-start gap-2">
                            <div className="text-slate-900 dark:text-white text-base font-normal leading-normal flex-shrink-0 truncate w-fit">
                              {e.title}
                            </div>
                            <div className="text-xs text-slate-600 dark:text-slate-400 font-normal truncate w-full">
                              {e.description}
                            </div>
                          </div>
                          <div className="group-hover:opacity-100 opacity-100 sm:opacity-0 p-1">
                            <button
                              data-element-id="prompt-library-combobox-preview-button"
                              data-element-key={e.id}
                              onClick={(t) => {
                                t.stopPropagation();
                                onPreview(e);
                              }}
                              onPointerDown={(e) => {
                                e.preventDefault();
                              }}
                              className="text-xs antialiased p-2 gap-1.5 text-center transition-colors dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 text-slate-900 dark:text-white rounded-lg inline-flex justify-center items-center"
                            >
                              <EyeIcon className="w-4 h-4 shrink-0" />
                              <Trans id="rdUucN" />
                            </button>
                          </div>
                        </div>
                      </ComboboxOption>
                    ))}
                  </div>
                )}
              </ComboboxOptions>
            </div>
          </ReactJsxRuntime.Fragment>
        )}
      </div>
    </Combobox>
  );
}
