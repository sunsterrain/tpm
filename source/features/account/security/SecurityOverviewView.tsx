import type {
  ComponentProps,
  Dispatch,
  MouseEvent,
  MouseEventHandler,
  ReactNode,
  SetStateAction,
} from "react";
import type { describeSecurityStatus } from "../securityStatus.ts";
import { AuthenticatorRow } from "./AuthenticatorRow.tsx";
import { PasskeyManagement } from "../PasskeyManagement.tsx";
import { RecoveryCodesStatusRow } from "./RecoveryCodesStatusRow.tsx";
import type { Translate } from "../../../shared/types";
import { Button } from "../../../shared/ui/Button.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { Trans, useLingui } from "@lingui/react";
import { InlineWarningIcon } from "../../../shared/ui/icons/InlineWarningIcon.tsx";
import { EnabledBadge } from "./EnabledBadge.tsx";

function SecurityActionsRow({
  isMfaEnabled,
  ...props
}: Omit<ComponentProps<"div">, "isMfaEnabled"> & { isMfaEnabled: boolean }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-3 ${isMfaEnabled ? "mt-3 border-t border-slate-200 pt-3 dark:border-white/10" : "mt-4"}`}
      {...props}
    />
  );
}

interface SecurityOverviewContentProps {
  errorMessage: ReactNode;
  onRetry: (event: MouseEvent<any>) => void;
  isLoaded: boolean;
  isMfaAvailable: boolean;
  isMfaEnabled: boolean;
  authenticator: ReactNode;
  passkeys: ReactNode;
  recoveryCodes: ReactNode;
  canAddPasskeyHere: boolean;
  isMfaSatisfied: boolean;
  onTurnOff: MouseEventHandler<HTMLButtonElement>;
  setupDisabled: boolean;
  onSetUp: (event: MouseEvent<any>) => void;
  translate: Translate;
}

function SecurityOverviewContent({
  errorMessage,
  onRetry,
  isLoaded,
  isMfaAvailable,
  isMfaEnabled,
  authenticator,
  passkeys,
  recoveryCodes,
  canAddPasskeyHere,
  isMfaSatisfied,
  onTurnOff,
  setupDisabled,
  onSetUp,
  translate,
}: SecurityOverviewContentProps) {
  if (errorMessage)
    return (
      <div
        role="alert"
        className="flex items-start gap-2 rounded-lg bg-red-50 dark:bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-400"
      >
        <InlineWarningIcon />
        <div className="min-w-0 flex-1">
          <div>{errorMessage}</div>
          <ThemedButton
            data-element-id="user-security-retry-button"
            className="mt-2"
            size="compact"
            theme="light-slate"
            onClick={onRetry}
          >
            <Trans id="Try again" />
          </ThemedButton>
        </div>
      </div>
    );
  if (isLoaded && !isMfaAvailable)
    return (
      <p
        className="text-sm text-slate-600 dark:text-slate-400"
        data-element-id="account-security-unavailable-note"
      >
        <Trans id="Two-factor authentication isn't available in this workspace." />
      </p>
    );
  if (isLoaded)
    return (
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h4
            className="text-base block text-sm font-semibold text-slate-900 dark:text-white outline-none"
            data-step-heading={true}
            tabIndex={-1}
          >
            <Trans id="Two-factor authentication" />
          </h4>
          <EnabledBadge enabled={isMfaEnabled} />
        </div>
        {isMfaEnabled ? (
          <dl className="mt-4 divide-y divide-slate-200 dark:divide-white/10 text-sm">
            {authenticator}
            {passkeys}
            {recoveryCodes}
          </dl>
        ) : (
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {canAddPasskeyHere ? (
              <Trans id="Add a second step when you log in: a passkey or a code from an authenticator app." />
            ) : (
              <Trans id="Add a second step when you log in: a code from an authenticator app." />
            )}
          </p>
        )}
        <SecurityActionsRow isMfaEnabled={isMfaEnabled}>
          {isMfaEnabled && isMfaSatisfied ? (
            <p
              className="text-sm text-slate-600 dark:text-slate-400"
              data-element-id="user-security-required-note"
            >
              <Trans id="Your workspace requires 2FA, so it can't be turned off." />
            </p>
          ) : isMfaEnabled ? (
            <Button
              type="button"
              data-element-id="user-security-turn-off-button"
              variant="dangerLink"
              className="py-2.5 -my-2.5"
              onClick={onTurnOff}
            >
              <Trans id="Turn off 2FA" />
            </Button>
          ) : (
            <ThemedButton
              data-element-id="user-security-set-up-button"
              disabled={setupDisabled}
              onClick={onSetUp}
            >
              <Trans id="Set up 2FA" />
            </ThemedButton>
          )}
        </SecurityActionsRow>
      </div>
    );
  return (
    <div
      className="flex min-h-[7.5rem] items-center justify-center"
      data-element-id="account-security-loading"
      role="status"
      aria-label={translate("Loading security settings")}
    >
      <LoadingSpinner />
    </div>
  );
}

interface SecurityOverviewViewProps {
  json: any;
  isRequestPending: boolean;
  mfaErrorMessage: ReactNode;
  isCurrentUserReady: boolean;
  handleUpdateState: (nextView: string) => void;
  setNeedsProof: Dispatch<SetStateAction<boolean>>;
  canUsePasskeysHere: boolean;
  openPasskeyView: (value: any) => void;
  refreshStatus: (event: MouseEvent<any>) => void;
  status: ReturnType<typeof describeSecurityStatus>;
}

export function SecurityOverviewView({
  json,
  isRequestPending,
  mfaErrorMessage,
  isCurrentUserReady,
  handleUpdateState,
  setNeedsProof,
  canUsePasskeysHere,
  openPasskeyView,
  refreshStatus,
  status,
}: SecurityOverviewViewProps) {
  const {
    isMfaAvailable,
    isMfaEnabled,
    isMfaSatisfied,
    canAddPasskeyHere,
    hasAuthenticator,
    addedDate,
    hasOnlyPasskeys,
    hasPasskeys,
    needsRecentProof,
    passkeysItems,
    hasRecoveryCodes,
    remaining,
    recoveryCodeTotal,
    isLowOnRecoveryCodes,
  } = status;
  const { _: translate } = useLingui();
  return (
    <div data-element-id="user-security-overview-panel">
      {isRequestPending ? (
        <p
          data-element-id="account-security-pending-note"
          role="status"
          className="flex items-center gap-2 mb-3 text-sm text-slate-600 dark:text-slate-400"
        >
          <LoadingSpinner />
          <Trans id="Finishing your last request…" />
        </p>
      ) : null}
      <SecurityOverviewContent
        errorMessage={mfaErrorMessage}
        onRetry={refreshStatus}
        isLoaded={!!json}
        isMfaAvailable={isMfaAvailable}
        isMfaEnabled={isMfaEnabled}
        authenticator={
          <AuthenticatorRow
            hasAuthenticator={hasAuthenticator}
            addedDate={addedDate}
            hasOnlyPasskeys={hasOnlyPasskeys}
            hasPasskeys={hasPasskeys}
            onAdd={() => handleUpdateState("addAuthenticator")}
            onRemove={() => {
              setNeedsProof(needsRecentProof);
              handleUpdateState("removeAuthenticator");
            }}
          />
        }
        passkeys={
          json?.passkeys ? (
            <PasskeyManagement
              passkeys={json.passkeys}
              canRemove={hasAuthenticator || passkeysItems.length > 1}
              canUsePasskeysHere={canUsePasskeysHere}
              onAdd={() =>
                openPasskeyView({
                  nextView: "addPasskey",
                })
              }
              onRename={(event) =>
                openPasskeyView({
                  nextView: "renamePasskey",
                  passkey: event,
                })
              }
              onRemove={(event) =>
                openPasskeyView({
                  nextView: "removePasskey",
                  passkey: event,
                })
              }
            />
          ) : null
        }
        recoveryCodes={
          <RecoveryCodesStatusRow
            hasRecoveryCodes={hasRecoveryCodes}
            remaining={remaining}
            recoveryCodeTotal={recoveryCodeTotal}
            isRunningLow={isLowOnRecoveryCodes}
            disabled={!isCurrentUserReady}
            onRequestNewCodes={() => handleUpdateState("newCodes")}
          />
        }
        canAddPasskeyHere={canAddPasskeyHere}
        isMfaSatisfied={isMfaSatisfied}
        onTurnOff={() => handleUpdateState("disable")}
        setupDisabled={!isCurrentUserReady}
        onSetUp={() => handleUpdateState(canAddPasskeyHere ? "choose" : "setup")}
        translate={translate}
      />
    </div>
  );
}
