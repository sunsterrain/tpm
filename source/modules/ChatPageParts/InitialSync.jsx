import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import {
  initialSyncProgress,
  syncPhaseOrder,
  visibleSyncPhases,
} from "../ChatPage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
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
import { useEffect, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
export function InitialSync({ active, failedHint, footer }) {
  const { i18n } = useLingui();
  const serverHostConfig = useServerHostConfig();
  const { syncEventRef, syncStatus, syncError, scheduleSync } = useSession();
  const { progress, secondsRemaining, isStalled } = (function ({
    syncEventRef,
    enabled,
  }) {
    const [state, setState] = useState(initialSyncProgress);
    const [secondsRemaining, setSecondsRemaining] = useState(null);
    const [isStalled, setIsStalled] = useState(false);
    useEffect(() => {
      if (!enabled) return;
      const current = syncEventRef.current;
      let items = [];
      let timer = null;
      const startStallTimer = () => {
        clearTimeout(timer);
        timer = setTimeout(() => setIsStalled(true), 3e4);
      };
      const handleSyncStarted = () => {
        items = [];
        setState(initialSyncProgress);
        setSecondsRemaining(null);
        setIsStalled(false);
        startStallTimer();
      };
      const handleSyncProgress = (nextProgress) => {
        if (nextProgress.fraction !== null) {
          items = appendProgressSample(items, {
            at: Date.now(),
            fraction: nextProgress.fraction,
          });
        }
        setState(nextProgress);
        setSecondsRemaining(estimateSyncEta(items));
        setIsStalled(false);
        if (nextProgress.phase === SYNC_PHASE.finishing) {
          clearTimeout(timer);
        } else {
          startStallTimer();
        }
      };
      startStallTimer();
      current.on("syncStarted", handleSyncStarted);
      current.on("syncProgress", handleSyncProgress);
      return () => {
        clearTimeout(timer);
        current.off("syncStarted", handleSyncStarted);
        current.off("syncProgress", handleSyncProgress);
      };
    }, [enabled, syncEventRef]);
    return {
      progress: state,
      secondsRemaining,
      isStalled,
    };
  })({
    syncEventRef,
    enabled: active,
  });
  const matches = progress.phase === SYNC_PHASE.finishing;
  const matches2 = progress.fraction !== null;
  const progressPercent = matches2 ? Math.floor(100 * progress.fraction) : null;
  const index = syncPhaseOrder.indexOf(progress.phase);
  return (
    <>
      {syncStatus === "error" ? (
        <Column align="center" textAlign="center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400">
            <AlertCircleIcon width="24px" height="24px" />
          </div>
          <DialogTitle
            as="h2"
            className="mt-5 text-xl font-semibold text-gray-900 dark:text-white"
          >
            <Trans id="tRRJG0" /* We couldn't sync your data */ />
          </DialogTitle>
          <Paragraph
            mt="2"
            scale="sm"
            className="text-gray-600 dark:text-gray-300"
          >
            {syncError}
          </Paragraph>
          {failedHint ? (
            <Paragraph mt="3" scale="sm" tone="grayMuted">
              {failedHint}
            </Paragraph>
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
              <Trans id="KDw4GX" /* Try again */ />
            </span>
          </ThemedButton>
        </Column>
      ) : (
        <>
          <Column align="center" textAlign="center">
            <img
              src={serverHostConfig.logoURL || "/logo.png"}
              alt={serverHostConfig.name}
              className="h-12 w-12 rounded-xl object-cover"
            />
            <DialogTitle
              as="h2"
              className="mt-5 text-xl font-semibold text-gray-900 dark:text-white"
            >
              <Trans id="5g8jp2" /* Syncing your data */ />
            </DialogTitle>
            <Paragraph mt="2" scale="sm" tone="grayMuted">
              <Trans
                id="f3iIx7" /* We're downloading your chats and settings to this device. This only happens the first time... */
              />
            </Paragraph>
          </Column>
          <Stack mt="8">
            <SplitRow className="min-h-[30px]" align="end" gap="4">
              <span className="text-3xl font-semibold leading-none tabular-nums text-gray-900 dark:text-white">
                {matches2
                  ? i18n.number(progressPercent / 100, {
                      style: "percent",
                    })
                  : null}
              </span>
              <Text className="text-end" scale="sm" tone="grayMuted">
                {(() => {
                  if (matches)
                    return <Trans id="e8n_SQ" /* Opening your workspace… */ />;
                  if (!matches2) return <Trans id="JD3In6" /* Starting… */ />;
                  if (secondsRemaining === null)
                    return <Trans id="eqG_ck" /* Estimating time left… */ />;
                  if (secondsRemaining < 10)
                    return <Trans id="SA5YVz" /* A few seconds left */ />;
                  if (secondsRemaining < 55) {
                    const amount = 5 * Math.round(secondsRemaining / 5);
                    return (
                      <Trans
                        id="hJHiET"
                        /* About {roundedSeconds} seconds left */ values={{
                          roundedSeconds: amount,
                        }}
                      />
                    );
                  }
                  const roundedMinutes = Math.round(secondsRemaining / 60);
                  return (
                    <Trans
                      id="qCF04z"
                      /* About {roundedMinutes} minutes left */ values={{
                        roundedMinutes,
                      }}
                    />
                  );
                })()}
              </Text>
            </SplitRow>
            <div
              role="progressbar"
              aria-label={CoreI18n._({
                id: "MJfnS3" /* Sync progress */,
              })}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={matches2 ? progressPercent : undefined}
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
            {visibleSyncPhases.map((visibleSyncPhase, currentStepIndex) => {
              const stepStatus = (({ stepIndex, currentPhaseIndex }) =>
                stepIndex < currentPhaseIndex
                  ? "done"
                  : stepIndex === currentPhaseIndex
                    ? "active"
                    : "pending")({
                stepIndex: currentStepIndex,
                currentPhaseIndex: index,
              });
              return (
                <Row as="li" gap="3" textSize="sm" key={visibleSyncPhase}>
                  <InlineRow noShrink className="h-5 w-5 justify-center">
                    {stepStatus === "done" ? (
                      <CheckCircleFilledIcon
                        width="20px"
                        height="20px"
                        className="text-blue-600"
                      />
                    ) : stepStatus === "active" ? (
                      <LoadingSpinner className="text-blue-600" />
                    ) : (
                      <span className="block h-[17px] w-[17px] rounded-full border-2 border-gray-200 dark:border-gray-700" />
                    )}
                  </InlineRow>
                  <Text
                    grow
                    className={joinClassNames(
                      stepStatus === "pending"
                        ? "text-gray-400 dark:text-gray-500"
                        : "text-gray-900 dark:text-gray-100",
                      stepStatus === "active" ? "font-medium" : "",
                    )}
                  >
                    {visibleSyncPhase === SYNC_PHASE.downloading ? (
                      <Trans id="xY_EFz" /* Download chats */ />
                    ) : visibleSyncPhase === SYNC_PHASE.saving ? (
                      <Trans id="zirzVH" /* Save to this device */ />
                    ) : (
                      <Trans id="kjCMjx" /* Connect to your workspace */ />
                    )}
                  </Text>
                  {stepStatus === "active" ? (
                    <Text className="tabular-nums" tone="grayMuted">
                      {(() => {
                        const completedChats = i18n.number(
                          progress.completedChats,
                        );
                        if (progress.totalChats > 0) {
                          const totalChats = i18n.number(progress.totalChats);
                          return (
                            <Trans
                              id="JzdlLe"
                              /* {completedChats} of {totalChats} */ values={{
                                completedChats,
                                totalChats,
                              }}
                            />
                          );
                        }
                        return progress.totalChats === null &&
                          progress.completedChats > 0
                          ? completedChats
                          : null;
                      })()}
                    </Text>
                  ) : null}
                </Row>
              );
            })}
          </ol>
          {isStalled && !matches ? (
            <div className="mt-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:bg-amber-500/10 dark:text-amber-200">
              <Trans id="6vhi7n" /* This is taking longer than usual. */ />{" "}
              <button
                data-element-id="first-sync-reload-button"
                type="button"
                onClick={() => window.location.reload()}
                className="font-semibold underline underline-offset-2"
              >
                <Trans id="U_eBjN" /* Reload the page */ />
              </button>
            </div>
          ) : null}
        </>
      )}
      {footer}
    </>
  );
}
