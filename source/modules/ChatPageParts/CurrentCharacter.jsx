import { HistoryRefreshIcon } from "../icons/HistoryRefreshIcon.jsx";
import { BookIcon } from "../icons/BookIcon.jsx";
import { DisconnectedPlugIcon } from "../icons/DisconnectedPlugIcon.jsx";
import { DocumentIcon } from "../icons/DocumentIcon.jsx";
import { PuzzlePieceIcon } from "../icons/PuzzlePieceIcon.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import * as React from "react";
import { Locale, ResolvedImageAndCharacterAvatarApi, AccountSection8, ChatUtilitiesApi, si, PluginIconApi, WarningTriangleIconApi, ReactTooltip, Translation, ModelAndProviderIconsSection1, ProviderSettingsSection6, PuzzlePieceIconApi, DocumentIconApi, DisconnectedPlugIconApi, WidthHeightView9, BookIconApi, FillSecondaryfillView2, HeadlessuiReact3, sr, WidthHeightView8, HistoryRefreshIconApi } from "../ChatPage.jsx";
import { AgentMemoriesPopoverView } from "./AgentMemoriesPopoverView.jsx";
export function CurrentCharacter({
  character,
  installedPlugins = [],
  responseModels = [],
  checkPluginsAvailable = true,
  showResetButtons,
  onReset,
  onChange,
  allowChange,
  showPlugins = true,
  memories = [],
  compact = false,
  contentWidth,
  onOpenDetails,
  showDetails = false,
  modelTitle,
  canUseTemporaryChats = false
}) {
  let j = memories.length,
    v = (0, React.useId)() + "-plugin-not-available-",
    w = showPlugins && character.isEnforceAssignedPlugins ? Object.values(character.assignedPlugins || {}).filter(Boolean).filter(e => e.id || e.uuid).sort((e, t) => (e.id || e.uuid).localeCompare(t.id || t.uuid)).map(e => {
      let n = installedPlugins.find(t => e.uuid ? t.uuid === e.uuid : t.id === e.id),
        i = n?.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL",
        r = n ? responseModels.filter(e => {
          let t = (e.providerTools || []).includes(n.providerToolID);
          return !e.pluginSupported || i && !t;
        }).map(e => e.title || e.id).join(", ") : "",
        l = false === checkPluginsAvailable || !!(n && !r);
      return {
        assignedPlugin: e,
        unsupportedModelNames: r,
        available: l,
        label: n?.title || e.title || Locale.f._({
          id: "5mmL3y"
        }),
        key: e.uuid || e.id
      };
    }) : [];
  if (compact) {
    let t = w.some(({
        available
      }) => !available),
      s = Locale.f._({
        id: "wNkqsH"
      });
    return <div data-element-id={"current-character"} className={"mx-auto mb-4 flex w-full items-center gap-1"} style={{
      maxWidth: contentWidth
    }}>
        {[<div role={"button"} tabIndex={0} data-element-id={"current-character-details-button"} data-tooltip-id={t ? "global" : void 0} data-tooltip-content={t ? s : void 0} onClick={onOpenDetails} onKeyDown={e => {
        ("Enter" === e.key || " " === e.key) && (e.preventDefault(), onOpenDetails?.());
      }} className={"flex min-w-0 flex-1 items-center gap-3 rounded-xl p-2 text-start transition-colors sm:hover:bg-slate-900/5 active:bg-slate-900/10 focus-visible:outline-blue-600 sm:dark:hover:bg-white/5 dark:active:bg-white/10"}>
            {[<ResolvedImageAndCharacterAvatarApi.f character={character} size={"size10"} />, <span className={"min-w-0"}>
                {[<span className={"block truncate text-base font-semibold text-slate-900 dark:text-white"}>
                    {character.title}
                  </span>, character.description ? <span data-element-id={"current-character-description"} className={"block truncate text-sm text-slate-600 dark:text-slate-400"}>
                      {character.description}
                    </span> : null]}
              </span>, t ? <span role={"img"} aria-label={s} className={"ms-auto shrink-0 p-1 text-red-600 dark:text-red-400"}>
                  {<AccountSection8.f className={"h-4 w-4"} aria-hidden={"true"} />}
                </span> : null]}
          </div>, j > 0 ? <AgentMemoriesPopoverView memories={memories} /> : null]}
      </div>;
  }
  let y = w.map(({
      assignedPlugin,
      unsupportedModelNames,
      available,
      label: label2,
      key
    }) => <div className={(0, ChatUtilitiesApi.joinClassNames)(si, available ? "text-slate-900 dark:text-white" : "text-red-600 dark:text-red-400")} data-tooltip-id={v + key} tabIndex={available ? void 0 : 0} key={key}>
          {[available ? <span className={"w-4 h-4 flex items-center justify-center"}>
                {<PluginIconApi.f plugin={assignedPlugin} />}
              </span> : <WarningTriangleIcon className={"w-4 h-4"} />, <span>{label2}</span>, available ? null : <ReactTooltip.f id={v + key} place={"top"}>
                {unsupportedModelNames ? <Translation.O id={"BUA20-"} values={{
          unsupportedModelNames
        }} /> : <Translation.O id={"4AaI7a"} />}
              </ReactTooltip.f>]}
        </div>),
    k = character.speechSettings?.speechSource,
    N = !!(character.isEnforceSpeechSettings && k && "disabled" !== k);
  if (showDetails) {
    let t = {
        "openai-text-to-speech": Locale.f._({
          id: "GAv_8X"
        }),
        elevenlabs: Locale.f._({
          id: "o2is_9"
        }),
        browser: Locale.f._({
          id: "NKHjNY"
        })
      },
      s = character.trainingFiles?.length || 0,
      a = character.dynamicContextEndpoints?.length || 0,
      n = [{
        id: "model",
        isVisible: !!(character.isEnforceDefaultModel && modelTitle),
        icon: ModelAndProviderIconsSection1.f,
        label: Locale.f._({
          id: "scu3wk"
        }),
        value: <span className={"inline-flex items-center gap-1.5"}>
              {[<span>{modelTitle}</span>, <span data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
            id: "hNBYQY"
          })} className={"text-slate-400 dark:text-slate-500"}>
                  {<ProviderSettingsSection6.f className={"h-3.5 w-3.5"} />}
                </span>]}
            </span>
      }, {
        id: "plugins",
        isVisible: y.length > 0,
        icon: PuzzlePieceIcon,
        label: Locale.f._({
          id: "ohUJJM"
        }),
        value: <div className={"flex flex-col gap-1"}>
              {[<div className={"flex flex-wrap gap-x-3 gap-y-1"}>{y}</div>, w.filter(({
            available
          }) => !available).map(({
            unsupportedModelNames,
            label: label2,
            key
          }) => <div className={"text-xs text-red-600 dark:text-red-400"} key={key}>
                      {unsupportedModelNames ? <Translation.O id={"BQuDlk"} values={{
              unsupportedModelNames,
              label: label2
            }} /> : <Translation.O id={"jwcvTr"} values={{
              label: label2
            }} />}
                    </div>)]}
            </div>
      }, {
        id: "knowledge",
        isVisible: s > 0,
        icon: DocumentIcon,
        label: Locale.f._({
          id: "Ev5qq2"
        }),
        value: <Translation.O id={"eOaMCc"} values={{
          trainingFilesCount: s
        }} />
      }, {
        id: "dynamic-context",
        isVisible: a > 0,
        icon: DisconnectedPlugIcon,
        label: Locale.f._({
          id: "tonI3H"
        }),
        value: <Translation.O id={"4GciMC"} values={{
          dynamicContextCount: a
        }} />
      }, {
        id: "voice",
        isVisible: N,
        icon: WidthHeightView9,
        label: Locale.f._({
          id: "KAXSwC"
        }),
        value: t[k] || Locale.f._({
          id: "lXGdbb"
        })
      }, {
        id: "memories",
        isVisible: j > 0,
        icon: BookIcon,
        label: Locale.f._({
          id: "QCEzof"
        }),
        value: <Translation.O id={"SH6L34"} values={{
          memoriesCount: j
        }} />
      }, {
        id: "temporary-chat",
        isVisible: canUseTemporaryChats && true === character.temporaryChatByDefault,
        icon: FillSecondaryfillView2,
        label: Locale.f._({
          id: "Sng7u2"
        }),
        value: Locale.f._({
          id: "o7VI_o"
        })
      }].filter(e => e.isVisible);
    return <div data-element-id={"current-character"}>
        {[<div className={"flex items-start gap-4"}>
            {[<ResolvedImageAndCharacterAvatarApi.f character={character} size={"default"} />, <div className={"min-w-0"}>
                {[<HeadlessuiReact3.F as={"div"} className={"text-lg font-semibold text-slate-900 dark:text-white"}>
                    {character.title}
                  </HeadlessuiReact3.F>, character.description ? <div data-element-id={"current-character-description"} className={"mt-1 whitespace-pre-line text-sm text-slate-600 dark:text-slate-400"}>
                      {character.description}
                    </div> : null]}
              </div>]}
          </div>, n.length ? <div className={"mt-4 flex flex-col"}>
              {n.map(e => {
          let _Viewt2 = e.icon;
          return <div className={"flex items-start gap-3 py-1.5 text-sm"} key={e.id}>
                    {[<div className={"flex min-h-6 w-36 shrink-0 items-center gap-2 text-slate-600 dark:text-slate-400"}>
                        {[<_Viewt2 className={"h-4 w-4 shrink-0"} />, <span>{e.label}</span>]}
                      </div>, <div className={"flex min-h-6 min-w-0 flex-1 items-center text-slate-900 dark:text-white"}>
                        {e.value}
                      </div>]}
                  </div>;
        })}
            </div> : null]}
      </div>;
  }
  return <div data-element-id={"current-character"} className={"p-4 flex items-center justify-center mb-8 max-w-lg mx-auto"}>
      {<div className={"antialiased flex items-center justify-center gap-4 flex-col"}>
          {[<ResolvedImageAndCharacterAvatarApi.f character={character} size={"default"} />, <div className={"text-center"}>
              {[<div className={showResetButtons ? "md:px-20" : ""}>
                  {<div className={"relative inline-block"}>
                      {[<div className={"text-lg font-semibold text-balance"}>
                          {character.title}
                        </div>, showResetButtons ? <div className={"mt-1 flex items-center justify-center md:absolute md:start-full md:top-1/2 md:mt-0 md:ms-1.5 md:-translate-y-1/2"}>
                            {[allowChange ? <button type={"button"} data-element-id={"change-character-button"} data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
                id: "RRTUOA"
              })} aria-label={Locale.f._({
                id: "RRTUOA"
              })} onClick={onChange} className={sr}>
                                  {<WidthHeightView8 className={"w-5 h-5 md:w-4 md:h-4"} />}
                                </button> : null, <button type={"button"} data-element-id={"reset-character-button"} data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
                id: "OfhWJH"
              })} aria-label={Locale.f._({
                id: "OfhWJH"
              })} onClick={onReset} className={sr}>
                                {<HistoryRefreshIcon className={"w-5 h-5 md:w-4 md:h-4"} />}
                              </button>]}
                          </div> : null]}
                    </div>}
                </div>, character.description ? <div data-element-id={"current-character-description"} className={"mt-2 text-sm text-slate-600 dark:text-slate-400 whitespace-pre-line"}>
                    {character.description}
                  </div> : null, <div className={"mt-3 flex items-center justify-center gap-x-4 gap-y-1.5 flex-wrap empty:hidden cursor-default"}>
                  {[y, N ? <div data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
            id: "k5Es8x"
          })} className={(0, ChatUtilitiesApi.joinClassNames)(si, "text-slate-900 dark:text-white cursor-default")}>
                        {[<WidthHeightView9 className={"w-4 h-4"} />, <span>{<Translation.O id={"KAXSwC"} />}</span>]}
                      </div> : null, j > 0 ? <AgentMemoriesPopoverView memories={memories} showCount={true} /> : null]}
                </div>]}
            </div>]}
        </div>}
    </div>;
}
