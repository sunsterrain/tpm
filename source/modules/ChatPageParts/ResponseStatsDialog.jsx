import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import { Locale, DialogApi, Translation, nR, ChatUtilitiesApi, AlertCircleIconApi } from "../ChatPage.jsx";
export function ResponseStatsDialog({
  open,
  setOpen,
  response,
  modelInfo,
  showCostEstimation
}) {
  let i = response?.tokenUsage || {},
    r = response?.messages || [],
    l = r.filter(e => "user" === e.role)[0]?.createdAt || r[0]?.createdAt,
    o = r.filter(e => "assistant" === e.role).slice(-1)[0],
    d = o?.createdAt || r[r.length - 1]?.createdAt,
    c = response?.combined ? Locale.f._({
      id: "C5ATQG"
    }) : modelInfo?.title || response?.model;
  return <DialogApi.f data-element-id={"multi-response-stats-dialog"} open={open} setOpen={setOpen} wide2={true} position={"top"}>
      {<div className={"space-y-4"}>
          {[<h1 className={"text-xl font-bold"}>{c}</h1>, <div className={"flex items-start justify-center gap-8 flex-col"}>
              {[<div className={"flex flex-col gap-2"}>
                  {[l ? <div className={"text-slate-500 dark:text-slate-400 flex items-center gap-2"}>
                        {[<span>{[<Translation.O id={"YeUQpx"} />, ":"]}</span>, <span className={"font-medium text-slate-900 dark:text-white"}>
                            {new Date(l).toLocaleString()}
                          </span>]}
                      </div> : null, d ? <div className={"text-slate-500 dark:text-slate-400 flex items-center gap-2"}>
                        {[<span className={"min-w-[71px]"}>
                            {[<Translation.O id={"JGvwnU"} />, ":"]}
                          </span>, <span className={"font-medium text-slate-900 dark:text-white"}>
                            {new Date(d).toLocaleString()}
                          </span>]}
                      </div> : null]}
                </div>, <div className={"w-full space-y-2"}>
                  {[<h2 className={"tracking-tight font-medium"}>
                      {<Translation.O id={"2NbyY_"} />}
                    </h2>, <div className={"grid grid-cols-2 md:grid-cols-3 gap-2"}>
                      {[<div className={"gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl"}>
                          {[<p className={"text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1"}>
                              {<Translation.O id={"X4STYl"} />}
                            </p>, <p className={"text-slate-900 dark:text-white font-semibold text-base"}>
                              {r.filter(e => e && "system" !== e.role).length}
                            </p>]}
                        </div>, <div className={"gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl"}>
                          {[<p className={"text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1"}>
                              {<Translation.O id={"vXYLWC"} />}
                            </p>, <p className={"text-slate-900 dark:text-white font-semibold text-base"}>
                              {[nR(i.totalTokens), " ", <span className={"text-xs font-normal text-slate-500 dark:text-slate-400"}>
                                  {<Translation.O id={"RMz1kh"} />}
                                </span>]}
                            </p>]}
                        </div>, <div className={"gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl"}>
                          {[<p className={"text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1"}>
                              {<Translation.O id={"22YcmH"} />}
                            </p>, <p className={"text-slate-900 dark:text-white font-semibold text-base"}>
                              {nR(i.totalCachedTokens)}
                            </p>]}
                        </div>, i.totalReasoningTokens ? <div className={"gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl"}>
                            {[<p className={"text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1"}>
                                {<Translation.O id={"uv692r"} />}
                              </p>, <p className={"text-slate-900 dark:text-white font-semibold text-base"}>
                                {nR(i.totalReasoningTokens)}
                              </p>]}
                          </div> : null, <div className={"gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl"}>
                          {[<p className={"text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1"}>
                              {<Translation.O id={"ytTeWV"} />}
                            </p>, <p className={"text-slate-900 dark:text-white font-semibold text-base"}>
                              {(0, ChatUtilitiesApi.formatBytes)(JSON.stringify(response || {}).length)}
                            </p>]}
                        </div>, showCostEstimation && i.totalCostUSD > 0 ? <div className={"gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl"}>
                            {[<p className={"text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1"}>
                                {<Translation.O id={"OPndva"} />}
                              </p>, <div data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
                id: "8MKAc9"
              })} className={"flex items-center gap-1 w-fit cursor-default font-semibold text-base"}>
                                {[<span className={"text-slate-900 dark:text-white"}>{`$${(i.totalCostUSD || 0).toFixed(4).toLocaleString()}`}</span>, <AlertCircleIcon className={"sm:inline-block hidden w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400"} />]}
                              </div>]}
                          </div> : null]}
                    </div>]}
                </div>]}
            </div>]}
        </div>}
    </DialogApi.f>;
}
