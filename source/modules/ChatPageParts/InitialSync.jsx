import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import {
  initialSyncProgress,
  syncPhaseOrder,
  visibleSyncPhases,
} from "../ChatPage.jsx";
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
import { i18n as CoreI18n } from "@lingui/core";
import { useEffect, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Box } from "../components/ui/Box.jsx";
import { DialogTitleText } from "../components/ui/DialogTitleText.jsx";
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
          <Stack
            tone="danger"
            fill="red"
            box="12"
            layout="row"
            align="center"
            justify="center"
            rounded="full"
          >
            <AlertCircleIcon width="24px" height="24px" />
          </Stack>
          <DialogTitleText
            as="h2"
            tone="grayStrong"
            scale="xl"
            weight="semibold"
            mt="5"
          >
            <Trans id="tRRJG0" /* We couldn't sync your data */ />
          </DialogTitleText>
          <Paragraph mt="2" scale="sm" tone="grayLight">
            {syncError}
          </Paragraph>
          {failedHint ? (
            <Paragraph mt="3" scale="sm" tone="grayMuted">
              {failedHint}
            </Paragraph>
          ) : null}
          <ThemedButton
            data-element-id="first-sync-retry-button"
            fullWidth
            mt="6"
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
            <DialogTitleText
              as="h2"
              tone="grayStrong"
              scale="xl"
              weight="semibold"
              mt="5"
            >
              <Trans id="5g8jp2" /* Syncing your data */ />
            </DialogTitleText>
            <Paragraph mt="2" scale="sm" tone="grayMuted">
              <Trans
                id="f3iIx7" /* We're downloading your chats and settings to this device. This only happens the first time... */
              />
            </Paragraph>
          </Column>
          <Stack mt="8">
            <SplitRow className="min-h-[30px]" align="end" gap="4">
              <Text
                tone="grayStrong"
                scale="xl3"
                weight="semibold"
                leading="none"
                tabular
              >
                {matches2
                  ? i18n.number(progressPercent / 100, {
                      style: "percent",
                    })
                  : null}
              </Text>
              <Text align="end" scale="sm" tone="grayMuted">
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
            <Box
              role="progressbar"
              aria-label={CoreI18n._({
                id: "MJfnS3" /* Sync progress */,
              })}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={matches2 ? progressPercent : undefined}
              data-element-id="first-sync-progress-bar"
              fill="grayLight"
              position="relative"
              rounded="full"
              mt="3"
              overflow="hidden"
              className="h-2"
            >
              {matches2 ? (
                <Box
                  rounded="full"
                  fullHeight
                  fill="accent"
                  className="transition-[width] duration-500 ease-out motion-reduce:transition-none"
                  style={{
                    width: `${100 * progress.fraction}%`,
                  }}
                />
              ) : (
                <Box
                  position="absolute"
                  rounded="full"
                  fill="accent"
                  edges="row"
                  insetTo="start"
                  className="indeterminate-progress w-1/3"
                />
              )}
            </Box>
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
                  <InlineRow noShrink box="5" justify="center">
                    {stepStatus === "done" ? (
                      <CheckCircleFilledIcon
                        width="20px"
                        height="20px"
                        className="text-blue-600"
                      />
                    ) : stepStatus === "active" ? (
                      <LoadingSpinner className="text-blue-600" />
                    ) : (
                      <Text
                        line="gray"
                        block
                        rounded="full"
                        className="h-[17px] w-[17px] border-2"
                      />
                    )}
                  </InlineRow>
                  <Text
                    grow
                    tone={
                      stepStatus === "pending" ? "faintGray" : "grayStrongSoft"
                    }
                    weight={stepStatus === "active" ? "medium" : undefined}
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
                    <Text tabular tone="grayMuted">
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
            <Box
              tone="amberInk"
              rounded="xl"
              textSize="sm"
              mt="6"
              px="4"
              py="3"
              className="bg-amber-50 dark:bg-amber-500/10"
            >
              <Trans id="6vhi7n" /* This is taking longer than usual. */ />{" "}
              <button
                data-element-id="first-sync-reload-button"
                type="button"
                onClick={() => window.location.reload()}
                className="font-semibold underline underline-offset-2"
              >
                <Trans id="U_eBjN" /* Reload the page */ />
              </button>
            </Box>
          ) : null}
        </>
      )}
      {footer}
    </>
  );
}
