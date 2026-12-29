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
import { useEffect, useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { SyncDialogTitle } from "./ui/SyncDialogTitle.tsx";
import {
  FirstSyncProgressBar,
  SlowSyncNotice,
  SyncErrorBadge,
  SyncPercentText,
  SyncStepCircle,
} from "./InitialSyncElements.tsx";
import type { ReactNode } from "react";

interface SyncTimeRemainingProps {
  isFinishing: boolean;
  hasProgress: boolean;
  secondsRemaining: number | null;
}

function SyncTimeRemaining({ isFinishing, hasProgress, secondsRemaining }: SyncTimeRemainingProps) {
  if (isFinishing) return <Trans id="e8n_SQ" /* Opening your workspace… */ />;
  if (!hasProgress) return <Trans id="JD3In6" /* Starting… */ />;
  if (secondsRemaining === null) return <Trans id="eqG_ck" /* Estimating time left… */ />;
  if (secondsRemaining < 10) return <Trans id="SA5YVz" /* A few seconds left */ />;
  if (secondsRemaining < 55) {
    const roundedSeconds = 5 * Math.round(secondsRemaining / 5);
    return (
      <Trans
        id="hJHiET"
        /* About {roundedSeconds} seconds left */ values={{
          roundedSeconds,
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
}

function SyncedChatCount({ progress }: { progress: typeof initialSyncProgress }) {
  const { i18n }: any = useLingui();
  const completedChats = i18n.number(progress.completedChats);
  if (progress.totalChats! > 0) {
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
        <Column align="center" textAlign="center">
          <SyncErrorBadge>
            <AlertCircleIcon width="24px" height="24px" />
          </SyncErrorBadge>
          <SyncDialogTitle as="h2">
            <Trans id="tRRJG0" /* We couldn't sync your data */ />
          </SyncDialogTitle>
          <Paragraph mt="2" scale="sm" tone="grayLight">
            {syncError}
          </Paragraph>
          {failedHint ? (
            <Paragraph mt="3" scale="sm" tone="grayMuted">
              {failedHint}
            </Paragraph>
          ) : null}
          <ThemedButton
            icon={<RefreshIcon />}
            data-element-id="first-sync-retry-button"
            fullWidth
            mt="6"
            onClick={() => {
              scheduleSync({
                debounceMs: 200,
              });
            }}
          >
            <Trans id="KDw4GX" /* Try again */ />
          </ThemedButton>
        </Column>
      ) : (
        <>
          <Column align="center" textAlign="center">
            <Box
              as="img"
              src={serverHostConfig.logoURL || "/logo.png"}
              alt={serverHostConfig.name}
              box="12"
              rounded="xl"
              fit="cover"
            />
            <SyncDialogTitle as="h2">
              <Trans id="5g8jp2" /* Syncing your data */ />
            </SyncDialogTitle>
            <Paragraph mt="2" scale="sm" tone="grayMuted">
              <Trans
                id="f3iIx7" /* We're downloading your chats and settings to this device. This only happens the first time... */
              />
            </Paragraph>
          </Column>
          <Stack mt="8">
            <SplitRow minHeight="30px" align="end" gap="4">
              <SyncPercentText>
                {hasProgress
                  ? i18n.number(progressPercent! / 100, {
                      style: "percent",
                    })
                  : null}
              </SyncPercentText>
              <Text align="end" scale="sm" tone="grayMuted">
                <SyncTimeRemaining
                  isFinishing={isFinishing}
                  hasProgress={hasProgress}
                  secondsRemaining={secondsRemaining}
                />
              </Text>
            </SplitRow>
            <FirstSyncProgressBar
              role="progressbar"
              aria-label={CoreI18n._({
                id: "MJfnS3" /* Sync progress */,
              })}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={hasProgress ? progressPercent! : undefined}
              data-element-id="first-sync-progress-bar"
            >
              {hasProgress ? (
                <Box
                  rounded="full"
                  fullHeight
                  fill="accent"
                  transition="width"
                  duration="500"
                  ease="out"
                  className="motion-reduce:transition-none"
                  style={{
                    width: `${100 * progress.fraction!}%`,
                  }}
                />
              ) : (
                <Box
                  position="absolute"
                  rounded="full"
                  fill="accent"
                  edges="row"
                  insetTo="start"
                  w="1/3"
                  className="indeterminate-progress"
                />
              )}
            </FirstSyncProgressBar>
          </Stack>
          <Box as="ol" data-element-id="first-sync-steps" space="3" mt="6">
            {visibleSyncPhases.map((syncPhase, currentStepIndex) => {
              const stepStatus = getStepStatus({
                stepIndex: currentStepIndex,
                currentPhaseIndex: index,
              });
              return (
                <Row as="li" gap="3" textSize="sm" key={syncPhase}>
                  <InlineRow noShrink box="5" justify="center">
                    {stepStatus === "done" ? (
                      <CheckCircleFilledIcon width="20px" height="20px" className="text-blue-600" />
                    ) : stepStatus === "active" ? (
                      <LoadingSpinner className="text-blue-600" />
                    ) : (
                      <SyncStepCircle />
                    )}
                  </InlineRow>
                  <Text
                    grow
                    tone={stepStatus === "pending" ? "faintGray" : "grayStrongSoft"}
                    weight={stepStatus === "active" ? "medium" : undefined}
                  >
                    {syncPhase === SYNC_PHASE.downloading ? (
                      <Trans id="xY_EFz" /* Download chats */ />
                    ) : syncPhase === SYNC_PHASE.saving ? (
                      <Trans id="zirzVH" /* Save to this device */ />
                    ) : (
                      <Trans id="kjCMjx" /* Connect to your workspace */ />
                    )}
                  </Text>
                  {stepStatus === "active" ? (
                    <Text tabular tone="grayMuted">
                      <SyncedChatCount progress={progress} />
                    </Text>
                  ) : null}
                </Row>
              );
            })}
          </Box>
          {isStalled && !isFinishing ? (
            <SlowSyncNotice>
              <Trans id="6vhi7n" /* This is taking longer than usual. */ />{" "}
              <Button
                data-element-id="first-sync-reload-button"
                type="button"
                onClick={() => window.location.reload()}
                weight="semibold"
                underline
                className="underline-offset-2"
              >
                <Trans id="U_eBjN" /* Reload the page */ />
              </Button>
            </SlowSyncNotice>
          ) : null}
        </>
      )}
      {footer}
    </>
  );
}
