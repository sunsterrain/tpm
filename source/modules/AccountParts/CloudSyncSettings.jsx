import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { StackedDocumentsIcon } from "../icons/StackedDocumentsIcon.jsx";
import { ModularGridIcon } from "../icons/ModularGridIcon.jsx";
import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ShuffleIcon } from "../icons/ShuffleIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import { SidebarIconButton } from "../ui/SidebarIconButton.jsx";
import { LinguiReact, T, SessionApi, SidebarIconButtonApi, DateTimeFormattingApi, ChatStorageSection12, JoinClassNamesApi, HeadlessuiReact, ChevronDownIconApi, ShuffleIconApi, TrashIconApi, LocalizedFileSizeFormatterApi, StorageBreakdownLimitUsageBytesView, WidthHeightView5, ChatUtilitiesApi, WidthHeightView2, WidthHeightView3, WidthHeightView4, WidthHeightView, ModularGridIconApi, StackedDocumentsIconApi, ChevronRightIconApi, ClockSearchAndUtilityIconsSection6 } from "../Account.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function CloudSyncSettings({
  showKBTab,
  handleChangeType,
  setShowClearAllWarning,
  loading,
  cloudUser,
  setShowSharedLinksManagement,
  setShowRecentlyDeleted,
  onSwitchToAccountSettings,
  showSyncStorageStats
}) {
  let {
      i18n,
      _: P
    } = (0, LinguiReact.z)(),
    B = T(i18n),
    H = new Intl.NumberFormat(i18n.locale, {
      style: "percent",
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }),
    M = new Intl.NumberFormat(i18n.locale, {
      style: "percent"
    }),
    {
      sync,
      reSyncEverything,
      syncError,
      syncDetails,
      syncLoading,
      syncStats
    } = (0, SessionApi.S)();
  return <div className={"flex flex-col gap-5"}>
      {[<div className={"gap-5 p-4 bg-slate-50 dark:bg-white/5 flex flex-col rounded-xl"}>
          {[<div className={"flex flex-row sm:items-center sm:justify-between gap-4"}>
              {[<div className={"flex flex-col gap-2"}>
                  {[<p className={"leading-none text-base font-medium"}>
                      {<LinguiReact.O id={"moZ0VP"} />}
                    </p>, syncStats ? <p className={"flex flex-wrap items-center gap-1 text-xs text-slate-600 dark:text-slate-300 text-start"}>
                        {[<SidebarIconButton className={"w-3.5 h-3.5 text-green-600 dark:text-green-400"} />, <span className={"hidden sm:inline-block"}>
                            {[<LinguiReact.O id={"uWx2ZP"} />, ":"]}
                          </span>, " ", <span>
                            {[<span>
                                {new Date(syncStats.lastSyncAt).toLocaleString(B)}
                              </span>, " ", <span className={"hidden sm:inline-block"}>
                                {["(", (0, DateTimeFormattingApi.f)(new Date(syncStats.lastSyncAt), {
                  locale: i18n.locale
                }), ")"]}
                              </span>]}
                          </span>]}
                      </p> : <p className={"text-xs text-slate-600 dark:text-slate-300 text-start"}>
                        {<LinguiReact.O id={"JtXkID"} />}
                      </p>]}
                </div>, <div className={"ms-auto inline-flex rounded-md items-stretch"}>
                  {[<button data-element-id={"settings-cloud-sync-button"} onClick={sync} disabled={loading || syncLoading} className={"antialiased h-9 px-3 sm:px-3.5 rounded-lg justify-center items-center gap-1.5 inline-flex text-center text-sm font-semibold leading-5 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors text-white bg-blue-600 hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600 rounded-e-none  truncate"}>
                      {[<ChatStorageSection12.f className={(0, JoinClassNames)(syncLoading || loading ? "animate-spin" : "", "w-4 h-4")} />, <LinguiReact.O id={"lb_UU4"} />]}
                    </button>, <HeadlessuiReact.k as={"div"} className={"relative"}>
                      {[<HeadlessuiReact.b data-element-id={"settings-cloud-sync-menu-button"} disabled={loading || syncLoading} className={"antialiased h-9 w-9 rounded-lg justify-center items-center gap-1.5 inline-flex text-center text-sm font-semibold leading-5 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors text-white bg-blue-600 hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600 data-[open]:bg-blue-600/75 rounded-s-none aspect-square border-s border-black/40 disabled:border-black/5"}>
                          {<ChevronDownIcon className={"w-4 h-4"} />}
                        </HeadlessuiReact.b>, <HeadlessuiReact.e data-element-id={"settings-cloud-sync-menu"} anchor={"bottom end"} className={"mt-1 p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:4px] dark:bg-[--main-dark-popup-color] absolute top-full z-50 w-[200px] rounded-[16px] bg-white shadow-lg focus:outline-none"}>
                          {[<HeadlessuiReact.d>
                              {<button data-element-id={"settings-cloud-sync-resync-menu-item"} onClick={reSyncEverything} className={"data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full rounded-[10px] antialiased flex-none text-sm flex items-center gap-2 truncate px-2 py-2 cursor-pointer hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"}>
                                  {[<ShuffleIcon aria-hidden={"true"} className={"w-4 h-4"} />, <LinguiReact.O id={"Mchxz_"} />]}
                                </button>}
                            </HeadlessuiReact.d>, <HeadlessuiReact.d>
                              {<button data-element-id={"settings-cloud-sync-clear-menu-item"} onClick={() => setShowClearAllWarning(true)} className={"text-red-600 dark:text-red-400 data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full rounded-[10px] antialiased flex-none text-sm flex items-center gap-2 truncate px-2 py-2 cursor-pointer hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"}>
                                  {[<TrashIcon className={"w-4 h-4"} />, <LinguiReact.O id={"k_1j8x"} />]}
                                </button>}
                            </HeadlessuiReact.d>]}
                        </HeadlessuiReact.e>]}
                    </HeadlessuiReact.k>]}
                </div>]}
            </div>, syncStats && showSyncStorageStats ? <div className={"flex flex-col gap-2"}>
                {[<div className={(0, JoinClassNames)(cloudUser?.orgID ? "" : "justify-between", "flex items-center gap-2")}>
                    {[<div className={"flex items-center gap-2"}>
                        {<span className={(0, JoinClassNames)(syncLoading ? "opacity-50" : "", "font-medium text-xs flex items-center gap-1")}>
                            {[<span>{(0, LocalizedFileSizeFormatterApi.f)(syncStats.totalUsageBytes)}</span>, "/", <span>
                                {syncStats.limitUsageBytes === Number.MAX_SAFE_INTEGER ? P({
                  id: "NIuIk1"
                }) : (0, LocalizedFileSizeFormatterApi.f)(syncStats.limitUsageBytes)}
                              </span>, syncStats.limitUsageBytes !== Number.MAX_SAFE_INTEGER && syncStats.limitUsageBytes > 0 ? <span className={"text-slate-500 dark:text-slate-400"}>
                                  {["(", H.format(syncStats.totalUsageBytes / syncStats.limitUsageBytes), ")"]}
                                </span> : null]}
                          </span>}
                      </div>, syncStats?.isPaid || cloudUser?.orgID ? null : <button data-element-id={"settings-cloud-sync-account-settings-button"} onClick={() => {
            onSwitchToAccountSettings && (onSwitchToAccountSettings(), setTimeout(() => {
              let e = document.getElementById("buy-more-cloud-storage");
              e && (e.open = true, e.scrollIntoView({
                behavior: "smooth",
                block: "start"
              }));
            }, 500));
          }} className={"text-blue-600 dark:text-blue-400 text-xs font-semibold hover:text-blue-700"}>
                          {["→ ", <LinguiReact.O id={"ENL1AG"} />]}
                        </button>]}
                  </div>, <div className={"flex items-center justify-between gap-2"}>
                    {cloudUser?.orgID || !syncStats.storageBreakdown ? null : <StorageBreakdownLimitUsageBytesView storageBreakdown={syncStats.storageBreakdown} limitUsageBytes={syncStats.limitUsageBytes} syncLoading={syncLoading} />}
                  </div>]}
              </div> : null, syncDetails?.unsyncedChats?.length || !syncLoading && (syncError || syncDetails?.pendingChangesCount) ? <div className={"flex flex-col gap-2"}>
                {[!syncLoading && syncError ? <p className={"text-red-500 text-sm"}>{syncError}</p> : null, syncDetails.unsyncedChats?.length ? <div className={"flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-red-200 bg-red-50 p-3 dark:border-red-500/30 dark:bg-red-500/10"}>
                      {[<WidthHeightView5 className={"w-5 h-5 shrink-0 text-red-500"} />, <div className={"flex-1 min-w-[12rem]"}>
                          {[<p className={"text-sm font-semibold text-red-700 dark:text-red-400"}>
                              {<LinguiReact.O id={"DoTv0a"} values={{
                0: syncDetails.unsyncedChats.length
              }} />}
                            </p>, <p className={"text-xs text-red-700/80 dark:text-red-300/80"}>
                              {<LinguiReact.O id={"b2Rfvo"} />}
                            </p>]}
                        </div>, <button data-element-id={"settings-cloud-sync-review-unsynced-button"} type={"button"} onClick={() => {
            window.dispatchEvent(new CustomEvent("open-unsynced-chats"));
          }} className={"shrink-0 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-600/80 active:bg-red-600/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 transition-colors"}>
                          {<LinguiReact.O id={"5k0NLb"} />}
                        </button>]}
                    </div> : null, !syncLoading && syncError && syncDetails.pendingChangesCount ? <button data-element-id={"settings-cloud-sync-pending-button"} onClick={() => {
          sync();
        }} className={"text-orange-600 dark:text-orange-500 text-xs hover:underline focus-visible:outline-orange-600 focus-visible:outline-offset-2 w-fit"}>
                      {["⚠️ ", syncDetails.pendingChangesCount, " ", <LinguiReact.O id={"MOzDZS"} />]}
                    </button> : null]}
              </div> : null, syncDetails.blobUploadStatus?.pending ? <div className={"text-orange-500 text-xs text-start flex flex-col gap-2"}>
                {[<span>
                    {<LinguiReact.O id={"tf7iKV"} values={{
            0: syncDetails.blobUploadStatus.pending,
            1: syncDetails.blobUploadStatus?.error?.message
          }} />}
                  </span>, syncDetails.blobUploadStatus?.blobLocationDescription ? <span>
                      {<LinguiReact.O id={"ZCTwEP"} values={{
            0: syncDetails.blobUploadStatus?.blobLocationDescription
          }} />}
                    </span> : null]}
              </div> : null]}
        </div>, syncStats ? <div className={"gap-5 px-4 py-2 bg-slate-50 dark:bg-white/5 flex flex-col rounded-xl"}>
            {[<p className={"pt-2 leading-none text-base font-medium"}>
                {<LinguiReact.O id={"e8D3h2"} />}
              </p>, <div className={"flex flex-col gap-4"}>
                {[<div>
                    {[<p className={"dark:text-slate-400 text-[10px] text-slate-500 tracking-tight font-medium"}>
                        {<LinguiReact.O id={"a8bOgs"} />}
                      </p>, <div className={"flex flex-col divide-y divide-slate-900/5 dark:divide-white/5"}>
                        {[{
              id: "files",
              value: ChatUtilitiesApi.resourceTypes.BLOB,
              icon: WidthHeightView2
            }, {
              id: "chats",
              value: ChatUtilitiesApi.resourceTypes.CHAT,
              icon: WidthHeightView3
            }, {
              id: "prompts",
              value: ChatUtilitiesApi.resourceTypes.PROMPT,
              icon: WidthHeightView4
            }, {
              id: "characters",
              value: ChatUtilitiesApi.resourceTypes.CHARACTER,
              icon: WidthHeightView
            }, {
              id: "plugins",
              value: ChatUtilitiesApi.resourceTypes.PLUGIN,
              icon: ModularGridIcon
            }, ...(showKBTab ? [{
              id: "knowledgeBase",
              value: ChatUtilitiesApi.resourceTypes.KB,
              icon: StackedDocumentsIcon
            }] : [])].map(e => {
              let _Views = e.icon,
                l = syncStats?.storageBreakdown?.[e.value.toLowerCase()] || 0,
                r = syncStats?.storageBreakdown && !syncError && l > 0;
              return <button data-element-id={"settings-cloud-sync-data-type-button"} data-element-key={e.value} disabled={loading} onClick={() => handleChangeType(e.value)} className={"hover:bg-slate-900/10 active:bg-slate-900/20 dark:hover:bg-white/10 dark:active:bg-white/20 flex items-center justify-between gap-2 py-2 px-2 -mx-2 hover:rounded-lg transition-all"} key={e.value}>
                              {[<span className={"flex items-center gap-2"}>
                                  {[<span className={"bg-gradient-to-b bg-slate-900/50 text-white p-1.5 rounded-lg"}>
                                      {<_Views className={"w-3.5 h-3.5"} />}
                                    </span>, <span>{i18n._(ChatUtilitiesApi.rZ[e.value])}</span>]}
                                </span>, <span className={(0, JoinClassNames)("text-slate-600 dark:text-slate-300 flex items-center gap-2", loading ? "opacity-50" : "")}>
                                  {[r ? <ReactJsxRuntime.Fragment>
                                        {[<span>{(0, LocalizedFileSizeFormatterApi.f)(l)}</span>, cloudUser?.orgID ? null : <span className={"text-xs bg-slate-900/10 dark:bg-white/10 rounded-md px-1.5 py-0.5 text-slate-600 dark:text-slate-300"}>
                                              {syncStats.limitUsageBytes > 0 ? H.format(l / syncStats.limitUsageBytes) : M.format(0)}
                                            </span>]}
                                      </ReactJsxRuntime.Fragment> : null, <ChevronRightIcon className={"w-3.5 h-3.5 shrink-0"} />]}
                                </span>]}
                            </button>;
            })}
                      </div>]}
                  </div>, <div>
                    {[<p className={"dark:text-slate-400 text-[10px] text-slate-500 tracking-tight font-medium"}>
                        {<LinguiReact.O id={"lM3ekR"} />}
                      </p>, <div className={"flex flex-col divide-y divide-slate-900/5 dark:divide-white/5"}>
                        {[<button data-element-id={"settings-cloud-sync-shared-links-button"} onClick={() => setShowSharedLinksManagement(true)} className={"hover:bg-slate-900/10 active:bg-slate-900/20 dark:hover:bg-white/10 dark:active:bg-white/20 flex items-center justify-between gap-2 py-2 px-2 -mx-2 hover:rounded-lg transition-all"}>
                            {[<span className={"flex items-center gap-2"}>
                                {[<span className={"bg-gradient-to-b bg-slate-900/50 text-white p-1.5 rounded-lg"}>
                                    {<ClockSearchAndUtilityIconsSection6.f className={"w-3.5 h-3.5"} />}
                                  </span>, <span>{<LinguiReact.O id={"4-XAJf"} />}</span>]}
                              </span>, <span className={"text-slate-600 dark:text-slate-300 flex items-center gap-2"}>
                                {<ChevronRightIcon className={"w-3.5 h-3.5 shrink-0"} />}
                              </span>]}
                          </button>, <button data-element-id={"settings-cloud-sync-recently-deleted-button"} onClick={() => setShowRecentlyDeleted(true)} className={"hover:bg-slate-900/10 active:bg-slate-900/20 dark:hover:bg-white/10 dark:active:bg-white/20 flex items-center justify-between gap-2 py-2 px-2 -mx-2 hover:rounded-lg transition-all"}>
                            {[<span className={"flex items-center gap-2"}>
                                {[<span className={"bg-gradient-to-b bg-slate-900/50 text-white p-1.5 rounded-lg"}>
                                    {<TrashIcon className={"w-3.5 h-3.5"} />}
                                  </span>, <span>{<LinguiReact.O id={"0TGy7N"} />}</span>]}
                              </span>, <span className={"text-slate-600 dark:text-slate-300 flex items-center gap-2"}>
                                {<ChevronRightIcon className={"w-3.5 h-3.5 shrink-0"} />}
                              </span>]}
                          </button>]}
                      </div>]}
                  </div>]}
              </div>]}
          </div> : null]}
    </div>;
}
