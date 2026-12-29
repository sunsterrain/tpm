import { type ComponentProps, type ReactNode, useEffect, useState } from "react";

import { Button } from "../../shared/ui/Button.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { AlertCircleIcon } from "../../shared/icons/AlertCircleIcon.tsx";
import { initialSyncProgress, syncPhaseOrder, visibleSyncPhases } from "./syncPhases.ts";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.tsx";
import {
  appendProgressSample,
  estimateSyncEta,
  SYNC_PHASE,
} from "../../services/sync/SyncResponseParser.ts";
import { useSession } from "../../services/sync/Session.ts";
import { useServerHostConfig } from "../../services/api/serverHostConfig.ts";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";

import { SyncDialogTitle } from "./ui/SyncDialogTitle.tsx";

interface SyncTimeRemainingProps {
  isFinishing: boolean;
  hasProgress: boolean;
  secondsRemaining: number | null;
}

function SyncTimeRemaining({ isFinishing, hasProgress, secondsRemaining }: SyncTimeRemainingProps) {
  if (isFinishing) return <Trans id="Opening your workspace…" />;
  if (!hasProgress) return <Trans id="Starting…" />;
  if (secondsRemaining === null) return <Trans id="Estimating time left…" />;
  if (secondsRemaining < 10) return <Trans id="A few seconds left" />;
  if (secondsRemaining < 55) {
    const roundedSeconds = 5 * Math.round(secondsRemaining / 5);
    return (
      <Trans
        id="{roundedSeconds, plural, one {About # second left} other {About # seconds left}}"
        values={{
          roundedSeconds,
        }}
      />
    );
  }
  const roundedMinutes = Math.round(secondsRemaining / 60);
  return (
    <Trans
      id="{roundedMinutes, plural, one {About # minute left} other {About # minutes left}}"
      values={{
        roundedMinutes,
      }}
    />
  );
}

function SyncedChatCount({ progress }: { progress: typeof initialSyncProgress }) {
  const { i18n }: any = useLingui();
  const completedChats = i18n.number(progress.completedChats);
  if (progress.totalChats! > 0) {
    const totalChats = i18n.number(progress.totalChats);
    return (
      <Trans
        id="{completedChats} of {totalChats}"
        values={{
          completedChats,
          totalChats,
        }}
      />
    );
  }
  return progress.totalChats === null && progress.completedChats > 0 ? completedChats : null;
}

function getStepStatus({
  stepIndex,
  currentPhaseIndex,
}: {
  stepIndex: number;
  currentPhaseIndex: number;
}) {
  return stepIndex < currentPhaseIndex
    ? "done"
    : stepIndex === currentPhaseIndex
      ? "active"
      : "pending";
}

function useInitialSyncProgress({
  syncEventRef,
  enabled,
}: {
  syncEventRef: any;
  enabled: boolean;
}) {
  const [progress, setProgress] = useState(initialSyncProgress);
  const [secondsRemaining, setSecondsRemaining] = useState<number | null>(null);
  const [isStalled, setIsStalled] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    const syncEvents = syncEventRef.current;
    let pendingEvents: any[] = [];
    let timer: any = null;
    const startStallTimer = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setIsStalled(true), 30_000);
    };
    const handleSyncStarted = () => {
      pendingEvents = [];
      setProgress(initialSyncProgress);
      setSecondsRemaining(null);
      setIsStalled(false);
      startStallTimer();
    };
    const handleSyncProgress = (nextProgress: any) => {
      if (nextProgress.fraction !== null) {
        pendingEvents = appendProgressSample(pendingEvents, {
          at: Date.now(),
          fraction: nextProgress.fraction,
        });
      }
      setProgress(nextProgress);
      setSecondsRemaining(estimateSyncEta(pendingEvents));
      setIsStalled(false);
      if (nextProgress.phase === SYNC_PHASE.finishing) {
        clearTimeout(timer);
      } else {
        startStallTimer();
      }
    };
    startStallTimer();
    syncEvents.on("syncStarted", handleSyncStarted);
    syncEvents.on("syncProgress", handleSyncProgress);
    return () => {
      clearTimeout(timer);
      syncEvents.off("syncStarted", handleSyncStarted);
      syncEvents.off("syncProgress", handleSyncProgress);
    };
  }, [enabled, syncEventRef]);
  return {
    progress,
    secondsRemaining,
    isStalled,
  };
}

interface InitialSyncProps {
  active: boolean;
  failedHint?: ReactNode;
  footer: ReactNode;
}

export function InitialSync({ active, failedHint, footer }: InitialSyncProps) {
  const { i18n } = useLingui();
  const serverHostConfig = useServerHostConfig();
  const { syncEventRef, syncStatus, syncError, scheduleSync } = useSession();
  const { progress, secondsRemaining, isStalled } = useInitialSyncProgress({
    syncEventRef,
    enabled: active,
  });
  const isFinishing = progress.phase === SYNC_PHASE.finishing;
  const hasProgress = progress.fraction !== null;
  const progressPercent = hasProgress ? Math.floor(100 * progress.fraction!) : null;
  const index = syncPhaseOrder.indexOf(progress.phase);
  return (
    <>
      {syncStatus === "error" ? (
        <div className="flex flex-col items-center text-center">
          <SyncErrorBadge>
            <AlertCircleIcon width="24px" height="24px" />
          </SyncErrorBadge>
          <SyncDialogTitle as="h2">
            <Trans id="We couldn't sync your data" />
          </SyncDialogTitle>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{syncError}</p>
          {failedHint ? (
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">{failedHint}</p>
          ) : null}
          <ThemedButton
            icon={<RefreshIcon />}
            data-element-id="first-sync-retry-button"
            className="w-full mt-6"
            onClick={() => {
              scheduleSync({
                debounceMs: 200,
              });
            }}
          >
            <Trans id="Try again" />
          </ThemedButton>
        </div>
      ) : (
        <>
          <div className="flex flex-col items-center text-center">
            <img
              src={serverHostConfig.logoURL || "/logo.png"}
              alt={serverHostConfig.name}
              className="h-12 w-12 rounded-xl object-cover"
            />
            <SyncDialogTitle as="h2">
              <Trans id="Syncing your data" />
            </SyncDialogTitle>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              <Trans id="We're downloading your chats and settings to this device. This only happens the first time you sign in on a device." />
            </p>
          </div>
          <div className="mt-8">
            <div className="flex justify-between items-end min-h-[30px] gap-4">
              <span className="text-gray-900 dark:text-white text-3xl font-semibold leading-none tabular-nums">
                {hasProgress
                  ? i18n.number(progressPercent! / 100, {
                      style: "percent",
                    })
                  : null}
              </span>
              <span className="text-end text-sm text-gray-500 dark:text-gray-400">
                <SyncTimeRemaining
                  isFinishing={isFinishing}
                  hasProgress={hasProgress}
                  secondsRemaining={secondsRemaining}
                />
              </span>
            </div>
            <div
              className="bg-gray-100 dark:bg-gray-800 relative rounded-full mt-3 overflow-hidden h-2"
              role="progressbar"
              aria-label={CoreI18n._("Sync progress")}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={hasProgress ? progressPercent! : undefined}
              data-element-id="first-sync-progress-bar"
            >
              {hasProgress ? (
                <div
                  className="rounded-full h-full bg-blue-600 transition-[width] duration-500 ease-out motion-reduce:transition-none"
                  style={{
                    width: `${100 * progress.fraction!}%`,
                  }}
                />
              ) : (
                <div className="absolute rounded-full bg-blue-600 inset-y-0 start-0 w-1/3 indeterminate-progress" />
              )}
            </div>
          </div>
          <ol data-element-id="first-sync-steps" className="space-y-3 mt-6">
            {visibleSyncPhases.map((syncPhase, currentStepIndex) => {
              const stepStatus = getStepStatus({
                stepIndex: currentStepIndex,
                currentPhaseIndex: index,
              });
              return (
                <li className="flex items-center gap-3 text-sm" key={syncPhase}>
                  <span className="flex items-center shrink-0 h-5 w-5 justify-center">
                    {stepStatus === "done" ? (
                      <CheckCircleFilledIcon width="20px" height="20px" className="text-blue-600" />
                    ) : stepStatus === "active" ? (
                      <LoadingSpinner className="text-blue-600" />
                    ) : (
                      <span className="border-gray-200 dark:border-gray-700 block rounded-full h-[17px] w-[17px] border-2" />
                    )}
                  </span>
                  <span
                    className={`flex-1 ${stepStatus === "pending" ? "text-gray-400 dark:text-gray-500" : "text-gray-900 dark:text-gray-100"} ${stepStatus === "active" ? "font-medium" : ""}`}
                  >
                    {syncPhase === SYNC_PHASE.downloading ? (
                      <Trans id="Download chats" />
                    ) : syncPhase === SYNC_PHASE.saving ? (
                      <Trans id="Save to this device" />
                    ) : (
                      <Trans id="Connect to your workspace" />
                    )}
                  </span>
                  {stepStatus === "active" ? (
                    <span className="tabular-nums text-gray-500 dark:text-gray-400">
                      <SyncedChatCount progress={progress} />
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ol>
          {isStalled && !isFinishing ? (
            <SlowSyncNotice>
              <Trans id="This is taking longer than usual." />{" "}
              <Button
                data-element-id="first-sync-reload-button"
                type="button"
                onClick={() => window.location.reload()}
                className="font-semibold underline underline-offset-2"
              >
                <Trans id="Reload the page" />
              </Button>
            </SlowSyncNotice>
          ) : null}
        </>
      )}
      {footer}
    </>
  );
}

function SyncErrorBadge(props: ComponentProps<"div">) {
  return (
    <div
      className="text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 h-12 w-12 flex items-center justify-center rounded-full"
      {...props}
    />
  );
}

function SlowSyncNotice(props: ComponentProps<"div">) {
  return (
    <div
      className="text-amber-800 dark:text-amber-200 rounded-xl text-sm mt-6 px-4 py-3 bg-amber-50 dark:bg-amber-500/10"
      {...props}
    />
  );
}
