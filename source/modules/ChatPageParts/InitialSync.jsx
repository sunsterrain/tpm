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
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function InitialSync({ active, failedHint, footer: footer2 }) {
  let { i18n } = useLingui(),
    serverHostConfig = useServerHostConfig(),
    { syncEventRef, syncStatus, syncError, scheduleSync } = useSession(),
    { progress, secondsRemaining, isStalled } = (function ({
      syncEventRef: syncEventRef2,
      enabled,
    }) {
      let [state, setState] = React.useState(initialSyncProgress),
        [state2, setState2] = React.useState(null),
        [flag, setFlag] = React.useState(false);
      React.useEffect(() => {
        if (!enabled) return;
        let current = syncEventRef2.current,
          items = [],
          value = null,
          callback = () => {
            clearTimeout(value);
            value = setTimeout(() => setFlag(true), 3e4);
          },
          helper = () => {
            items = [];
            setState(initialSyncProgress);
            setState2(null);
            setFlag(false);
            callback();
          },
          helper2 = (state3) => {
            state3.fraction !== null &&
              (items = appendProgressSample(items, {
                at: Date.now(),
                fraction: state3.fraction,
              }));
            setState(state3);
            setState2(estimateSyncEta(items));
            setFlag(false);
            state3.phase === SYNC_PHASE.finishing
              ? clearTimeout(value)
              : callback();
          };
        callback();
        current.on("syncStarted", helper);
        current.on("syncProgress", helper2);
        return () => {
          clearTimeout(value);
          current.off("syncStarted", helper);
          current.off("syncProgress", helper2);
        };
      }, [enabled, syncEventRef2]);
      return {
        progress: state,
        secondsRemaining: state2,
        isStalled: flag,
      };
    })({
      syncEventRef,
      enabled: active,
    }),
    matches = progress.phase === SYNC_PHASE.finishing,
    matches2 = progress.fraction !== null,
    value2 = matches2 ? Math.floor(100 * progress.fraction) : null,
    index = syncPhaseOrder.indexOf(progress.phase);
  return (
    <ReactJsxRuntime.Fragment>
      {syncStatus === "error" ? (
        <Stack layout="column" align="center" textAlign="center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400">
            <AlertCircleIcon width="24px" height="24px" />
          </div>
          <DialogTitle
            as="h2"
            className="mt-5 text-xl font-semibold text-gray-900 dark:text-white"
          >
            <Trans id="tRRJG0" />
          </DialogTitle>
          <Text
            as="p"
            mt="2"
            scale="sm"
            className="text-gray-600 dark:text-gray-300"
          >
            {syncError}
          </Text>
          {failedHint ? (
            <Text as="p" mt="3" scale="sm" tone="grayMuted">
              {failedHint}
            </Text>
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
        </Stack>
      ) : (
        <ReactJsxRuntime.Fragment>
          <Stack layout="column" align="center" textAlign="center">
            <img
              src={serverHostConfig.logoURL || "/logo.png"}
              alt={serverHostConfig.name}
              className="h-12 w-12 rounded-xl object-cover"
            />
            <DialogTitle
              as="h2"
              className="mt-5 text-xl font-semibold text-gray-900 dark:text-white"
            >
              <Trans id="5g8jp2" />
            </DialogTitle>
            <Text as="p" mt="2" scale="sm" tone="grayMuted">
              <Trans id="f3iIx7" />
            </Text>
          </Stack>
          <Stack mt="8">
            <Stack
              layout="row"
              className="min-h-[30px]"
              align="end"
              justify="between"
              gap="4"
            >
              <span className="text-3xl font-semibold leading-none tabular-nums text-gray-900 dark:text-white">
                {matches2
                  ? i18n.number(value2 / 100, {
                      style: "percent",
                    })
                  : null}
              </span>
              <Text className="text-end" scale="sm" tone="grayMuted">
                {(() => {
                  if (matches) return <Trans id="e8n_SQ" />;
                  if (!matches2) return <Trans id="JD3In6" />;
                  if (secondsRemaining === null) return <Trans id="eqG_ck" />;
                  if (secondsRemaining < 10) return <Trans id="SA5YVz" />;
                  if (secondsRemaining < 55) {
                    let amount = 5 * Math.round(secondsRemaining / 5);
                    return (
                      <Trans
                        id="hJHiET"
                        values={{
                          roundedSeconds: amount,
                        }}
                      />
                    );
                  }
                  let value = Math.round(secondsRemaining / 60);
                  return (
                    <Trans
                      id="qCF04z"
                      values={{
                        roundedMinutes: value,
                      }}
                    />
                  );
                })()}
              </Text>
            </Stack>
            <div
              role="progressbar"
              aria-label={CoreI18n._({
                id: "MJfnS3",
              })}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={matches2 ? value2 : undefined}
              data-element-id="first-sync-progress-bar"
              className="relative mt-3 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800"
            >
              {matches2 ? (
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
          </Stack>
          <ol data-element-id="first-sync-steps" className="mt-6 space-y-3">
            {visibleSyncPhases.map((visibleSyncPhase, index2) => {
              let value = (({ stepIndex, currentPhaseIndex }) =>
                stepIndex < currentPhaseIndex
                  ? "done"
                  : stepIndex === currentPhaseIndex
                    ? "active"
                    : "pending")({
                stepIndex: index2,
                currentPhaseIndex: index,
              });
              return (
                <Stack
                  as="li"
                  layout="row"
                  align="center"
                  gap="3"
                  textSize="sm"
                  key={visibleSyncPhase}
                >
                  <Text
                    layout="row"
                    noShrink
                    className="h-5 w-5 justify-center"
                  >
                    {value === "done" ? (
                      <CheckCircleFilledIcon
                        width="20px"
                        height="20px"
                        className="text-blue-600"
                      />
                    ) : value === "active" ? (
                      <LoadingSpinner className="text-blue-600" />
                    ) : (
                      <span className="block h-[17px] w-[17px] rounded-full border-2 border-gray-200 dark:border-gray-700" />
                    )}
                  </Text>
                  <Text
                    grow
                    className={joinClassNames(
                      value === "pending"
                        ? "text-gray-400 dark:text-gray-500"
                        : "text-gray-900 dark:text-gray-100",
                      value === "active" ? "font-medium" : "",
                    )}
                  >
                    {visibleSyncPhase === SYNC_PHASE.downloading ? (
                      <Trans id="xY_EFz" />
                    ) : visibleSyncPhase === SYNC_PHASE.saving ? (
                      <Trans id="zirzVH" />
                    ) : (
                      <Trans id="kjCMjx" />
                    )}
                  </Text>
                  {value === "active" ? (
                    <Text className="tabular-nums" tone="grayMuted">
                      {(() => {
                        let value3 = i18n.number(progress.completedChats);
                        if (progress.totalChats > 0) {
                          let value4 = i18n.number(progress.totalChats);
                          return (
                            <Trans
                              id="JzdlLe"
                              values={{
                                completedChats: value3,
                                totalChats: value4,
                              }}
                            />
                          );
                        }
                        return progress.totalChats === null &&
                          progress.completedChats > 0
                          ? value3
                          : null;
                      })()}
                    </Text>
                  ) : null}
                </Stack>
              );
            })}
          </ol>
          {isStalled && !matches ? (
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
