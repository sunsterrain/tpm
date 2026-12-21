import * as React from "react";
import "../ChatPage.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { SearchIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { isChatFeatureEnabled } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import { UserCharactersHook } from "../agents/UserCharactersHook.jsx";
import {
  Combobox,
  ComboboxInput,
  ComboboxOptions,
  ComboboxOption,
} from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
export function AgentCombobox({ onEscape, onSelected, systemCharacters }) {
  let [a, n] = React.useState(""),
    [i, r] = UserCharactersHook(null),
    l = React.useRef(),
    o = useDebouncedValue(a, 10),
    { chatFeatures } = useChatRuntimeContext().serverHostConfig,
    c = React.useMemo(
      () =>
        isChatFeatureEnabled("defaultCharacters", chatFeatures)
          ? i || []
          : (i || []).filter((e) => "system" !== e.type),
      [chatFeatures, i],
    ),
    u = React.useMemo(
      () => [
        ...c,
        ...(systemCharacters || []).map((e) => ({
          ...e,
          isFromOrg: true,
        })),
      ],
      [c, systemCharacters],
    ),
    m = React.useMemo(
      () =>
        o
          ? u.filter(
              (e) =>
                e.title.toLowerCase().includes(o.toLowerCase()) ||
                (e.description || "").toLowerCase().includes(o.toLowerCase()),
            )
          : u,
      [o, u],
    ),
    x = React.useMemo(
      () => ({
        characters: [...m]
          .sort((e, t) =>
            e.lastUsedAt && t.lastUsedAt
              ? new Date(t.lastUsedAt) - new Date(e.lastUsedAt)
              : e.pinned && !t.pinned
                ? -1
                : t.pinned && !e.pinned
                  ? 1
                  : 0,
          )
          .slice(0, 100),
        hiddenCount: m.length - 100,
      }),
      [m],
    );
  function p({ reset } = {}) {
    n("");
    onEscape &&
      onEscape({
        reset,
      });
  }
  React.useEffect(() => {
    l.current?.focus();
  }, []);
  return (
    <Combobox
      onChange={(e) => {
        if (e) {
          p();
          onSelected(e, a);
          setTimeout(() => {
            r((t) =>
              t.map((t) =>
                t.id !== e.id
                  ? t
                  : {
                      ...t,
                      lastUsedAt: new Date(),
                    },
              ),
            );
          }, 1e3);
          n("");
        }
      }}
    >
      {({ activeOption }) => (
        <div className="antialiased flex flex-col gap-2">
          <div className="w-full inline-flex items-center relative h-[44px]">
            <ComboboxInput
              data-element-id="agents-combobox-search-input"
              className="ps-9 border-none w-full h-full focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-slate-950 rounded-xl p-2 text-slate-900 dark:text-white dark:placeholder:text-slate-400 placeholder:text-slate-600 text-base font-normal leading-normal"
              type="search"
              onChange={(e) => {
                n(e.target.value);
              }}
              placeholder={i18n._({
                id: "4IdIIf",
              })}
              onKeyDownCapture={(e) => {
                "Escape" === e.key && p();
                "Backspace" === e.key &&
                  0 === a.length &&
                  p({
                    reset: true,
                  });
              }}
              ref={l}
            />
            <SearchIcon
              className="dark:text-slate-400 text-slate-600 absolute self-center start-2 h-5 w-5 shrink-0"
              aria-hidden="true"
            />
          </div>
          <div className="custom-scrollbar h-48 overflow-auto">
            <ComboboxOptions
              data-element-id="agents-combobox-list"
              as="div"
              static={true}
              className="w-full py-1 text-base focus:outline-none sm:text-sm"
            >
              <div>
                {x.characters.map((e) => (
                  <ComboboxOption
                    data-element-id="agents-combobox-item"
                    data-element-key={e.id}
                    as="div"
                    className={({ focus }) =>
                      (function (...e) {
                        return e.filter(Boolean).join(" ");
                      })(
                        "p-2 cursor-default select-none rounded-xl",
                        focus &&
                          "bg-slate-900/10 transition-colors dark:bg-white/20",
                      )
                    }
                    value={e}
                    key={e.id}
                  >
                    <div className="flex items-center justify-start text-start gap-2">
                      <ResolvedImageAndCharacterAvatar
                        size="rounded-small"
                        character={e}
                      />
                      <div className="text-slate-900 dark:text-white text-base font-normal leading-normal flex-shrink-0 truncate w-fit">
                        {e.title}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 font-normal truncate w-full">
                        {e.description}
                      </div>
                    </div>
                  </ComboboxOption>
                ))}
                {0 === m.length ? (
                  <div className="text-center text-slate-600 dark:text-slate-400">
                    <Trans id="2Pl7Xj" />
                  </div>
                ) : null}
                {x.hiddenCount > 0 ? (
                  <div className="text-center text-slate-600 dark:text-slate-400">
                    {i18n._({
                      id: "yN4Oln",
                      values: {
                        0: x.hiddenCount,
                      },
                    })}
                  </div>
                ) : null}
              </div>
            </ComboboxOptions>
          </div>
        </div>
      )}
    </Combobox>
  );
}
