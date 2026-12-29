import type { Translate } from "../../../shared/types";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { MutedText } from "../../../shared/ui/MutedText.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.tsx";
import { Heading } from "../../../shared/ui/Heading.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { InlineWarningIcon } from "../../../shared/ui/icons/InlineWarningIcon.tsx";
import {
  AccountSecurityLoadingSection,
  SecurityMethodList,
} from "../AccountSecuritySectionContentElements.tsx";
import { useLingui } from "@lingui/react";
import { EnabledBadge } from "./EnabledBadge.tsx";
import type { MouseEvent, MouseEventHandler, ReactNode } from "react";

function SecurityActionsRow({
  isMfaEnabled,
  ...props
}: Omit<StackProps, "isMfaEnabled"> & { isMfaEnabled: boolean }) {
  return (
    <WrappingRow
      align="center"
      gap="3"
      className={isMfaEnabled ? "mt-3 border-t border-slate-200 pt-3 dark:border-white/10" : "mt-4"}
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
      <Stack role="alert" layout="row" align="start" gap="2" surface="errorNotice">
        <InlineWarningIcon />
        <Stack minZero grow>
          <div>{errorMessage}</div>
          <ThemedButton
            data-element-id="user-security-retry-button"
            mt="2"
            size="compact"
            theme="light-slate"
            onClick={onRetry}
          >
            <Trans id="KDw4GX" /* Try again */ />
          </ThemedButton>
        </Stack>
      </Stack>
    );
  if (isLoaded && !isMfaAvailable)
    return (
      <MutedText as="p" data-element-id="account-security-unavailable-note">
        <Trans id="2qu9VX" /* Two-factor authentication isn't available in this workspace. */ />
      </MutedText>
    );
  if (isLoaded)
    return (
      <div>
        <WrappingRow align="center" gapX="3" gapY="2">
          <Heading
            level={4}
            data-step-heading={true}
            tabIndex={-1}
            scale="base"
            look="fieldLabel"
            outline="none"
          >
            <Trans id="EIU345" /* Two-factor authentication */ />
          </Heading>
          <EnabledBadge enabled={isMfaEnabled} />
        </WrappingRow>
        {isMfaEnabled ? (
          <SecurityMethodList>
            {authenticator}
            {passkeys}
            {recoveryCodes}
          </SecurityMethodList>
        ) : (
          <Paragraph mt="1" look="muted">
            {canAddPasskeyHere ? (
              <Trans
                id="Wk2T67" /* Add a second step when you log in: a passkey or a code from an authenticator app. */
              />
            ) : (
              <Trans
                id="ZyEPYY" /* Add a second step when you log in: a code from an authenticator app. */
              />
            )}
          </Paragraph>
        )}
        <SecurityActionsRow isMfaEnabled={isMfaEnabled}>
          {isMfaEnabled && isMfaSatisfied ? (
            <MutedText as="p" data-element-id="user-security-required-note">
              <Trans id="t-edqY" /* Your workspace requires 2FA, so it can't be turned off. */ />
            </MutedText>
          ) : isMfaEnabled ? (
            <Button
              type="button"
              data-element-id="user-security-turn-off-button"
              variant="dangerLink"
              py="2.5"
              my="-2.5"
              onClick={onTurnOff}
            >
              <Trans id="hY1AcQ" /* Turn off 2FA */ />
            </Button>
          ) : (
            <ThemedButton
              data-element-id="user-security-set-up-button"
              disabled={setupDisabled}
              onClick={onSetUp}
            >
              <Trans id="TqD3H5" /* Set up 2FA */ />
            </ThemedButton>
          )}
        </SecurityActionsRow>
      </div>
    );
  return (
    <AccountSecurityLoadingSection
      data-element-id="account-security-loading"
      role="status"
      aria-label={translate({
        id: "GMRbKz" /* Loading security settings */,
      })}
    >
      <LoadingSpinner />
    </AccountSecurityLoadingSection>
  );
}

interface SecurityOverviewProps {
  isLoaded: boolean;
  isFinishingRequest: boolean;
  errorMessage: ReactNode;
  isMfaAvailable: boolean;
  isMfaEnabled: boolean;
  isMfaSatisfied: boolean;
  canAddPasskeyHere: boolean;
  setupDisabled: boolean;
  authenticator: ReactNode;
  passkeys: ReactNode;
  recoveryCodes: ReactNode;
  onRetry: (event: MouseEvent<any>) => void;
  onSetUp: (event: MouseEvent<any>) => void;
  onTurnOff: MouseEventHandler<HTMLButtonElement>;
}

/** Whether two-factor authentication is on, and the methods in use. */
export function SecurityOverview({
  isLoaded,
  isFinishingRequest,
  errorMessage,
  isMfaAvailable,
  isMfaEnabled,
  isMfaSatisfied,
  canAddPasskeyHere,
  setupDisabled,
  authenticator,
  passkeys,
  recoveryCodes,
  onRetry,
  onSetUp,
  onTurnOff,
}: SecurityOverviewProps) {
  const { _: translate } = useLingui();
  return (
    <div data-element-id="user-security-overview-panel">
      {isFinishingRequest ? (
        <Paragraph
          data-element-id="account-security-pending-note"
          role="status"
          layout="row"
          gap="2"
          mb="3"
          look="muted"
        >
          <LoadingSpinner />
          <Trans id="PbR51_" /* Finishing your last request… */ />
        </Paragraph>
      ) : null}
      <SecurityOverviewContent
        errorMessage={errorMessage}
        onRetry={onRetry}
        isLoaded={isLoaded}
        isMfaAvailable={isMfaAvailable}
        isMfaEnabled={isMfaEnabled}
        authenticator={authenticator}
        passkeys={passkeys}
        recoveryCodes={recoveryCodes}
        canAddPasskeyHere={canAddPasskeyHere}
        isMfaSatisfied={isMfaSatisfied}
        onTurnOff={onTurnOff}
        setupDisabled={setupDisabled}
        onSetUp={onSetUp}
        translate={translate}
      />
    </div>
  );
}
