import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import {
  initialSyncProgress,
  syncPhaseOrder,
  visibleSyncPhases,
} from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { RefreshIcon } from "../ChatStorage.jsx";
import {
  appendProgressSample,
  estimateSyncEta,
  SYNC_PHASE,
} from "../state/SyncResponseParser.jsx";
import { useSession } from "../Session.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { DialogTitle } from "@headlessui/react";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function InitialSync({ active, failedHint, footer: footer2 }) {
  let { i18n } = useLingui(),
    n = useServerHostConfig(),
    { syncEventRef, syncStatus, syncError, scheduleSync } = useSession(),
    { progress, secondsRemaining, isStalled } = (function ({
      syncEventRef: e,
      enabled,
    }) {
      let [s, a] = React.useState(initialSyncProgress),
        [n, i] = React.useState(null),
        [r, l] = React.useState(false);
      React.useEffect(() => {
        if (!enabled) return;
        let s = e.current,
          n = [],
          r = null,
          o = () => {
            clearTimeout(r);
            r = setTimeout(() => l(true), 3e4);
          },
          d = () => {
            n = [];
            a(initialSyncProgress);
            i(null);
            l(false);
            o();
          },
          c = (e) => {
            null !== e.fraction &&
              (n = appendProgressSample(n, {
                at: Date.now(),
                fraction: e.fraction,
              }));
            a(e);
            i(estimateSyncEta(n));
            l(false);
            e.phase === SYNC_PHASE.finishing ? clearTimeout(r) : o();
          };
        o();
        s.on("syncStarted", d);
        s.on("syncProgress", c);
        return () => {
          clearTimeout(r);
          s.off("syncStarted", d);
          s.off("syncProgress", c);
        };
      }, [enabled, e]);
      return {
        progress: s,
        secondsRemaining: n,
        isStalled: r,
      };
    })({
      syncEventRef,
      enabled: active,
    }),
    m = progress.phase === SYNC_PHASE.finishing,
    x = null !== progress.fraction,
    p = x ? Math.floor(100 * progress.fraction) : null,
    b = syncPhaseOrder.indexOf(progress.phase);
  return (
    <ReactJsxRuntime.Fragment>
      {"error" === syncStatus ? (
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400">
            <AlertCircleIcon width="24px" height="24px" />
          </div>
          <DialogTitle
            as="h2"
            className="mt-5 text-xl font-semibold text-gray-900 dark:text-white"
          >
            <Trans id="tRRJG0" />
          </DialogTitle>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
            {syncError}
          </p>
          {failedHint ? (
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              {failedHint}
            </p>
          ) : null}
          <ThemedButton
            data-element-id="first-sync-retry-button"
            className="mt-6 w-full"
            onClick={() => {
              scheduleSync({
                debounceMs: 200,
              });
            }}
          >
            <RefreshIcon />
            <span>
              <Trans id="KDw4GX" />
            </span>
          </ThemedButton>
        </div>
      ) : (
        <ReactJsxRuntime.Fragment>
          <div className="flex flex-col items-center text-center">
            <img
              src={n.logoURL || "/logo.png"}
              alt={n.name}
              className="h-12 w-12 rounded-xl object-cover"
            />
            <DialogTitle
              as="h2"
              className="mt-5 text-xl font-semibold text-gray-900 dark:text-white"
            >
              <Trans id="5g8jp2" />
            </DialogTitle>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              <Trans id="f3iIx7" />
            </p>
          </div>
          <div className="mt-8">
            <div className="flex min-h-[30px] items-end justify-between gap-4">
              <span className="text-3xl font-semibold leading-none tabular-nums text-gray-900 dark:text-white">
                {x
                  ? i18n.number(p / 100, {
                      style: "percent",
                    })
                  : null}
              </span>
              <span className="text-end text-sm text-gray-500 dark:text-gray-400">
                {(() => {
                  if (m) return <Trans id="e8n_SQ" />;
                  if (!x) return <Trans id="JD3In6" />;
                  if (null === secondsRemaining) return <Trans id="eqG_ck" />;
                  if (secondsRemaining < 10) return <Trans id="SA5YVz" />;
                  if (secondsRemaining < 55) {
                    let e = 5 * Math.round(secondsRemaining / 5);
                    return (
                      <Trans
                        id="hJHiET"
                        values={{
                          roundedSeconds: e,
                        }}
                      />
                    );
                  }
                  let e = Math.round(secondsRemaining / 60);
                  return (
                    <Trans
                      id="qCF04z"
                      values={{
                        roundedMinutes: e,
                      }}
                    />
                  );
                })()}
              </span>
            </div>
            <div
              role="progressbar"
              aria-label={CoreI18n._({
                id: "MJfnS3",
              })}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={x ? p : void 0}
              data-element-id="first-sync-progress-bar"
              className="relative mt-3 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800"
            >
              {x ? (
                <div
                  className="h-full rounded-full bg-blue-600 transition-[width] duration-500 ease-out motion-reduce:transition-none"
                  style={{
                    width: `${100 * progress.fraction}%`,
                  }}
                />
              ) : (
                <div className="indeterminate-progress absolute inset-y-0 start-0 w-1/3 rounded-full bg-blue-600" />
              )}
            </div>
          </div>
          <ol data-element-id="first-sync-steps" className="mt-6 space-y-3">
            {visibleSyncPhases.map((e, t) => {
              let s = (({ stepIndex, currentPhaseIndex }) =>
                stepIndex < currentPhaseIndex
                  ? "done"
                  : stepIndex === currentPhaseIndex
                    ? "active"
                    : "pending")({
                stepIndex: t,
                currentPhaseIndex: b,
              });
              return (
                <li className="flex items-center gap-3 text-sm" key={e}>
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                    {"done" === s ? (
                      <CheckCircleFilledIcon
                        width="20px"
                        height="20px"
                        className="text-blue-600"
                      />
                    ) : "active" === s ? (
                      <LoadingSpinner className="text-blue-600" />
                    ) : (
                      <span className="block h-[17px] w-[17px] rounded-full border-2 border-gray-200 dark:border-gray-700" />
                    )}
                  </span>
                  <span
                    className={joinClassNames(
                      "flex-1",
                      "pending" === s
                        ? "text-gray-400 dark:text-gray-500"
                        : "text-gray-900 dark:text-gray-100",
                      "active" === s ? "font-medium" : "",
                    )}
                  >
                    {e === SYNC_PHASE.downloading ? (
                      <Trans id="xY_EFz" />
                    ) : e === SYNC_PHASE.saving ? (
                      <Trans id="zirzVH" />
                    ) : (
                      <Trans id="kjCMjx" />
                    )}
                  </span>
                  {"active" === s ? (
                    <span className="tabular-nums text-gray-500 dark:text-gray-400">
                      {(() => {
                        let e = i18n.number(progress.completedChats);
                        if (progress.totalChats > 0) {
                          let t = i18n.number(progress.totalChats);
                          return (
                            <Trans
                              id="JzdlLe"
                              values={{
                                completedChats: e,
                                totalChats: t,
                              }}
                            />
                          );
                        }
                        return null === progress.totalChats &&
                          progress.completedChats > 0
                          ? e
                          : null;
                      })()}
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ol>
          {isStalled && !m ? (
            <div className="mt-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:bg-amber-500/10 dark:text-amber-200">
              <Trans id="6vhi7n" />{" "}
              <button
                data-element-id="first-sync-reload-button"
                type="button"
                onClick={() => window.location.reload()}
                className="font-semibold underline underline-offset-2"
              >
                <Trans id="U_eBjN" />
              </button>
            </div>
          ) : null}
        </ReactJsxRuntime.Fragment>
      )}
      {footer2}
    </ReactJsxRuntime.Fragment>
  );
}
