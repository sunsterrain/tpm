import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import { SessionApi, useDontShowStorageLimitPopup, Locale, DialogApi, ChevronLeftIconApi, Translation, AccountSection5, AccountSection8, ChatUtilitiesApi, AccountSection12, ThemedButtonApi } from "../ChatPage.jsx";
import * as React from "react";
export function CloudStorageLimitDialog({
  data,
  setData,
  onReviewStorage,
  onContinueWithoutSync
}) {
  let {
      syncStats,
      syncLoading
    } = (0, SessionApi.S)(),
    [wide3, setWide3] = (0, React.useState)(false),
    [dontShowStorageLimitPopup, setDontShowStorageLimitPopup] = useDontShowStorageLimitPopup(false),
    c = () => {
      setData(null), setWide3(false);
    },
    u = data?.exceededAttachment,
    m = u?.metadata?.size || 0,
    x = u?.metadata?.name || Locale.f._({
      id: "J2eKUI"
    });
  return <DialogApi.f data-element-id={"cloud-storage-limit-dialog"} open={!!data && !dontShowStorageLimitPopup} setOpen={c} wide={!wide3} wide3={wide3} showCloseButton={false}>
      {wide3 ? <div className={"flex flex-col gap-4"}>
          {[<button data-element-id={"cloud-storage-limit-back-button"} onClick={() => setWide3(false)} className={"flex items-center gap-1 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white w-fit"}>
              {[<ChevronLeftIcon className={"w-4 h-4"} />, <Translation.O id={"iH8pgl"} />]}
            </button>, <AccountSection5.f showExpandControl={false} />]}
        </div> : <div className={"flex flex-col gap-4"}>
          {[<div className={"flex items-center gap-3"}>
              {[<div className={"w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center shrink-0"}>
                  {<AccountSection8.f className={"w-5 h-5 text-orange-600 dark:text-orange-400"} />}
                </div>, <div>
                  {[<h2 className={"text-base font-semibold text-slate-900 dark:text-white"}>
                      {<Translation.O id={"V85c42"} />}
                    </h2>, <p className={"text-sm text-slate-500 dark:text-slate-400"}>
                      {<Translation.O id={"y-ZPDQ"} values={{
              attachmentName: x,
              0: (0, ChatUtilitiesApi.formatBytes)(m)
            }} />}
                    </p>]}
                </div>]}
            </div>, syncStats ? <div className={"p-3 bg-slate-50 dark:bg-white/5 rounded-xl"}>
                {<div className={"flex flex-col gap-2"}>
                    {[<div className={"flex items-center justify-between text-sm"}>
                        {[<span className={"text-slate-600 dark:text-slate-300"}>
                            {[(0, ChatUtilitiesApi.formatBytes)(syncStats.totalUsageBytes), " /", " ", syncStats.limitUsageBytes === Number.MAX_SAFE_INTEGER ? Locale.f._({
                id: "NIuIk1"
              }) : (0, ChatUtilitiesApi.formatBytes)(syncStats.limitUsageBytes)]}
                          </span>, <button data-element-id={"cloud-storage-limit-review-usage-button"} onClick={() => {
              c(), onReviewStorage?.();
            }} className={"text-blue-600 dark:text-blue-400 hover:underline"}>
                            {<Translation.O id={"Mpk0a0"} />}
                          </button>]}
                      </div>, syncStats.storageBreakdown ? <AccountSection12.f storageBreakdown={syncStats.storageBreakdown} limitUsageBytes={syncStats.limitUsageBytes} syncLoading={syncLoading} /> : null]}
                  </div>}
              </div> : null, <p className={"text-xs text-slate-500 dark:text-slate-400"}>
              {<Translation.O id={"nUMYma"} />}
            </p>, <div className={"flex flex-col gap-2"}>
              {[<ThemedButton data-element-id={"cloud-storage-limit-upgrade-button"} theme={"blue"} className={"w-full justify-center"} onClick={() => setWide3(true)}>
                  {<Translation.O id={"ftEyTH"} />}
                </ThemedButton>, <ThemedButton data-element-id={"cloud-storage-limit-continue-without-sync-button"} theme={"transparent"} className={"w-full justify-center"} onClick={() => {
          c(), onContinueWithoutSync?.();
        }}>
                  {<Translation.O id={"6wtQ9G"} />}
                </ThemedButton>]}
            </div>, <label className={"flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 cursor-pointer w-fit"}>
              {[<input data-element-id={"cloud-storage-limit-dont-show-again-checkbox"} type={"checkbox"} checked={dontShowStorageLimitPopup} onChange={e => setDontShowStorageLimitPopup(e.target.checked)} className={"rounded border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-500"} />, <Translation.O id={"ymq9qt"} />]}
            </label>]}
        </div>}
    </DialogApi.f>;
}
