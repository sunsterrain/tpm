import * as React from "react";
import { UserCharactersHookApi, InteractionHooksApi, ChatRuntimeContextApi, ChatUtilitiesApi, HeadlessuiReact2, Locale, ClockSearchAndUtilityIconsSection1, ResolvedImageAndCharacterAvatarApi, Translation } from "../ChatPage.jsx";
export function AgentCombobox({
  onEscape,
  onSelected,
  systemCharacters
}) {
  let [a, n] = (0, React.useState)(""),
    [i, r] = (0, UserCharactersHookApi.f)(null),
    l = (0, React.useRef)(),
    o = (0, InteractionHooksApi.k)(a, 10),
    {
      chatFeatures
    } = (0, ChatRuntimeContextApi.s)().serverHostConfig,
    c = (0, React.useMemo)(() => (0, ChatUtilitiesApi.isChatFeatureEnabled)("defaultCharacters", chatFeatures) ? i || [] : (i || []).filter(e => "system" !== e.type), [chatFeatures, i]),
    u = (0, React.useMemo)(() => [...c, ...(systemCharacters || []).map(e => ({
      ...e,
      isFromOrg: true
    }))], [c, systemCharacters]),
    m = (0, React.useMemo)(() => o ? u.filter(e => e.title.toLowerCase().includes(o.toLowerCase()) || (e.description || "").toLowerCase().includes(o.toLowerCase())) : u, [o, u]),
    x = (0, React.useMemo)(() => ({
      characters: [...m].sort((e, t) => e.lastUsedAt && t.lastUsedAt ? new Date(t.lastUsedAt) - new Date(e.lastUsedAt) : e.pinned && !t.pinned ? -1 : t.pinned && !e.pinned ? 1 : 0).slice(0, 100),
      hiddenCount: m.length - 100
    }), [m]);
  function p({
    reset
  } = {}) {
    n(""), onEscape && onEscape({
      reset
    });
  }
  return (0, React.useEffect)(() => {
    l.current?.focus();
  }, []), <HeadlessuiReact2.x onChange={e => {
    e && (p(), onSelected(e, a), setTimeout(() => {
      r(t => t.map(t => t.id !== e.id ? t : {
        ...t,
        lastUsedAt: new Date()
      }));
    }, 1e3), n(""));
  }}>
        {({
      activeOption
    }) => <div className={"antialiased flex flex-col gap-2"}>
            {[<div className={"w-full inline-flex items-center relative h-[44px]"}>
                {[<HeadlessuiReact2.c data-element-id={"agents-combobox-search-input"} className={"ps-9 border-none w-full h-full focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-slate-950 rounded-xl p-2 text-slate-900 dark:text-white dark:placeholder:text-slate-400 placeholder:text-slate-600 text-base font-normal leading-normal"} type={"search"} onChange={e => {
          n(e.target.value);
        }} placeholder={Locale.f._({
          id: "4IdIIf"
        })} onKeyDownCapture={e => {
          "Escape" === e.key && p(), "Backspace" === e.key && 0 === a.length && p({
            reset: true
          });
        }} ref={l} />, <ClockSearchAndUtilityIconsSection1.f className={"dark:text-slate-400 text-slate-600 absolute self-center start-2 h-5 w-5 shrink-0"} aria-hidden={"true"} />]}
              </div>, <div className={"custom-scrollbar h-48 overflow-auto"}>
                {<HeadlessuiReact2.W data-element-id={"agents-combobox-list"} as={"div"} static={true} className={"w-full py-1 text-base focus:outline-none sm:text-sm"}>
                    {<div>
                        {[x.characters.map(e => <HeadlessuiReact2.a data-element-id={"agents-combobox-item"} data-element-key={e.id} as={"div"} className={({
              focus
            }) => function (...e) {
              return e.filter(Boolean).join(" ");
            }("p-2 cursor-default select-none rounded-xl", focus && "bg-slate-900/10 transition-colors dark:bg-white/20")} value={e} key={e.id}>
                              {<div className={"flex items-center justify-start text-start gap-2"}>
                                  {[<ResolvedImageAndCharacterAvatarApi.f size={"rounded-small"} character={e} />, <div className={"text-slate-900 dark:text-white text-base font-normal leading-normal flex-shrink-0 truncate w-fit"}>
                                      {e.title}
                                    </div>, <div className={"text-xs text-slate-600 dark:text-slate-400 font-normal truncate w-full"}>
                                      {e.description}
                                    </div>]}
                                </div>}
                            </HeadlessuiReact2.a>), 0 === m.length ? <div className={"text-center text-slate-600 dark:text-slate-400"}>
                              {<Translation.O id={"2Pl7Xj"} />}
                            </div> : null, x.hiddenCount > 0 ? <div className={"text-center text-slate-600 dark:text-slate-400"}>
                              {Locale.f._({
                id: "yN4Oln",
                values: {
                  0: x.hiddenCount
                }
              })}
                            </div> : null]}
                      </div>}
                  </HeadlessuiReact2.W>}
              </div>]}
          </div>}
      </HeadlessuiReact2.x>;
}
