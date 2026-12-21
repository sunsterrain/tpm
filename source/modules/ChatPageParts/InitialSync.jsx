import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import { Translation, ServerHostConfigContextApi, SessionApi, dD, SyncResponseParserSection3, dU, AlertCircleIconApi, HeadlessuiReact3, ThemedButtonApi, ChatStorageSection12, Locale, dR, CheckCircleFilledIconApi, LoadingSpinnerApi, ChatUtilitiesApi } from "../ChatPage.jsx";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function InitialSync({
  active,
  failedHint,
  footer: footer2
}) {
  let {
      i18n
    } = (0, Translation.z)(),
    n = (0, ServerHostConfigContextApi.H)(),
    {
      syncEventRef,
      syncStatus,
      syncError,
      scheduleSync
    } = (0, SessionApi.S)(),
    {
      progress,
      secondsRemaining,
      isStalled
    } = function ({
      syncEventRef: e,
      enabled
    }) {
      let [s, a] = (0, React.useState)(dD),
        [n, i] = (0, React.useState)(null),
        [r, l] = (0, React.useState)(false);
      return (0, React.useEffect)(() => {
        if (!enabled) return;
        let s = e.current,
          n = [],
          r = null,
          o = () => {
            clearTimeout(r), r = setTimeout(() => l(true), 3e4);
          },
          d = () => {
            n = [], a(dD), i(null), l(false), o();
          },
          c = e => {
            null !== e.fraction && (n = (0, SyncResponseParserSection3.a)(n, {
              at: Date.now(),
              fraction: e.fraction
            })), a(e), i((0, SyncResponseParserSection3.F)(n)), l(false), e.phase === SyncResponseParserSection3.b.finishing ? clearTimeout(r) : o();
          };
        return o(), s.on("syncStarted", d), s.on("syncProgress", c), () => {
          clearTimeout(r), s.off("syncStarted", d), s.off("syncProgress", c);
        };
      }, [enabled, e]), {
        progress: s,
        secondsRemaining: n,
        isStalled: r
      };
    }({
      syncEventRef,
      enabled: active
    }),
    m = progress.phase === SyncResponseParserSection3.b.finishing,
    x = null !== progress.fraction,
    p = x ? Math.floor(100 * progress.fraction) : null,
    b = dU.indexOf(progress.phase);
  return <ReactJsxRuntime.Fragment>
      {["error" === syncStatus ? <div className={"flex flex-col items-center text-center"}>
            {[<div className={"flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"}>
                {<AlertCircleIcon width={"24px"} height={"24px"} />}
              </div>, <HeadlessuiReact3.F as={"h2"} className={"mt-5 text-xl font-semibold text-gray-900 dark:text-white"}>
                {<Translation.O id={"tRRJG0"} />}
              </HeadlessuiReact3.F>, <p className={"mt-2 text-sm text-gray-600 dark:text-gray-300"}>
                {syncError}
              </p>, failedHint ? <p className={"mt-3 text-sm text-gray-500 dark:text-gray-400"}>
                  {failedHint}
                </p> : null, <ThemedButton data-element-id={"first-sync-retry-button"} className={"mt-6 w-full"} onClick={() => {
        scheduleSync({
          debounceMs: 200
        });
      }}>
                {[<ChatStorageSection12.f />, <span>{<Translation.O id={"KDw4GX"} />}</span>]}
              </ThemedButton>]}
          </div> : <ReactJsxRuntime.Fragment>
            {[<div className={"flex flex-col items-center text-center"}>
                {[<img src={n.logoURL || "/logo.png"} alt={n.name} className={"h-12 w-12 rounded-xl object-cover"} />, <HeadlessuiReact3.F as={"h2"} className={"mt-5 text-xl font-semibold text-gray-900 dark:text-white"}>
                    {<Translation.O id={"5g8jp2"} />}
                  </HeadlessuiReact3.F>, <p className={"mt-2 text-sm text-gray-500 dark:text-gray-400"}>
                    {<Translation.O id={"f3iIx7"} />}
                  </p>]}
              </div>, <div className={"mt-8"}>
                {[<div className={"flex min-h-[30px] items-end justify-between gap-4"}>
                    {[<span className={"text-3xl font-semibold leading-none tabular-nums text-gray-900 dark:text-white"}>
                        {x ? i18n.number(p / 100, {
              style: "percent"
            }) : null}
                      </span>, <span className={"text-end text-sm text-gray-500 dark:text-gray-400"}>
                        {(() => {
              if (m) return <Translation.O id={"e8n_SQ"} />;
              if (!x) return <Translation.O id={"JD3In6"} />;
              if (null === secondsRemaining) return <Translation.O id={"eqG_ck"} />;
              if (secondsRemaining < 10) return <Translation.O id={"SA5YVz"} />;
              if (secondsRemaining < 55) {
                let e = 5 * Math.round(secondsRemaining / 5);
                return <Translation.O id={"hJHiET"} values={{
                  roundedSeconds: e
                }} />;
              }
              let e = Math.round(secondsRemaining / 60);
              return <Translation.O id={"qCF04z"} values={{
                roundedMinutes: e
              }} />;
            })()}
                      </span>]}
                  </div>, <div role={"progressbar"} aria-label={Locale.f._({
          id: "MJfnS3"
        })} aria-valuemin={0} aria-valuemax={100} aria-valuenow={x ? p : void 0} data-element-id={"first-sync-progress-bar"} className={"relative mt-3 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800"}>
                    {x ? <div className={"h-full rounded-full bg-blue-600 transition-[width] duration-500 ease-out motion-reduce:transition-none"} style={{
            width: `${100 * progress.fraction}%`
          }} /> : <div className={"indeterminate-progress absolute inset-y-0 start-0 w-1/3 rounded-full bg-blue-600"} />}
                  </div>]}
              </div>, <ol data-element-id={"first-sync-steps"} className={"mt-6 space-y-3"}>
                {dR.map((e, t) => {
          let s = (({
            stepIndex,
            currentPhaseIndex
          }) => stepIndex < currentPhaseIndex ? "done" : stepIndex === currentPhaseIndex ? "active" : "pending")({
            stepIndex: t,
            currentPhaseIndex: b
          });
          return <li className={"flex items-center gap-3 text-sm"} key={e}>
                      {[<span className={"flex h-5 w-5 shrink-0 items-center justify-center"}>
                          {"done" === s ? <CheckCircleFilledIcon width={"20px"} height={"20px"} className={"text-blue-600"} /> : "active" === s ? <LoadingSpinner className={"text-blue-600"} /> : <span className={"block h-[17px] w-[17px] rounded-full border-2 border-gray-200 dark:border-gray-700"} />}
                        </span>, <span className={(0, ChatUtilitiesApi.joinClassNames)("flex-1", "pending" === s ? "text-gray-400 dark:text-gray-500" : "text-gray-900 dark:text-gray-100", "active" === s ? "font-medium" : "")}>
                          {e === SyncResponseParserSection3.b.downloading ? <Translation.O id={"xY_EFz"} /> : e === SyncResponseParserSection3.b.saving ? <Translation.O id={"zirzVH"} /> : <Translation.O id={"kjCMjx"} />}
                        </span>, "active" === s ? <span className={"tabular-nums text-gray-500 dark:text-gray-400"}>
                            {(() => {
                let e = i18n.number(progress.completedChats);
                if (progress.totalChats > 0) {
                  let t = i18n.number(progress.totalChats);
                  return <Translation.O id={"JzdlLe"} values={{
                    completedChats: e,
                    totalChats: t
                  }} />;
                }
                return null === progress.totalChats && progress.completedChats > 0 ? e : null;
              })()}
                          </span> : null]}
                    </li>;
        })}
              </ol>, isStalled && !m ? <div className={"mt-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:bg-amber-500/10 dark:text-amber-200"}>
                  {[<Translation.O id={"6vhi7n"} />, " ", <button data-element-id={"first-sync-reload-button"} type={"button"} onClick={() => window.location.reload()} className={"font-semibold underline underline-offset-2"}>
                      {<Translation.O id={"U_eBjN"} />}
                    </button>]}
                </div> : null]}
          </ReactJsxRuntime.Fragment>, footer2]}
    </ReactJsxRuntime.Fragment>;
}
