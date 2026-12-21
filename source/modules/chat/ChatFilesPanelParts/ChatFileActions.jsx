import { SearchInput } from "../../ui/SearchInput.jsx";
import { DatabaseIcon } from "../../icons/DatabaseIcon.jsx";
import { TrashIcon } from "../../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { DownloadIcon } from "../../icons/DownloadIcon.jsx";
import { MoreVerticalIcon } from "../../icons/MoreVerticalIcon.jsx";
import { CloudOffAndGridIcons } from "../../icons/CloudOffAndGridIcons.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { CloudFilledIcon } from "../../icons/CloudFilledIcon.jsx";
import { LinguiCore, D, SessionApi, useSyncSettingsEnabledMap, ChatUtilitiesApi, C, I, S, CloudFilledIconApi, LoadingSpinnerApi, CloudOffAndGridIconsApi, HeadlessuiReact, MoreVerticalIconApi, WidthHeightView, LinguiReact, DownloadIconApi, ConfirmationButtonApi, TrashIconApi, DatabaseIconApi, FileFormatAndMimeUtilitiesApi, AttachmentBlobUrlHookApi, AttachmentTypeIconApi, ClockSearchAndUtilityIconsSection1, L, CloudOffAndGridIconsSection1, ChatStorageSection11, SearchInputApi } from "../ChatFilesPanel.jsx";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function ChatFileActions({
  attachments,
  internalDataSize,
  onOpenMessage,
  onDownload,
  onDelete,
  downloading
}) {
  let B = [{
      label: LinguiCore.f._({
        id: "N40H-G"
      }),
      id: D.ALL
    }, {
      label: LinguiCore.f._({
        id: "xYilR2"
      }),
      id: D.MEDIA
    }, {
      label: LinguiCore.f._({
        id: "E_muDO"
      }),
      id: D.DOCUMENTS
    }],
    U = (0, SessionApi.S)()?.syncStatus,
    [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({}),
    z = ["scheduled", "started"].includes(U) && (syncSettingsEnabledMap.attachments ?? ChatUtilitiesApi.defaultExportSelections.attachments),
    [W, q] = (0, React.useState)(D.ALL),
    [P, F] = (0, React.useState)(C),
    [X, J] = (0, React.useState)(false),
    [K, V] = (0, React.useState)(""),
    Y = (0, React.useMemo)(() => [...attachments.map(e => ({
      ...e,
      key: e.attachmentID || e.blobID || e.localBlobID
    })), ...(null == internalDataSize ? [] : [{
      key: "internal-data",
      internal: true,
      metadata: {
        name: LinguiCore.f._({
          id: "73kBI8"
        }),
        size: internalDataSize
      }
    }])], [attachments, internalDataSize]),
    G = LinguiCore.f._({
      id: "xNzQOd"
    }),
    H = e => {
      e.internal || onOpenMessage(e);
    },
    Q = (e, t) => t === D.ALL || !e.internal && t === D.MEDIA === I(e.metadata?.type),
    Z = (0, React.useMemo)(() => {
      let e = K.trim().toLowerCase();
      return Y.filter(t => Q(t, W) && (!e || (t.metadata?.name || "").toLowerCase().includes(e))).sort((e, t) => S(t.createdAt) - S(e.createdAt));
    }, [Y, W, K]),
    $ = (0, React.useMemo)(() => Object.fromEntries(Object.values(D).map(e => [e, Y.filter(t => Q(t, e)).length])), [Y]),
    ee = (e, a) => {
      let l = !!e.blobID,
        i = !l && z;
      return <span data-tooltip-id={"global"} data-tooltip-content={l ? LinguiCore.f._({
        id: "_6R8Wm"
      }) : i ? LinguiCore.f._({
        id: "GX2EO3"
      }) : LinguiCore.f._({
        id: "mMm4ha"
      })} className={(0, ChatUtilitiesApi.joinClassNames)("inline-flex shrink-0", a)}>
          {l ? <CloudFilledIcon className={"w-4 h-4 text-blue-600 dark:text-blue-500"} /> : i ? <LoadingSpinner className={"w-4 h-4 text-slate-400 dark:text-slate-500"} /> : <CloudOffAndGridIcons className={"w-4 h-4 text-slate-400 dark:text-slate-500"} />}
        </span>;
    },
    et = "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full rounded-[10px] antialiased flex-none text-sm flex items-center gap-2 truncate px-2 py-2 cursor-pointer hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 disabled:opacity-50 disabled:cursor-not-allowed",
    ea = (e, l) => <HeadlessuiReact.k as={"div"} className={"relative"} onClick={e => e.stopPropagation()} onKeyDown={e => e.stopPropagation()}>
        {({
        close
      }) => <ReactJsxRuntime.Fragment>
            {[<HeadlessuiReact.b data-element-id={"chat-files-actions-menu-button"} aria-label={LinguiCore.f._({
          id: "JcD7qf"
        })} data-tooltip-id={"global"} data-tooltip-content={LinguiCore.f._({
          id: "7L01XJ"
        })} className={(0, ChatUtilitiesApi.joinClassNames)("p-2 aspect-square rounded-lg transition-colors flex items-center justify-center data-[open]:bg-slate-900/15 dark:data-[open]:bg-white/15", l)}>
                {<MoreVerticalIcon className={"w-4 h-4"} />}
              </HeadlessuiReact.b>, <HeadlessuiReact.e data-element-id={"chat-files-actions-menu"} anchor={"bottom end"} className={"mt-1 p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:4px] dark:bg-[--main-dark-popup-color] z-[80] w-[200px] rounded-[16px] bg-white shadow-lg focus:outline-none"}>
                {[<HeadlessuiReact.d>
                    {<button data-element-id={"chat-files-find-in-chat-menu-item"} type={"button"} className={et} onClick={() => onOpenMessage(e)}>
                        {[<WidthHeightView aria-hidden={"true"} className={"w-4 h-4"} />, <LinguiReact.O id={"pF1b7U"} />]}
                      </button>}
                  </HeadlessuiReact.d>, <HeadlessuiReact.d>
                    {<button data-element-id={"chat-files-download-menu-item"} type={"button"} className={et} disabled={downloading} onClick={() => onDownload(e)}>
                        {[<DownloadIcon aria-hidden={"true"} className={"w-4 h-4"} />, <LinguiReact.O id={"mzI_c-"} />]}
                      </button>}
                  </HeadlessuiReact.d>, onDelete ? <ConfirmationButton data-element-id={"chat-files-delete-menu-item"} className={(0, ChatUtilitiesApi.joinClassNames)(et, "text-red-600 dark:text-red-400")} onConfirmed={() => {
            close(), onDelete(e);
          }}>
                      {[<TrashIcon aria-hidden={"true"} className={"w-4 h-4"} />, <LinguiReact.O id={"cnGeoo"} />]}
                    </ConfirmationButton> : null]}
              </HeadlessuiReact.e>]}
          </ReactJsxRuntime.Fragment>}
      </HeadlessuiReact.k>,
    es = (e, {
      iconClassName
    }) => e.internal ? <div className={"w-full h-full flex items-center justify-center"}>
          {<DatabaseIcon className={iconClassName} />}
        </div> : (0, FileFormatAndMimeUtilitiesApi.E)(e) ? <AttachmentBlobUrlHookApi.f attachment={{
      type: (0, FileFormatAndMimeUtilitiesApi.E)(e) ? "tm_image_file" : "tm_blob_file",
      metadata: {
        ...e.metadata,
        ...(e.localBlobID ? {
          localBlobID: e.localBlobID
        } : {})
      },
      ...(e.syncURL ? {
        sync: {
          url: e.syncURL,
          blobID: e.blobID
        }
      } : {})
    }} passErrorToChildren={true}>
          {({
        blobURL,
        error
      }) => blobURL && !error ? <img src={blobURL} alt={e.metadata?.name || ""} className={"w-full h-full object-cover"} /> : <div className={"w-full h-full flex items-center justify-center"}>
                {<AttachmentTypeIconApi.f attachment={e} className={iconClassName} />}
              </div>}
        </AttachmentBlobUrlHookApi.f> : <div className={"w-full h-full flex items-center justify-center"}>
          {<AttachmentTypeIconApi.f attachment={e} className={iconClassName} />}
        </div>,
    el = e => (0, ChatUtilitiesApi.joinClassNames)("p-2 rounded-lg transition-colors flex items-center justify-center focus-visible:outline-blue-500 focus-visible:outline-offset-2", e ? "bg-slate-900/10 text-slate-900 dark:bg-white/20 dark:text-white" : "text-slate-500 hover:bg-slate-900/10 dark:text-slate-400 dark:hover:bg-white/10"),
    ei = () => {
      J(false), V("");
    };
  return <div data-element-id={"chat-files-filter-list"} className={"flex flex-col gap-4"}>
      {[<div className={"flex items-center gap-2"}>
          {[<div className={"flex items-center gap-1.5 overflow-x-auto no-scrollbar grow"}>
              {B.map(e => {
          let a = W === e.id;
          return <button data-element-id={"chat-files-filter-button"} data-element-key={e.id} type={"button"} aria-pressed={a} onClick={() => q(e.id)} className={(0, ChatUtilitiesApi.joinClassNames)("whitespace-nowrap text-sm font-medium px-3 py-1.5 rounded-full transition-all focus-visible:outline-blue-500 focus-visible:outline-offset-2", a ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-gray-600 hover:text-black bg-gray-100 hover:bg-gray-200 dark:text-gray-200 dark:hover:text-white dark:bg-gray-700 dark:hover:bg-gray-600")} key={e.id}>
                    {[e.label, " (", $[e.id], ")"]}
                  </button>;
        })}
            </div>, <div className={"flex items-center gap-0.5 shrink-0"}>
              {[<button data-element-id={"chat-files-search-button"} type={"button"} aria-label={LinguiCore.f._({
          id: "ENYSmi"
        })} data-tooltip-id={"global"} data-tooltip-content={LinguiCore.f._({
          id: "A1taO8"
        })} onClick={() => X ? ei() : J(true)} className={el(X)}>
                  {<ClockSearchAndUtilityIconsSection1.f className={"w-4 h-4"} />}
                </button>, <button data-element-id={"chat-files-grid-view-button"} type={"button"} aria-label={LinguiCore.f._({
          id: "5gqNQl"
        })} aria-pressed={P === L} data-tooltip-id={"global"} data-tooltip-content={LinguiCore.f._({
          id: "5gqNQl"
        })} onClick={() => F(L)} className={el(P === L)}>
                  {<CloudOffAndGridIconsSection1.f className={"w-4 h-4"} />}
                </button>, <button data-element-id={"chat-files-list-view-button"} type={"button"} aria-label={LinguiCore.f._({
          id: "5NZpX8"
        })} aria-pressed={P === C} data-tooltip-id={"global"} data-tooltip-content={LinguiCore.f._({
          id: "5NZpX8"
        })} onClick={() => F(C)} className={el(P === C)}>
                  {<ChatStorageSection11.f className={"w-4 h-4"} />}
                </button>]}
            </div>]}
        </div>, X ? <SearchInput data-element-id={"chat-files-search-input"} autoFocus={true} placeholder={LinguiCore.f._({
      id: "tKpj8Q"
    })} value={K} onChange={e => V(e.target.value)} onKeyDown={e => {
      "Escape" === e.key && ei();
    }} /> : null, 0 === Z.length ? <div className={"py-10 text-center text-sm text-slate-500 dark:text-slate-400"}>
            {0 === Y.length ? <LinguiReact.O id={"hxASOt"} /> : <LinguiReact.O id={"sVa9ZP"} />}
          </div> : P === L ? <div className={"grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2"}>
            {Z.map(e => <div data-element-id={"chat-files-item"} data-element-key={e.key} className={(0, ChatUtilitiesApi.joinClassNames)("group relative aspect-square rounded-xl overflow-hidden bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/15", e.internal ? "cursor-default" : "cursor-pointer")} role={e.internal ? void 0 : "button"} tabIndex={e.internal ? void 0 : 0} onClick={() => H(e)} onKeyDown={t => {
        ("Enter" === t.key || " " === t.key) && H(e);
      }} data-tooltip-id={"global"} data-tooltip-content={e.internal ? G : e.metadata?.name || ""} key={e.key}>
                {[es(e, {
          iconClassName: "w-8 h-8 text-slate-400 dark:text-slate-500"
        }), I(e.metadata?.type) ? null : <div className={"absolute inset-x-0 bottom-0 px-2 pb-2 text-center"}>
                      {[<span className={"block text-xs font-medium text-slate-700 dark:text-slate-200 truncate"}>
                          {e.metadata?.name || LinguiCore.f._({
              id: "MZLSHw"
            })}
                        </span>, e.internal ? <span className={"block text-xs text-slate-500 dark:text-slate-400 truncate"}>
                            {(0, ChatUtilitiesApi.formatBytes)(e.metadata.size)}
                          </span> : null]}
                    </div>, e.internal ? null : <ReactJsxRuntime.Fragment>
                      {[<div className={"absolute top-1.5 end-1.5 w-6 h-6 rounded-md bg-white/90 dark:bg-black/60 flex items-center justify-center"}>
                          {ee(e)}
                        </div>, <div className={"absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between gap-1"}>
                          {[<span className={"text-white text-xs truncate"}>
                              {e.metadata?.name || ""}
                            </span>, ea(e, "text-white hover:bg-white/20 active:bg-white/30 shrink-0")]}
                        </div>]}
                    </ReactJsxRuntime.Fragment>]}
              </div>)}
          </div> : <div className={"flex flex-col divide-y divide-slate-900/5 dark:divide-white/5"}>
            {Z.map(e => <div data-element-id={"chat-files-item"} data-element-key={e.key} className={"hover:bg-slate-900/10 active:bg-slate-900/20 dark:hover:bg-white/15 dark:active:bg-white/20 flex items-center justify-between sm:gap-2 hover:rounded-xl transition-all"} key={e.key}>
                {[<button type={"button"} className={(0, ChatUtilitiesApi.joinClassNames)("py-2 px-2 flex items-center gap-3 flex-1 min-w-0", e.internal ? "cursor-default" : "")} onClick={() => H(e)} {...e.internal ? {
          "data-tooltip-id": "global",
          "data-tooltip-content": G
        } : {}}>
                    {[<span className={"w-9 h-9 shrink-0 rounded-lg overflow-hidden bg-slate-900/5 dark:bg-white/10 flex items-center justify-center"}>
                        {es(e, {
              iconClassName: "w-4 h-4 text-slate-500 dark:text-slate-400"
            })}
                      </span>, <span className={"text-start flex-1 min-w-0 flex flex-col gap-0.5"}>
                        {[<span className={"font-medium text-sm truncate"}>
                            {e.metadata?.name || LinguiCore.f._({
                id: "MZLSHw"
              })}
                          </span>, <span className={"text-sm text-slate-500 dark:text-slate-400 truncate whitespace-nowrap"}>
                            {(0, ChatUtilitiesApi.formatBytes)(e.metadata?.size || 0)}
                          </span>]}
                      </span>]}
                  </button>, e.internal ? null : <div className={"flex items-center gap-1 px-2"}>
                      {[ee(e, "p-2"), ea(e, "hover:bg-slate-900/10 dark:hover:bg-white/10 active:bg-slate-900/15 dark:active:bg-white/15")]}
                    </div>]}
              </div>)}
          </div>]}
    </div>;
}
